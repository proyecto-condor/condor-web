<script setup lang="ts">
import DefangedUrl from '~/ds/components/DefangedUrl.vue';
import { lookupSite, type SiteIndexEntry } from '~/features/search/rules/build-index';
import { defang, normalizeQuery } from '~/features/search/rules/normalize-query';
import { verdictFor } from '~/features/search/rules/verdict-copy';

const query = ref('');
const searched = ref(false);
const result = ref<SiteIndexEntry | null>(null);
const normalized = ref<string | null>(null);

async function search(): Promise<void> {
  const index = (await import('~/features/search/data/sites.json')).default as SiteIndexEntry[];
  const domain = normalizeQuery(query.value);
  normalized.value = domain;
  result.value = lookupSite(index, query.value, normalizeQuery);
  searched.value = true;
}

const verdict = computed(() => (searched.value ? verdictFor(result.value) : null));
const reportHref = computed(() =>
  normalized.value === null ? '/reportar' : `/reportar?enlace=${encodeURIComponent(defang(normalized.value))}`,
);
</script>

<template>
  <section class="space-y-4">
    <h1 class="text-2xl font-semibold">¿Es seguro este enlace?</h1>
    <p class="text-graphite-soft">
      Pega un enlace o el texto completo de un SMS. Nosotros sacamos el dominio.
    </p>

    <form class="flex flex-col gap-2 sm:flex-row" @submit.prevent="search">
      <label for="buscar" class="sr-only">Enlace o mensaje</label>
      <input
        id="buscar"
        v-model="query"
        type="text"
        autocomplete="off"
        class="flex-1 rounded border border-graphite-soft px-3 py-2"
        placeholder="pagos-emcali[.]st o pega el SMS"
      />
      <button type="submit" class="rounded bg-condor px-4 py-2 font-semibold text-white">
        Buscar
      </button>
    </form>

    <div v-if="searched && verdict" class="space-y-3">
      <div
        class="rounded-lg p-4"
        :class="verdict.tone === 'danger' ? 'bg-condor text-white' : 'bg-surface'"
        role="status"
      >
        <h2 class="text-xl font-semibold">{{ verdict.title }}</h2>
        <p class="mt-1">{{ verdict.detail }}</p>
      </div>

      <div v-if="result" class="rounded-lg bg-surface p-4">
        <p>
          Marca: <strong>{{ result.brandName ?? 'No informada' }}</strong> ·
          Desde {{ result.firstSeen }} · Canal {{ result.channel }}
        </p>
        <p v-if="result.lure" class="mt-1">{{ result.lure }}</p>
        <p class="mt-2">
          <DefangedUrl :value="result.indicatorDefanged" label="Sitio desactivado" />
        </p>
        <NuxtLink :to="`/sitio/${result.domain}`" class="mt-2 inline-block underline">
          Ver la ficha completa
        </NuxtLink>
      </div>

      <NuxtLink
        v-if="verdict.showReportCta"
        :to="reportHref"
        class="inline-block rounded bg-condor px-4 py-2 font-semibold text-white"
      >
        Reportar este sitio
      </NuxtLink>
    </div>
  </section>
</template>
