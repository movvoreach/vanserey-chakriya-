<script setup>
import { Phone } from 'lucide-vue-next'
import { wedding } from '../../data/wedding.js'
import Lotus from '../art/Lotus.vue'
</script>

<template>
  <section class="screen blue contact"><div class="stage">
    <Lotus class="still" />
    <h2 v-reveal class="moul">ទំនាក់ទំនងម្ចាស់កម្មវិធី</h2>
    <div class="phones">
      <a v-for="(p, i) in wedding.phones" :key="p" v-reveal:zoom="i * 120" :href="`tel:${p.replaceAll(' ', '')}`"><Phone :size="18" />{{ p }}</a>
    </div>
  </div></section>
</template>
