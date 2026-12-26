<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { gsap, reduced } from '../../composables/motion.js'
import { khmer } from '../../composables/khmer.js'
import { wedding } from '../../data/wedding.js'
import Sunrise from '../art/Sunrise.vue'

// wedding.start carries +07:00 (Asia/Phnom_Penh), so the count is right wherever the guest is
const now = ref(Date.now())
let timer
onMounted(() => { timer = setInterval(() => { now.value = Date.now() }, 1000) })
onUnmounted(() => clearInterval(timer))
const left = computed(() => Math.max(0, new Date(wedding.start).getTime() - now.value))
const units = computed(() => {
  const s = Math.floor(left.value / 1000)
  return [['ថ្ងៃ', Math.floor(s / 86400)], ['ម៉ោង', Math.floor(s / 3600) % 24], ['នាទី', Math.floor(s / 60) % 60], ['វិនាទី', s % 60]]
})
// Numbers flip over like a calendar page when they change
const vFlip = {
  updated(el, { value, oldValue }) {
    if (value !== oldValue && !reduced) gsap.fromTo(el, { rotationX: -90, opacity: 0.2, transformPerspective: 300 }, { rotationX: 0, opacity: 1, duration: 0.45, ease: 'back.out(1.6)', overwrite: true })
  },
}
</script>

<template>
  <section class="screen count" aria-label="រាប់ថយក្រោយ">
    <template v-if="left > 0">
      <h2 v-reveal class="moul">នៅសល់ពេល</h2>
      <dl>
        <div v-for="([label, value], i) in units" :key="label" v-reveal:zoom="i * 120"><dd><span v-flip="value">{{ khmer(value) }}</span></dd><dt>{{ label }}</dt></div>
      </dl>
      <p v-reveal="400" class="count-date">{{ wedding.date }}</p>
    </template>
    <h2 v-else class="moul">សូមអរគុណចំពោះវត្តមានរបស់លោកអ្នក</h2>
    <Sunrise v-reveal:fade />
  </section>
</template>
