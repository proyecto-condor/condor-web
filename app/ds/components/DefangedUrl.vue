<script setup lang="ts">
defineProps<{ value: string; label?: string }>();
</script>

<template>
  <span class="inline-block select-none rounded bg-graphite-soft px-2 py-1 font-mono text-sm text-cream">
    <span class="sr-only">{{ label ? `${label}: ` : '' }}</span>{{ value }}
  </span>
</template>
