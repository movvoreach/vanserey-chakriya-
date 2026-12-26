<script setup>
import { Volume2, VolumeX } from 'lucide-vue-next'
import { started, toggleMusic, wanted } from '../composables/music.js'
</script>

<template>
  <button v-if="started" class="music" :class="{ on: wanted }" :aria-label="wanted ? 'បិទភ្លេង' : 'បើកភ្លេង'" @click="toggleMusic">
    <component :is="wanted ? Volume2 : VolumeX" :size="20" aria-hidden="true" />
  </button>
</template>
