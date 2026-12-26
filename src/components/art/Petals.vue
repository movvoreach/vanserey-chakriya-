<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap, reduced } from '../../composables/motion.js'

const props = defineProps({ count: { type: Number, default: 16 }, rounds: { type: Number, default: 1 } })
const box = ref(null)
let ctx
onMounted(() => {
  if (reduced) return
  const { clientWidth: w, clientHeight: h } = box.value
  const rand = gsap.utils.random
  ctx = gsap.context(() => gsap.utils.toArray('i').forEach((el) => {
    const time = rand(5, 9)
    const wait = rand(0, 4)
    gsap.set(el, { x: rand(0, w), y: -30, scale: rand(0.7, 1.4), rotation: rand(0, 360) })
    gsap.to(el, { y: h + 30, rotation: '+=300', rotationX: rand(180, 540), rotationY: rand(90, 360), duration: time, delay: wait, ease: 'none', repeat: props.rounds - 1 })
    gsap.to(el, { x: `+=${rand(-90, 90)}`, duration: time / 4, delay: wait, ease: 'sine.inOut', yoyo: true, repeat: 4 * props.rounds - 1 })
  }), box.value)
})
onUnmounted(() => ctx?.revert())
</script>

<template>
  <div v-if="!reduced" ref="box" class="petals" aria-hidden="true"><i v-for="n in count" :key="n"></i></div>
</template>
