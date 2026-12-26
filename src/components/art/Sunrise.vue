<script setup>
import Angkor from './Angkor.vue'
</script>

<template>
  <div class="sunrise" role="img" aria-label="ប្រាសាទអង្គរវត្តពេលព្រះអាទិត្យរះ">
    <div class="sun"></div>
    <div class="temple"><Angkor /></div>
    <div class="water"><div class="mirror"><Angkor /></div><i v-for="n in 7" :key="n"></i></div>
  </div>
</template>
