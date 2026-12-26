<script setup>
import { MapPin } from 'lucide-vue-next'
import { wedding } from '../../data/wedding.js'
import RouteMap from '../art/RouteMap.vue'
import mapQr from '../../assets/map-qr.png'

const embed = `https://maps.google.com/maps?q=${wedding.mapPoint}&z=15&hl=km&output=embed`
</script>

<template>
  <section class="screen blue location"><div class="stage">
    <h2 v-reveal class="moul">ទីតាំងកម្មវិធី</h2>
    <p v-reveal><strong>{{ wedding.venue }}</strong><br />{{ wedding.address }}</p>
    <iframe v-reveal:fade :src="embed" title="Google Maps ទីតាំងកម្មវិធី" referrerpolicy="no-referrer-when-downgrade"></iframe>
    <div v-reveal class="location-row">
      <a class="btn" :href="wedding.mapUrl" target="_blank" rel="noreferrer"><MapPin :size="18" />បើកផែនទី</a>
      <figure><img :src="mapQr" width="92" height="92" alt="QR code ទីតាំងកម្មវិធី" /><figcaption>ស្កេនទីតាំងកម្មវិធី</figcaption></figure>
    </div>
  </div></section>

  <section class="screen cream" data-enter="slide"><div class="stage">
    <h2 v-reveal class="moul">ផែនទីផ្លូវទៅផ្ទះពិធី</h2>
    <RouteMap v-reveal:fade />
  </div></section>
</template>
