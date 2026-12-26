<script setup>
import layers from './angkor.js'
</script>

<template>
  <svg class="angkor" viewBox="0 0 800 272" aria-hidden="true">
    <template v-for="(l, i) in layers" :key="i">
      <path class="stone" :d="l.solid" /><path class="carving" :d="l.detail" />
    </template>
  </svg>
</template>
