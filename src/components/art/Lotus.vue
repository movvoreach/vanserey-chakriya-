<script setup>
import left from '../../assets/white-portrait.jpg'
import center from '../../assets/khmer-lean.jpg'
import right from '../../assets/white-heart.jpg'
import Medallion from './Medallion.vue'

const side = 'M4 58C70 62 118 92 134 128 140 172 162 222 198 252 104 248 8 186 4 58Z'
const middle = 'M200 2C246 48 272 92 272 136 272 184 240 226 200 254 160 226 128 184 128 136 128 92 154 48 200 2Z'
</script>

<template>
  <div class="lotus">
    <svg viewBox="0 0 400 258" role="img" aria-label="រូបថតកូនកំលោះ និងកូនក្រមុំ ក្នុងត្របកផ្កាឈូកបី">
      <defs>
        <clipPath id="petal-l"><path :d="side" /></clipPath>
        <clipPath id="petal-r"><path :d="side" transform="matrix(-1 0 0 1 400 0)" /></clipPath>
        <clipPath id="petal-c"><path :d="middle" /></clipPath>
      </defs>
      <g class="petal left"><g clip-path="url(#petal-l)"><image :href="left" x="-70" y="-5" width="270" height="405" /></g><path :d="side" /></g>
      <g class="petal right"><g clip-path="url(#petal-r)"><image :href="right" x="192" y="-50" width="262" height="393" /></g><path :d="side" transform="matrix(-1 0 0 1 400 0)" /></g>
      <g class="petal middle"><g clip-path="url(#petal-c)"><image :href="center" x="-24" y="-2" width="450" height="300" /></g><path :d="middle" /></g>
    </svg>
    <Medallion />
  </div>
</template>
