<script setup>
import { program } from '../../data/wedding.js'
import Angkor from '../art/Angkor.vue'

const sides = ['left', 'right']
</script>

<template>
  <section v-for="(day, d) in program" :key="day.title" class="screen cream kbach program" :data-enter="d ? 'slide' : 'flip'"><div class="stage">
    <h2 v-if="!d" v-reveal class="moul">កម្មវិធីសិរីមង្គលអាពាហ៍ពិពាហ៍</h2>
    <h3 v-reveal class="moul">{{ day.title }}</h3>
    <p v-reveal class="day-date">{{ day.date }}</p>
    <ol>
      <li v-for="([time, text], i) in day.items" :key="time" v-reveal:[sides[i%2]]="i * 90"><time>{{ time }}</time><span>{{ text }}</span></li>
    </ol>
    <Angkor v-if="!d" v-reveal="300" />
  </div></section>
</template>
