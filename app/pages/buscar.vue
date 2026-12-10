<script setup lang="ts">
import DefangedUrl from '~/ds/components/DefangedUrl.vue';
import SourceLinks from '~/features/search/components/SourceLinks.vue';
import { hasSitePage, lookupSite, type SiteIndexEntry } from '~/features/search/rules/build-index';
import { channelLabel, dataTargetedLabel } from '~/features/search/rules/field-labels';
import { defang, extractDomains } from '~/features/search/rules/normalize-query';
import { searchVerdict } from '~/features/search/rules/verdict-copy';

useSeoMeta({
  title: '¿Es seguro este enlace? · Proyecto Cóndor',
  description: 'Pega un enlace o un SMS y mira si Proyecto Cóndor lo tiene reportado como fraude.',
});

const query = ref('');
const searched = ref(false);
const domains = ref<string[]>([]);
const result = ref<SiteIndexEntry | null>(null);

async function search(): Promise<void> {
  const index = (await import('~/features/search/data/sites.json')).default as SiteIndexEntry[];
  domains.value = extractDomains(query.value);
  result.value = lookupSite(index, domains.value);
  searched.value = true;
}

const verdict = computed(() => (searched.value ? searchVerdict(domains.value, result.value) : null));
const reportHref = computed(() => {
  const domain = domains.value[0];
  return domain === undefined ? '/reportar' : `/reportar?enlace=${encodeURIComponent(defang(domain))}`;
});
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

      <div v-if="result && hasSitePage(result)" class="space-y-2 rounded-lg bg-surface p-4">
        <p>
          Marca: <strong>{{ result.brandName ?? 'No informada' }}</strong> · Desde
          {{ result.firstSeen }} · Llega por {{ channelLabel(result.channel) }}
        </p>
        <p>Qué pide: {{ dataTargetedLabel(result.dataTargeted) }}</p>
        <p v-if="result.lure">{{ result.lure }}</p>
        <p>
          <DefangedUrl :value="result.indicatorDefanged" label="Sitio desactivado" />
        </p>
        <div v-if="result.sourceUrls.length > 0">
          <h3 class="text-sm font-semibold text-graphite-soft">Fuente</h3>
          <SourceLinks :urls="result.sourceUrls" />
        </div>
        <NuxtLink :to="`/sitio/${result.domain}`" class="inline-block underline">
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
