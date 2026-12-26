<script setup>
// Khmer roof edge with hanging vines and yellow rumduol flowers
const edge = 'M0 104C18 112 38 104 48 84 60 64 82 74 100 62 124 46 138 52 156 36 174 22 190 26 200 6 210 26 226 22 244 36 262 52 276 46 300 62 318 74 340 64 352 84 362 104 382 112 400 104'
const vines = [[6, 96, 88, 10, 9], [30, 100, 58, -8, 6], [58, 74, 40, 8, 5], [92, 62, 26, -5, 3], [394, 96, 96, -10, 9], [368, 100, 50, 8, 5], [340, 74, 44, -8, 5], [310, 63, 24, 5, 3]].map(([x, y, len, bend, n], v) => {
  const at = (t) => [2 * bend * t * (1 - t) * 2, len * t]
  return {
    x, y, stem: `M0 0Q${bend * 2} ${len / 2} 0 ${len}`, delay: `${-v * 0.9}s`,
    leaves: Array.from({ length: n * 2 }, (_, i) => {
      const [lx, ly] = at((i + 1) / (n * 2))
      return { t: `translate(${lx.toFixed(1)} ${ly.toFixed(1)}) rotate(${(i % 2 ? 1 : -1) * (125 - (i % 3) * 14)}) scale(${(1.05 - (i / (n * 2)) * 0.45).toFixed(2)})`, c: ['#3f6b35', '#5c8a45', '#2f5530'][i % 3] }
    }),
    bloom: at(0.62),
  }
})
</script>

<template>
  <svg class="roof" viewBox="0 0 400 200" aria-hidden="true">
    <defs>
      <pattern id="tiles" width="14" height="12" patternUnits="userSpaceOnUse">
        <rect width="14" height="12" fill="#4f7596" /><path d="M0 0A7 8 0 0 0 14 0M-7 6A7 8 0 0 0 7 6A7 8 0 0 0 21 6" fill="#6d95b6" stroke="#ecd08f" stroke-width=".7" />
      </pattern>
      <linearGradient id="roof-gold" x1="0" x2="1"><stop offset="0" stop-color="#f3d998" /><stop offset=".3" stop-color="#b9812f" /><stop offset=".5" stop-color="#ffedb8" /><stop offset=".7" stop-color="#b9812f" /><stop offset="1" stop-color="#f3d998" /></linearGradient>
    </defs>
    <path :d="`${edge}V0H0Z`" fill="url(#tiles)" />
    <g v-for="(v, i) in vines" :key="i" :transform="`translate(${v.x} ${v.y})`"><g class="vine" :style="{ animationDelay: v.delay }">
      <path :d="v.stem" fill="none" stroke="#54713a" stroke-width="1.4" />
      <path v-for="(l, k) in v.leaves" :key="k" :transform="l.t" :fill="l.c" stroke="#24401f" stroke-width=".4" d="M0 0C-6 -4 -6 -12 0 -17 6 -12 6 -4 0 0Z" />
      <g :transform="`translate(${v.bloom[0]} ${v.bloom[1]})`"><path v-for="k in 3" :key="k" :transform="`rotate(${k * 120 + 180})`" d="M0 0C-7 -2 -7 -9 0 -11 7 -9 7 -2 0 0Z" fill="#f4d160" stroke="#b98a24" stroke-width=".6" /><circle r="2.6" fill="#d9a02e" /></g>
    </g></g>
    <path :d="edge" fill="none" stroke="#6b4a12" stroke-width="11" /><path :d="edge" fill="none" stroke="url(#roof-gold)" stroke-width="7.500" />
    <path :d="edge" fill="none" stroke="#7d5a16" stroke-width="2.6" stroke-dasharray="0 6" stroke-linecap="round" />
    <g fill="url(#roof-gold)" stroke="#6b4a12" stroke-width=".8">
      <path v-for="[x, y, s] in [[48, 82, 1], [100, 61, 1], [156, 35, -1], [244, 35, 1], [300, 61, -1], [352, 82, -1]]" :key="x" :transform="`translate(${x} ${y}) scale(${s} 1)`" d="M-9 -6C-2 -10 8 -6 9 3 10 12 0 15 -3 9 -5 4 1 1 3 5 5 1 0 -3 -9 -6Z" />
      <path d="M200 34C191 26 192 16 200 2 208 16 209 26 200 34Z" />
    </g>
  </svg>
</template>
