<script setup>
import { nextTick, ref } from 'vue'
import { Download, Gift, Send, X } from 'lucide-vue-next'
import { gsap, reduced } from '../../composables/motion.js'
import { invitedName, wedding } from '../../data/wedding.js'
import Medallion from '../art/Medallion.vue'
import card from '../../assets/khqr-card.png'
import full from '../../assets/khqr-full.jpg'

// The site cannot see payments: this only lets the guest tell the groom, who checks his bank app.
const message = `${invitedName ? `ខ្ញុំឈ្មោះ ${invitedName} ` : 'ខ្ញុំ'}បានផ្ញើចំណងដៃតាម KHQR ជូន ${wedding.groom.short} និង ${wedding.bride.short}។ ខ្ញុំសូមភ្ជាប់រូបវិក្កយបត្រជាមួយសារនេះ។`
const telegram = `https://t.me/${wedding.telegram}?text=${encodeURIComponent(message)}`
const copy = () => navigator.clipboard?.writeText(message).catch(() => {})

const sheet = ref(null)
async function open() {
  sheet.value.showModal()
  await nextTick()
  if (!reduced) gsap.fromTo(sheet.value, { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform,opacity' })
}
const close = () => sheet.value.close()
</script>

<template>
  <section class="screen cream kbach gift" data-enter="flip"><div class="stage">
    <h2 v-reveal class="moul">ចំណងដៃ</h2>
    <p v-reveal="100">លោកអ្នកអាចផ្ញើចំណងដៃតាមរយៈ KHQR។ សូមអរគុណ!</p>
    <div v-reveal:zoom="150" class="medal"><Medallion /></div>
    <button class="btn open-pay" aria-haspopup="dialog" @click="open"><Gift :size="20" />ផ្ញើចំណងដៃ</button>
  </div></section>
  <Teleport to="body">
    <dialog ref="sheet" class="pay" aria-labelledby="pay-title" @click.self="close">
      <div class="pay-head">
        <h3 id="pay-title" class="moul">ស្កេនផ្ញើចំណងដៃ</h3>
        <button aria-label="បិទ" @click="close"><X :size="20" /></button>
      </div>
      <img :src="card" width="684" height="851" :alt="`KHQR ឈ្មោះ ${wedding.groom.full}`" />
      <ol>
        <li><b>១</b>រក្សាទុករូប QR ឬស្កេនពីទូរស័ព្ទផ្សេង</li>
        <li><b>២</b>បើកកម្មវិធីធនាគារ ហើយជ្រើសរូប QR</li>
        <li><b>៣</b>បញ្ចូលចំនួនទឹកប្រាក់ រួចផ្ញើ</li>
      </ol>
      <div class="pay-actions">
        <a class="btn" :href="full" download="KHQR-Vannserry-Chakriya.jpg"><Download :size="18" />រក្សាទុករូប QR</a>
        <a class="btn ghost" :href="telegram" target="_blank" rel="noopener" @click="copy"><Send :size="18" />ខ្ញុំបានផ្ញើចំណងដៃ</a>
      </div>
    </dialog>
  </Teleport>
</template>
