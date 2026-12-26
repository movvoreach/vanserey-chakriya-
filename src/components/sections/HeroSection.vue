<script setup>
import { reduced } from '../../composables/motion.js'
import { wedding } from '../../data/wedding.js'
import HeartSparkle from '../art/HeartSparkle.vue'
import Lotus from '../art/Lotus.vue'
import Petals from '../art/Petals.vue'
import photo from '../../assets/khmer-close.jpg'

defineProps({ live: Boolean })
</script>

<template>
  <section class="screen hero">
    <img class="hero-photo" :src="photo" alt="" />
    <template v-if="live"><Petals :rounds="2" /><HeartSparkle v-if="!reduced" /></template>
    <Lotus />
    <div class="hero-text">
      <h1 class="moul">{{ wedding.groom.short }} <span>និង</span> {{ wedding.bride.short }}</h1>
      <p class="save">សូមរក្សាទុកកាលបរិច្ឆេទ</p>
      <p class="moul hero-date"><span>{{ wedding.parts.weekday }}</span><span>{{ wedding.parts.day }} {{ wedding.parts.month }}</span><span>{{ wedding.parts.year }}</span></p>
    </div>
  </section>
</template>
