<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { reduced } from '../composables/motion.js'

// Finishes a screen that is taller than the phone first, then moves on. On the last screen it returns to the start.
const atEnd = ref(false)
const progress = ref(0)
const go = (top) => window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
function next() {
  if (atEnd.value) return go(0)
  const y = window.scrollY
  const h = window.innerHeight
  const screens = [...document.querySelectorAll('.screen')]
  const now = screens.findLast((el) => el.offsetTop <= y + 10) ?? screens[0]
  const end = now.offsetTop + now.offsetHeight
  const rest = end - (y + h)
  go(rest > 40 ? y + Math.min(rest, h * 0.8) : end)
}
function check() {
  const end = document.documentElement.scrollHeight - window.innerHeight
  progress.value = Math.min(1, Math.max(0, window.scrollY / end))
  atEnd.value = window.scrollY >= end - 60
}
onMounted(() => window.addEventListener('scroll', check, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', check))
</script>

<template>
  <button class="next-screen" :class="{ up: atEnd, first: progress < 0.02 }" :aria-label="atEnd ? 'ត្រឡប់ទៅដើមវិញ' : 'ទំព័របន្ទាប់'" @click="next">
    <svg viewBox="-36 -36 72 72" aria-hidden="true">
      <g class="lotus-ring"><path v-for="n in 12" :key="n" :transform="`rotate(${n * 30})`" d="M0 -22C-10 -25 -8 -31 0 -36 8 -31 10 -25 0 -22Z" /></g>
      <circle class="face" r="24.5" /><circle class="track" r="21" />
      <circle class="done" r="21" pathLength="1" transform="rotate(-90)" :style="{ strokeDashoffset: 1 - progress }" />
      <g class="arrow-turn"><g class="arrows"><path d="M-7 -6.5 0 0 7 -6.5" /><path d="M-7 1.5 0 8 7 1.5" /></g></g>
    </svg>
  </button>
</template>
