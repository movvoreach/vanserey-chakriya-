<script setup>
import { useId } from 'vue'
const id = useId()
const petal = 'M0 0C-17 -13 -16 -40 0 -59 16 -40 17 -13 0 0Z'
const lotus = [[-82, 0.82], [82, 0.82], [-58, 0.95], [58, 0.95], [-34, 1.03], [34, 1.03], [0, 1.08], [-68, 0.7], [68, 0.7], [-18, 0.88], [18, 0.88], [-42, 0.72], [42, 0.72], [0, 0.7]]
const lotuses = [[62, 176, 1.15, -8], [146, 214, 0.86, 12]]
const frangipani = [[22, 122, 0.72, 10], [112, 218, 0.8, 30], [96, 134, 0.56, 50], [24, 222, 0.86, 0], [190, 226, 0.66, 20], [44, 88, 0.46, 35]]
const leaves = [[34, 200, -48, 1.5], [18, 170, -22, 1.7], [60, 150, 4, 1.6], [96, 176, 26, 1.7], [124, 200, 44, 1.5], [168, 226, 62, 1.4], [40, 130, -8, 1.2]]
const buds = [[92, 176, 14, 100], [30, 160, -10, 104], [178, 226, 16, 70]]
</script>

<template>
  <svg class="bouquet" viewBox="0 0 230 240" aria-hidden="true">
    <defs>
      <linearGradient :id="`${id}p`" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff1ee" /><stop offset=".55" stop-color="#f3a9b8" /><stop offset="1" stop-color="#c9406c" /></linearGradient>
      <radialGradient :id="`${id}f`" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="30"><stop offset=".1" stop-color="#f0a92c" /><stop offset=".5" stop-color="#ffe9a8" /><stop offset=".85" stop-color="#fffaf0" /></radialGradient>
      <linearGradient :id="`${id}l`" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1f3d24" /><stop offset="1" stop-color="#6b9650" /></linearGradient>
    </defs>
    <g v-for="[x, y, r, s] in leaves" :key="`l${x}`" :transform="`translate(${x} ${y}) rotate(${r}) scale(${s})`"><path d="M0 0C-15 -14 -13 -40 0 -58 13 -40 15 -14 0 0Z" :fill="`url(#${id}l)`" stroke="#1b331d" stroke-width=".5" /><path d="M0 -3V-50M0 -14L-7 -23M0 -14L7 -23M0 -27L-6 -36M0 -27L6 -36" stroke="#a9c587" stroke-width=".6" fill="none" /></g>
    <g v-for="[x, y, r, len] in buds" :key="`b${x}`" :transform="`translate(${x} ${y}) rotate(${r})`"><path :d="`M0 0V${-len}`" stroke="#55793f" stroke-width="2.4" /><g :transform="`translate(0 ${-len + 6}) scale(.52)`"><path v-for="a in [-13, 13, 0]" :key="a" :transform="`rotate(${a})`" :d="petal" :fill="`url(#${id}p)`" stroke="#a93358" stroke-width="1" /></g></g>
    <g :transform="'translate(108 236)'"><path d="M0 0L-10 -30C-52 -34 -78 -12 -72 8 -30 22 40 22 76 6 78 -16 44 -36 12 -31Z" :fill="`url(#${id}l)`" stroke="#1b331d" /><path d="M0 0L-60 -8M0 0L-36 -24M0 0L36 -24M0 0L64 -8" stroke="#9dbd7d" stroke-width=".8" /></g>
    <g v-for="[x, y, s, r] in lotuses" :key="`o${x}`" :transform="`translate(${x} ${y}) rotate(${r}) scale(${s})`"><path v-for="([a, k], i) in lotus" :key="i" :transform="`rotate(${a}) scale(${k})`" :d="petal" :fill="`url(#${id}p)`" stroke="#b5476b" stroke-width=".8" /></g>
    <g v-for="[x, y, s, r] in frangipani" :key="`f${x}`" :transform="`translate(${x} ${y}) rotate(${r}) scale(${s})`"><path v-for="k in 5" :key="k" :transform="`rotate(${k * 72})`" d="M0 0C-15 -7 -15 -25 -3 -30 11 -30 12 -11 0 0Z" :fill="`url(#${id}f)`" stroke="#d8b77a" stroke-width=".7" /></g>
  </svg>
</template>
