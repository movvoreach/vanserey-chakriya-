<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { Play } from 'lucide-vue-next'
import { gsap, reduced } from '../composables/motion.js'
import { startMusic } from '../composables/music.js'
import { guest, wedding } from '../data/wedding.js'
import Angkor from './art/Angkor.vue'
import Bouquet from './art/Bouquet.vue'
import Corners from './art/Corners.vue'
import Medallion from './art/Medallion.vue'
import Petals from './art/Petals.vue'
import Roof from './art/Roof.vue'
import photo from '../assets/cover-portrait.jpg'

// reveal: the page behind may start its own entrance; done: the envelope is finished
const emit = defineEmits(['reveal', 'done'])
const root = ref(null)
const playing = ref(false)
let ctx
let timeline

onMounted(() => { ctx = gsap.context(() => {}, root.value) })
onUnmounted(() => ctx?.revert())

function open() {
  if (playing.value) return
  playing.value = true
  startMusic()
  if (reduced) { emit('reveal'); emit('done'); return }
  ctx.add(() => {
    const rand = gsap.utils.random
    timeline = gsap.timeline({ onComplete: () => emit('done') })
      .set('.letter-stage', { autoAlpha: 1 })
      .to('.cover', { autoAlpha: 0, scale: 1.12, duration: 0.8, ease: 'power2.in' }, 0)
      .from('.envelope', { y: '85vh', rotation: -9, rotationX: 50, scale: 0.7, transformPerspective: 1200, duration: 1.3, ease: 'back.out(1.1)' }, 0.45)
      // wax seal glows, then breaks in a burst of gold
      .fromTo('.env-seal', { scale: 1, filter: 'brightness(1)' }, { scale: 1.14, filter: 'brightness(1.35)', immediateRender: false, duration: 0.4, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 1.8)
      .to('.env-seal', { scale: 1.9, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, 2.6)
      .fromTo('.burst i', { autoAlpha: 1, scale: 1, x: 0, y: 0 }, {
        x: () => rand(-1, 1) * innerWidth * 0.5, y: () => rand(-1, 0.75) * innerHeight * 0.42,
        scale: () => rand(0.2, 1.6), autoAlpha: 0, duration: () => rand(1.3, 2.6), ease: 'power3.out', immediateRender: false,
      }, 2.95)
      // flap folds back on its hinge; past 90° the lining shows and it drops behind the card
      .to('.env-flap', { rotationX: 90, transformPerspective: 1100, duration: 0.45, ease: 'power1.in' }, 2.95)
      .set('.env-flap', { zIndex: 0 }).set('.env-flap', { className: 'env-flap inside' }, '<')
      .to('.env-flap', { rotationX: 180, duration: 0.55, ease: 'power2.out' })
      .to('.rays', { autoAlpha: 1, scale: 1, rotation: 40, duration: 1.8, ease: 'power1.out' }, 3.4)
      .to('.env-card', { yPercent: -72, duration: 1.05, ease: 'power2.out' }, 3.75)
      .set('.env-card', { zIndex: 6 })
      .to('.env-back, .env-front, .env-flap', { y: '75vh', autoAlpha: 0, duration: 0.9, ease: 'power2.in' }, 4.75)
      .to('.env-card', { yPercent: 0, scale: 1.12, duration: 0.95, ease: 'power2.inOut' }, 4.8)
      .add(() => emit('reveal'), 6.5)
      .to('.env-card', { scale: 2.4, autoAlpha: 0, duration: 0.9, ease: 'power2.in' }, 6.5)
      .to(root.value, { autoAlpha: 0, duration: 0.8 }, 6.8)
  })
}
// A tap during the animation plays the rest faster
const hurry = () => timeline?.timeScale(2.6)
</script>

<template>
  <div ref="root" class="opening">
    <section class="cover" :inert="playing">
      <div class="cover-temple"><Angkor /></div>
      <div class="cover-card">
        <img class="cover-photo" :src="photo" alt="រូបថតកូនកំលោះ និងកូនក្រមុំ" />
        <Roof />
        <Bouquet class="on-left" />
        <Bouquet class="on-right" />
        <p class="moul cover-title">{{ wedding.title }}</p>
        <div class="cover-inner">
          <p class="moul cover-invite">សូមគោរពអញ្ជើញ</p>
          <div class="plaque">
            <svg v-for="n in 2" :key="n" viewBox="0 0 40 56" preserveAspectRatio="none" aria-hidden="true">
              <path d="M40 2H32C22 5 22 18 2 28 22 38 22 51 32 54H40" fill="#54789a" stroke="#c09645" stroke-width="3" />
              <path d="M12 28C20 25 23 20 26 12 30 18 30 24 27 28 30 32 30 38 26 44 23 36 20 31 12 28ZM31 9C36 13 38 20 36 27H40V9ZM31 47C36 43 38 36 36 29H40V47Z" fill="#ecd08f" />
            </svg>
            <p>{{ guest }}</p>
          </div>
          <button class="play" @click="open"><span><Play :size="22" fill="currentColor" /></span>បើកសំបុត្រ</button>
        </div>
      </div>
    </section>

    <div class="letter-stage" @click="hurry">
      <div class="rays"></div>
      <div class="envelope">
        <div class="env-back"></div>
        <div class="env-card">
          <Corners />
          <p class="moul">{{ wedding.title }}</p>
          <p class="moul env-names">{{ wedding.groom.short }}<small>និង</small>{{ wedding.bride.short }}</p>
          <p>{{ wedding.date }}</p>
        </div>
        <div class="env-front">
          <svg viewBox="0 0 400 280" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0 208 150 0 280Z" fill="#fbf3e1" stroke="#d9bd80" /><path d="M400 0 192 150 400 280Z" fill="#fbf3e1" stroke="#d9bd80" />
            <path d="M0 280 186 128Q200 118 214 128L400 280Z" fill="#fffaf0" stroke="#c9a35a" stroke-width="1.5" />
          </svg>
          <Angkor />
        </div>
        <div class="env-flap"></div>
        <div class="env-seal"><Medallion /></div>
      </div>
      <div class="burst" aria-hidden="true"><i v-for="n in 54" :key="n"></i></div>
      <Petals v-if="playing" :count="18" />
    </div>
  </div>
</template>
