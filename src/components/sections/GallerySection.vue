<script setup>
import { nextTick, ref } from 'vue'
import { ChevronLeft, ChevronRight, X } from 'lucide-vue-next'
import { gsap, reduced } from '../../composables/motion.js'
import { khmer } from '../../composables/khmer.js'
import khmerEmbrace from '../../assets/khmer-embrace.jpg'
import khmerGarden from '../../assets/khmer-garden.jpg'
import khmerGaze from '../../assets/khmer-gaze.jpg'
import khmerLean from '../../assets/khmer-lean.jpg'
import whiteBouquet from '../../assets/white-bouquet.jpg'
import whiteHeart from '../../assets/white-heart.jpg'
import whitePortrait from '../../assets/white-portrait.jpg'
import whiteSeated from '../../assets/white-seated.jpg'

// Each album fills one screen: wide photo, two tall photos, wide photo
const albums = [
  { title: 'សម្លៀកបំពាក់ប្រពៃណីខ្មែរ', photos: [khmerGaze, khmerEmbrace, khmerGarden, khmerLean] },
  { title: 'សម្លៀកបំពាក់អាពាហ៍ពិពាហ៍', photos: [whiteBouquet, whiteHeart, whitePortrait, whiteSeated] },
]
const photos = albums.flatMap((a) => a.photos)
const dialog = ref(null)
const image = ref(null)
const current = ref(0)

async function animate(x) {
  await nextTick()
  if (!reduced) gsap.fromTo(image.value, { opacity: 0, x, scale: 0.92 }, { opacity: 1, x: 0, scale: 1, duration: 0.5, ease: 'power3.out', overwrite: true })
}
function show(photo) {
  current.value = photos.indexOf(photo)
  dialog.value.showModal()
  animate(0)
}
function step(n) {
  current.value = (current.value + n + photos.length) % photos.length
  animate(n * 90)
}
// Swipe left or right on a phone
let touchX = 0
const touchEnd = (e) => { const d = e.changedTouches[0].clientX - touchX; if (Math.abs(d) > 45) step(d < 0 ? 1 : -1) }
</script>

<template>
  <section v-for="(album, a) in albums" :key="album.title" class="screen photos" :class="a ? 'blue' : 'cream'" :data-enter="a ? 'zoom' : 'flip'"><div class="stage">
    <h2 v-reveal class="moul">{{ album.title }}</h2>
    <div class="album">
      <button v-for="(photo, i) in album.photos" :key="photo" v-reveal:flip="i * 160" :aria-label="`មើលរូបភាពទី ${khmer(photos.indexOf(photo) + 1)}`" @click="show(photo)">
        <img :src="photo" alt="" />
      </button>
    </div>
  </div></section>

  <dialog ref="dialog" class="viewer" aria-label="រូបភាព" @click.self="dialog.close()" @keydown.left="step(-1)" @keydown.right="step(1)" @touchstart.passive="touchX = $event.changedTouches[0].clientX" @touchend.passive="touchEnd">
    <img ref="image" :src="photos[current]" :alt="`រូបភាពទី ${khmer(current + 1)}`" />
    <button class="close" aria-label="បិទ" @click="dialog.close()"><X /></button>
    <button class="prev" aria-label="រូបមុន" @click="step(-1)"><ChevronLeft /></button>
    <span class="counter">{{ khmer(current + 1, 1) }} / {{ khmer(photos.length, 1) }}</span>
    <button class="next" aria-label="រូបបន្ទាប់" @click="step(1)"><ChevronRight /></button>
  </dialog>
</template>
