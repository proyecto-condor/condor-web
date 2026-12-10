<script setup lang="ts">
import VerdictCard from '~/features/search/components/VerdictCard.vue';
import { hasSitePage, type SiteIndexEntry } from '~/features/search/rules/build-index';
import { siteTitle } from '~/features/search/rules/verdict-copy';

const route = useRoute();
const domain = String(route.params.dominio ?? '').toLowerCase();

const { data: entry } = await useAsyncData(`site-${domain}`, async () => {
  // The prerendered payload carries the entry; this keeps the whole index out of the client bundle.
  if (!import.meta.server) return null;
  const index = (await import('~/features/search/data/sites.json')).default as SiteIndexEntry[];
  return index.find((candidate) => candidate.domain === domain && hasSitePage(candidate)) ?? null;
});

const site = entry.value;
if (site === null || site === undefined) {
  throw createError({ statusCode: 404, statusMessage: 'Sitio sin reportes en Cóndor' });
}

useSeoMeta({
  title: siteTitle(site),
  description: `Estado de ${site.domain} en la base abierta de Proyecto Cóndor: marca suplantada, fecha y fuente.`,
  robots: 'index, follow',
});

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: siteTitle(site),
        about: site.brandName ?? undefined,
      }),
    },
  ],
});
</script>

<template>
  <VerdictCard v-if="entry" :entry="entry" />
</template>
