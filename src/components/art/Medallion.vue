<script setup>
import { useId } from 'vue'
import { wedding } from '../../data/wedding.js'

const id = useId()
const [rx, ry] = [78, 112]
const count = 28

// Space the leaves evenly along the oval, each pointing straight outwards
const samples = Array.from({ length: 1441 }, (_, i) => {
  const a = (i / 1440) * Math.PI * 2 - Math.PI / 2
  return { x: rx * Math.cos(a), y: ry * Math.sin(a), a }
})
let total = 0
samples.forEach((p, i) => { p.d = i ? (total += Math.hypot(p.x - samples[i - 1].x, p.y - samples[i - 1].y)) : 0 })
const at = (f) => {
  const p = samples.find((s) => s.d >= f * total) ?? samples[0]
  const deg = (Math.atan2(Math.sin(p.a) / ry, Math.cos(p.a) / rx) * 180) / Math.PI + 90
  return `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${deg.toFixed(2)})`
}
const leaves = Array.from({ length: count }, (_, i) => {
  const size = i % 14 === 0 ? 1.5 : i % 7 === 0 ? 1.2 : i % 2 ? 0.72 : 0.95
  return { t: `${at(i / count)} scale(${size})`, big: size >= 0.95 }
}).sort((a, b) => a.big - b.big)
const curls = Array.from({ length: count }, (_, i) => at((i + 0.5) / count))
</script>

<template>
  <svg class="medallion" viewBox="-128 -172 256 344" role="img" :aria-label="`${wedding.groom.short} និង ${wedding.bride.short}`">
    <defs>
      <linearGradient :id="`${id}g`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f7e3ab" /><stop offset=".35" stop-color="#c99a45" /><stop offset=".6" stop-color="#8f6324" /><stop offset="1" stop-color="#ecca80" />
      </linearGradient>
      <radialGradient :id="`${id}m`"><stop offset="0" stop-color="#557a9b" /><stop offset="1" stop-color="#34536f" /></radialGradient>
    </defs>
    <g :stroke="`url(#${id}g)`" fill="none" stroke-width="1.8" stroke-linecap="round">
      <path v-for="(t, i) in curls" :key="i" :transform="t" d="M0 0V-13M0 -8C-8 -8 -10 -17 -4 -18 0 -18 0 -13 -3 -13M0 -8C8 -8 10 -17 4 -18 0 -18 0 -13 3 -13" />
    </g>
    <g v-for="(l, i) in leaves" :key="i" :transform="l.t">
      <path :fill="`url(#${id}g)`" stroke="#34536f" stroke-width=".8" d="M0 3C-13 0-15-12-8-17-9-22-3-24 0-35 3-24 9-22 8-17 15-12 13 0 0 3Z" />
      <path fill="#3f617f" d="M0-2C-6-6-6-12 0-20 6-12 6-6 0-2Z" /><circle cy="-8" r="1.8" fill="#f0d48f" />
    </g>
    <ellipse :rx="rx + 1" :ry="ry + 1" :fill="`url(#${id}m)`" :stroke="`url(#${id}g)`" stroke-width="5" />
    <ellipse :rx="rx - 6" :ry="ry - 6" fill="none" stroke="#e5c47c" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 6.500" />
    <ellipse :rx="rx - 12" :ry="ry - 12" fill="none" stroke="#c99a45" stroke-width="1" />
    <g class="initials" text-anchor="middle" :fill="`url(#${id}g)`" stroke="#34536f" stroke-width="5" paint-order="stroke" stroke-linejoin="round">
      <text x="-24" y="4">វ</text><text x="22" y="36">ច</text>
    </g>
  </svg>
</template>
