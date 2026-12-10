<script setup lang="ts">
import DefangedUrl from '~/ds/components/DefangedUrl.vue';
import { defang, normalizeDomain } from '~/features/search/rules/normalize-query';

const route = useRoute();
const raw = String(route.query.enlace ?? '');
const domain = normalizeDomain(raw);
const defanged = domain === null ? null : defang(domain);

useSeoMeta({
  title: 'Reportar un sitio · Proyecto Cóndor',
  description: 'Reporta un sitio de fraude o malware para que Proyecto Cóndor lo bloquee para todos.',
});
</script>

<template>
  <section class="space-y-4">
    <h1 class="text-2xl font-semibold">Reportar un sitio</h1>
    <p class="text-graphite-soft">
      El formulario de reporte se está preparando. Mientras tanto, puedes enviarlo por la base de
      datos abierta, sin datos personales.
    </p>

    <p v-if="defanged">
      Sitio a reportar: <DefangedUrl :value="defanged" label="Sitio desactivado" />
    </p>

    <a
      href="https://github.com/proyecto-condor/condor-datos/issues/new?template=nuevo-caso.yml"
      rel="noopener"
      target="_blank"
      class="inline-block rounded bg-condor px-4 py-2 font-semibold text-white"
    >
      Reportar en la base abierta
    </a>
  </section>
</template>
