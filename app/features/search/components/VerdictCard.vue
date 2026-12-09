<script setup lang="ts">
import DefangedUrl from '~/ds/components/DefangedUrl.vue';
import type { SiteIndexEntry } from '~/features/search/rules/build-index';
import { correctionNotice, verdictFor } from '~/features/search/rules/verdict-copy';

const props = defineProps<{ entry: SiteIndexEntry }>();
const verdict = computed(() => verdictFor(props.entry));
const correction = computed(() => correctionNotice(props.entry));
</script>

<template>
  <section class="space-y-4">
    <div
      class="rounded-lg p-4"
      :class="verdict.tone === 'danger' ? 'bg-condor text-white' : 'bg-surface'"
      role="status"
    >
      <h1 class="text-2xl font-semibold">{{ verdict.title }}</h1>
      <p class="mt-1">{{ verdict.detail }}</p>
    </div>

    <dl class="grid grid-cols-1 gap-2 rounded-lg bg-surface p-4 sm:grid-cols-2">
      <div>
        <dt class="text-sm text-graphite-soft">Sitio (desactivado)</dt>
        <dd><DefangedUrl :value="entry.indicatorDefanged" label="Sitio desactivado" /></dd>
      </div>
      <div>
        <dt class="text-sm text-graphite-soft">Marca suplantada</dt>
        <dd>{{ entry.brandName ?? 'No informada por la fuente' }}</dd>
      </div>
      <div>
        <dt class="text-sm text-graphite-soft">Tipo</dt>
        <dd>{{ entry.type }}</dd>
      </div>
      <div>
        <dt class="text-sm text-graphite-soft">País</dt>
        <dd>{{ entry.country }}</dd>
      </div>
      <div>
        <dt class="text-sm text-graphite-soft">Primera vez visto</dt>
        <dd>{{ entry.firstSeen }}</dd>
      </div>
      <div>
        <dt class="text-sm text-graphite-soft">Publicado</dt>
        <dd>{{ entry.reportedAt }}</dd>
      </div>
      <div>
        <dt class="text-sm text-graphite-soft">Cómo llega</dt>
        <dd>{{ entry.channel }}</dd>
      </div>
      <div>
        <dt class="text-sm text-graphite-soft">Qué pide</dt>
        <dd>{{ entry.dataTargeted?.join(', ') ?? 'No informado por la fuente' }}</dd>
      </div>
      <div class="sm:col-span-2">
        <dt class="text-sm text-graphite-soft">Gancho</dt>
        <dd>{{ entry.lure ?? 'No informado por la fuente' }}</dd>
      </div>
    </dl>

    <div v-if="entry.sourceUrls.length > 0" class="rounded-lg bg-surface p-4">
      <h2 class="text-sm font-semibold text-graphite-soft">Fuentes</h2>
      <ul class="mt-1 space-y-1">
        <li v-for="source in entry.sourceUrls" :key="source">
          <a :href="source" rel="noopener nofollow" target="_blank" class="underline">
            {{ source }}
          </a>
        </li>
      </ul>
    </div>

    <p v-if="correction" class="text-sm text-graphite-soft">{{ correction }}</p>
    <p class="text-sm text-graphite-soft">Id del registro: {{ entry.id }}</p>
  </section>
</template>
