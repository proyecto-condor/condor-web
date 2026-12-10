<template>
  <div class="min-h-screen">
    <header class="bg-graphite text-cream">
      <div class="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <NuxtLink to="/" class="text-lg font-semibold">Proyecto Cóndor</NuxtLink>
        <nav class="flex gap-4 text-sm">
          <NuxtLink to="/buscar">Buscar</NuxtLink>
          <NuxtLink to="/reportar">Reportar</NuxtLink>
        </nav>
      </div>
    </header>
    <main class="mx-auto max-w-3xl px-4 py-8">
      <slot />
    </main>
    <footer class="mx-auto max-w-3xl px-4 py-8 text-sm text-graphite-soft">
      Un mundo sin fraude. No guardamos tu historial de navegación.
    </footer>
  </div>
</template>
