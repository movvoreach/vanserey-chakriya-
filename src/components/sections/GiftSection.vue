<script setup>
import { Download, Send } from 'lucide-vue-next'
import { invitedName, wedding } from '../../data/wedding.js'
import card from '../../assets/khqr-card.png'
import full from '../../assets/khqr-full.jpg'

// The site cannot see payments: this only lets the guest tell the groom, who checks his bank app.
const message = `${invitedName ? `ខ្ញុំឈ្មោះ ${invitedName} ` : 'ខ្ញុំ'}បានផ្ញើចំណងដៃតាម KHQR ជូន ${wedding.groom.short} និង ${wedding.bride.short}។ ខ្ញុំសូមភ្ជាប់រូបវិក្កយបត្រជាមួយសារនេះ។`
const telegram = `https://t.me/${wedding.telegram}?text=${encodeURIComponent(message)}`
const copy = () => navigator.clipboard?.writeText(message).catch(() => {})
</script>

<template>
  <section class="screen cream kbach gift" data-enter="flip"><div class="stage">
    <h2 v-reveal class="moul">ចំណងដៃ</h2>
    <p v-reveal="100">លោកអ្នកអាចផ្ញើចំណងដៃតាមរយៈ KHQR ខាងក្រោម។ សូមអរគុណ!</p>
    <div v-reveal:fade="150" class="khqr">
      <img :src="card" width="684" height="851" :alt="`KHQR ឈ្មោះ ${wedding.groom.full}`" />
    </div>
    <div class="actions">
      <a class="btn" :href="full" download="KHQR-Vannserry-Chakriya.jpg"><Download :size="18" />រក្សាទុករូប QR</a>
      <a class="btn ghost" :href="telegram" target="_blank" rel="noopener" @click="copy"><Send :size="18" />ខ្ញុំបានផ្ញើចំណងដៃ</a>
    </div>
    <p class="gift-note">រក្សាទុករូប រួចជ្រើសវាក្នុងកម្មវិធីធនាគារ។ ក្រោយផ្ញើរួច សូមជូនដំណឹងតាម Telegram ជាមួយរូបវិក្កយបត្រ។</p>
  </div></section>
</template>
