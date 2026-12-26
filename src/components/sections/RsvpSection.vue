<script setup>
import { computed, nextTick, ref } from 'vue'
import { CircleCheck, Copy, Heart, Minus, Plus, Send } from 'lucide-vue-next'
import { gsap, reduced } from '../../composables/motion.js'
import { khmer } from '../../composables/khmer.js'
import { invitedName, wedding } from '../../data/wedding.js'
import Corners from '../art/Corners.vue'

// api/rsvp.js sends the answer to the groom's Telegram. If that fails, the guest gets a button that opens
// a Telegram chat with the message already typed (also copied, for apps that ignore the prepared text).
const name = ref(invitedName)
const coming = ref(true)
const count = ref(1)
const done = ref(false)
const sending = ref(false)
const sent = ref(false) // Telegram accepted the latest answer
let sentBefore = false
const copied = ref(false)
const thanks = ref(null)
const message = computed(() => coming.value
  ? `ខ្ញុំឈ្មោះ ${name.value.trim()} សូមបញ្ជាក់ថានឹងចូលរួមពិធីអាពាហ៍ពិពាហ៍ ${wedding.groom.short} និង ${wedding.bride.short} ចំនួន ${khmer(count.value, 1)} នាក់។`
  : `ខ្ញុំឈ្មោះ ${name.value.trim()} សូមអភ័យទោស មិនអាចចូលរួមពិធីអាពាហ៍ពិពាហ៍ ${wedding.groom.short} និង ${wedding.bride.short} បានទេ។`)
const telegram = computed(() => `https://t.me/${wedding.telegram}?text=${encodeURIComponent(message.value)}`)

async function send() {
  const stop = new AbortController()
  const timer = setTimeout(() => stop.abort(), 12000)
  try {
    const response = await fetch('/api/rsvp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name.value.trim(), coming: coming.value, count: count.value, edited: sentBefore }),
      signal: stop.signal,
    })
    return response.ok && (await response.json()).ok === true
  } catch { return false } finally { clearTimeout(timer) }
}
async function submit() {
  if (!name.value.trim() || sending.value) return
  sending.value = true
  sent.value = await send()
  sentBefore ||= sent.value
  sending.value = false
  done.value = true
  await nextTick()
  thanks.value?.focus({ preventScroll: true })
  if (!reduced) gsap.from(thanks.value.children, { opacity: 0, y: 24, scale: 0.94, stagger: 0.12, duration: 0.7, ease: 'back.out(1.5)' })
}
async function copy() {
  try { await navigator.clipboard.writeText(message.value); copied.value = true } catch { copied.value = false }
}
</script>

<template>
  <section class="screen floral rsvp"><div class="stage">
    <article class="sheet">
      <Corners />
      <h2 v-reveal class="moul">បញ្ជាក់ការចូលរួម</h2>
      <form v-if="!done" :inert="sending" @submit.prevent="submit">
        <label for="guest-name">ឈ្មោះភ្ញៀវ</label>
        <input id="guest-name" v-model="name" required maxlength="80" autocomplete="name" placeholder="សូមបញ្ចូលឈ្មោះ" />
        <fieldset>
          <legend>ការចូលរួម</legend>
          <label><input v-model="coming" type="radio" name="coming" :value="true" /><span>ចូលរួម</span></label>
          <label><input v-model="coming" type="radio" name="coming" :value="false" /><span>មិនអាចចូលរួម</span></label>
        </fieldset>
        <div v-if="coming" class="stepper">
          <span id="count-label">ចំនួនអ្នកចូលរួម</span>
          <button type="button" aria-label="បន្ថយ" :disabled="count <= 1" @click="count--"><Minus :size="18" /></button>
          <output aria-labelledby="count-label">{{ khmer(count, 1) }} នាក់</output>
          <button type="button" aria-label="បន្ថែម" :disabled="count >= 10" @click="count++"><Plus :size="18" /></button>
        </div>
        <button class="btn" type="submit" :disabled="sending"><Heart :size="18" />{{ sending ? 'កំពុងផ្ញើ...' : 'បញ្ជាក់' }}</button>
      </form>
      <div v-else ref="thanks" class="rsvp-thanks" tabindex="-1">
        <h3 class="moul">សូមអរគុណ {{ name.trim() }}!</h3>
        <blockquote>{{ message }}</blockquote>
        <p v-if="sent" class="sent"><CircleCheck :size="20" />ចម្លើយរបស់លោកអ្នកបានផ្ញើរួចហើយ។</p>
        <template v-else><p>ចម្លើយនេះមិនទាន់បានផ្ញើទេ។ សូមចុចប៊ូតុងខាងក្រោម រួចចុចផ្ញើក្នុង Telegram។ បើប្រអប់សារនៅទទេ សូម Paste សារដែលបានចម្លងរួច។</p>
        <div class="actions">
          <a class="btn" :href="telegram" target="_blank" rel="noopener" @click="copy"><Send :size="18" />ផ្ញើតាម Telegram</a>
          <button class="btn ghost" @click="copy"><Copy :size="18" />{{ copied ? 'បានចម្លង' : 'ចម្លងសារ' }}</button>
        </div>
        </template>
        <button class="edit" @click="done = false; copied = false">កែចម្លើយ</button>
      </div>
    </article>
  </div></section>
</template>
