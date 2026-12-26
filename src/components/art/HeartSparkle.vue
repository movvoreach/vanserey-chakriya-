<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

// A heart traced in gold and rose sparkles around the couple, which then drifts away
const canvas = ref(null)
let frame
onMounted(() => {
  const el = canvas.value
  const c = el.getContext('2d')
  const w = el.clientWidth
  const h = el.clientHeight
  const dpr = Math.min(devicePixelRatio || 1, 2)
  el.width = w * dpr
  el.height = h * dpr
  c.scale(dpr, dpr)
  const size = Math.min(w * 0.42, h * 0.29)
  const cx = w * 0.5
  const cy = h * 0.27
  const point = (t) => [
    cx + (size / 16) * 16 * Math.sin(t) ** 3,
    cy - (size / 16) * 0.92 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)),
  ]
  const rand = (a, b) => a + Math.random() * (b - a)
  const colours = ['255,226,150', '255,240,215', '255,176,196']
  const dots = []
  const add = (x, y, o) => dots.push({ x, y, vx: 0, vy: 0, born: now, life: 1500, r: 2, c: colours[(Math.random() * 3) | 0], ...o })
  const heart = (x, y, r) => {
    c.beginPath()
    c.moveTo(x, y + r)
    c.bezierCurveTo(x - r * 1.7, y - r * 0.2, x - r * 0.8, y - r * 1.4, x, y - r * 0.4)
    c.bezierCurveTo(x + r * 0.8, y - r * 1.4, x + r * 1.7, y - r * 0.2, x, y + r)
    c.fill()
  }
  const trace = 1500
  const total = 5200
  const start = performance.now() + 900
  let now = start
  let last = 0
  const draw = (time) => {
    frame = requestAnimationFrame(draw)
    if (time < start) return
    now = time
    const age = time - start
    c.clearRect(0, 0, w, h)
    if (age > total) return cancelAnimationFrame(frame)
    // Both halves grow from the point at the bottom and meet at the top
    const reach = Math.min(1, age / trace)
    if (age < trace + 1100) {
      for (let k = Math.min(1, last); k < reach; k += 0.004) for (const s of [-1, 1]) {
        const [x, y] = point(Math.PI + s * Math.PI * k)
        // the curve bunches up at its two points, so thin the sparkles there
        for (let i = 0; i < 2; i++) if (Math.random() < 0.08 + Math.sin(Math.PI * k) ** 1.5) add(x + rand(-5, 5), y + rand(-5, 5), { vx: rand(-6, 6), vy: rand(-12, 4), r: rand(0.8, 2.6), life: rand(2000, 3100) })
      }
      if (reach < 1) for (const s of [-1, 1]) {
        const [x, y] = point(Math.PI + s * Math.PI * reach)
        add(x, y, { vx: rand(-40, 40), vy: rand(-30, 50), r: rand(1.5, 3.8), life: 700 })
      }
      if (Math.random() < 0.14) add(cx + rand(-size, size) * 1.2, cy + rand(0, size), { vx: rand(-14, 14), vy: rand(-46, -22), r: rand(4, 8), life: 2200, heart: true, c: colours[2] })
    }
    last = reach
    c.globalCompositeOperation = 'lighter'
    for (let i = dots.length - 1; i >= 0; i--) {
      const d = dots[i]
      const a = (time - d.born) / d.life
      if (a >= 1) { dots.splice(i, 1); continue }
      const sec = (time - d.born) / 1000
      const x = d.x + d.vx * sec
      const y = d.y + d.vy * sec
      const alpha = Math.min(1, a * 9) * (1 - a) * (0.65 + 0.35 * Math.sin(time / 90 + i))
      if (d.heart) { c.fillStyle = `rgba(${d.c},${alpha * 0.8})`; heart(x, y, d.r); continue }
      c.fillStyle = `rgba(${d.c},${alpha * 0.16})`
      c.beginPath(); c.arc(x, y, d.r * 4, 0, 7); c.fill()
      c.fillStyle = `rgba(${d.c},${alpha})`
      c.beginPath(); c.arc(x, y, d.r, 0, 7); c.fill()
    }
  }
  frame = requestAnimationFrame(draw)
})
onUnmounted(() => cancelAnimationFrame(frame))
</script>

<template>
  <canvas ref="canvas" class="heart-sparkle" aria-hidden="true"></canvas>
</template>
