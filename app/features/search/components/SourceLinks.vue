<script setup lang="ts">
defineProps<{ urls: readonly string[] }>();
</script>

<template>
  <ul class="space-y-1">
    <li v-for="url in urls" :key="url" class="break-all">
      <a :href="url" rel="noopener nofollow" target="_blank" class="underline">{{ url }}</a>
    </li>
  </ul>
</template>
