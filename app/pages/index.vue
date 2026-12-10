<script setup lang="ts">
useSeoMeta({
  title: 'Proyecto Cóndor · Protección invisible contra el fraude',
  description:
    'Cóndor bloquea sitios de phishing y malware en tu teléfono o computador, gratis y sin pedirte nada.',
});
</script>

<template>
  <section class="space-y-4">
    <h1 class="text-3xl font-semibold">Protección invisible contra el fraude</h1>
    <p class="text-graphite-soft">
      Cóndor bloquea sitios de phishing y malware en tu teléfono o computador, sin pedirte nada.
    </p>
    <div class="flex flex-wrap gap-3">
      <NuxtLink to="/buscar" class="rounded bg-condor px-4 py-2 font-semibold text-white">
        Revisar un enlace
      </NuxtLink>
    </div>
  </section>
</template>
