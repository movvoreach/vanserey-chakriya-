<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import { animateScreens } from './composables/motion.js'
import MusicButton from './components/MusicButton.vue'
import NextButton from './components/NextButton.vue'
import OpeningEnvelope from './components/OpeningEnvelope.vue'
import HeroSection from './components/sections/HeroSection.vue'
import InvitationSection from './components/sections/InvitationSection.vue'
import GallerySection from './components/sections/GallerySection.vue'
import CountdownSection from './components/sections/CountdownSection.vue'
import ScheduleSection from './components/sections/ScheduleSection.vue'
import LocationSection from './components/sections/LocationSection.vue'
import RsvpSection from './components/sections/RsvpSection.vue'
import GiftSection from './components/sections/GiftSection.vue'
import ContactSection from './components/sections/ContactSection.vue'
import FooterSection from './components/sections/FooterSection.vue'

const live = ref(false) // the first screen has started its entrance
const open = ref(false) // the envelope is gone and the page can scroll
const main = ref(null)
let stop
const page = document.documentElement

onMounted(() => {
  history.scrollRestoration = 'manual'
  window.scrollTo(0, 0)
  page.classList.add('locked')
})
async function finish() {
  open.value = true
  page.classList.remove('locked')
  await nextTick()
  stop = animateScreens(main.value)
  main.value.focus({ preventScroll: true })
}
onUnmounted(() => { stop?.(); page.classList.remove('locked') })
</script>

<template>
  <OpeningEnvelope v-if="!open" @reveal="live = true" @done="finish" />
  <MusicButton />
  <div class="site" :class="{ live }" :inert="!open">
    <main ref="main" tabindex="-1">
      <HeroSection :live="live" />
      <InvitationSection />
      <GallerySection />
      <CountdownSection />
      <ScheduleSection />
      <LocationSection />
      <RsvpSection />
      <GiftSection />
      <ContactSection />
      <FooterSection />
    </main>
    <NextButton v-if="open" />
  </div>
</template>
