<script setup>
import { computed, ref } from 'vue'
import { Check, Copy, Send } from 'lucide-vue-next'
import { wedding } from '../data/wedding.js'
import Corners from './art/Corners.vue'

// The family's tool, opened with ?links: type a name, tap send, choose the app.
const name = ref('')
const input = ref(null)
const status = ref('') // copied | failed
const canShare = typeof navigator.share === 'function'
const local = /^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname)
const site = local ? wedding.siteUrl : location.origin
const guest = computed(() => name.value.trim())
// Khmer letters stay readable and spaces become +. Everything else is escaped, because chat apps can cut a link
// at punctuation; the invisible spaces some Khmer keyboards add are dropped for the same reason
// (but not U+200D, which joins family emoji).
const escape = (c) => encodeURIComponent(c).replace(/[!'()*.~_-]/g, (x) => '%' + x.charCodeAt(0).toString(16).toUpperCase())
const link = computed(() => `${site}/?to=${guest.value.replace(/[\u200B\u2060\uFEFF]/g, '').replace(/\s+/g, ' ').replace(/[^\p{L}\p{M}\p{N} ]/gu, escape).replaceAll(' ', '+')}`)

async function copy() {
  if (!guest.value) return input.value.focus()
  try { await navigator.clipboard.writeText(link.value); status.value = 'copied' } catch { status.value = 'failed' }
}
async function send() {
  if (!guest.value) return input.value.focus()
  if (!canShare) return copy()
  try { await navigator.share({ text: link.value }) } catch (e) { if (e.name !== 'AbortError') copy() }
}
</script>

<template>
  <main class="maker cream">
    <article class="sheet">
      <Corners />
      <h1 class="moul">អញ្ជើញភ្ញៀវ</h1>
      <form @submit.prevent="send">
        <label for="name">ឈ្មោះភ្ញៀវ</label>
        <input id="name" ref="input" v-model="name" maxlength="80" autocomplete="off" placeholder="លោក សុខ ដារ៉ា" @input="status = ''" />
        <button v-if="canShare" class="btn" type="submit"><Send :size="20" />ផ្ញើ</button>
        <button class="btn" :class="{ ghost: canShare }" :type="canShare ? 'button' : 'submit'" @click="canShare && copy()"><component :is="status === 'copied' ? Check : Copy" :size="20" />{{ status === 'copied' ? 'បានចម្លង! ឥឡូវ Paste ទៅភ្ញៀវ' : 'ចម្លង' }}</button>
      </form>
      <p v-if="guest" class="link">{{ link }}</p>
      <p v-if="status === 'failed'" class="warn" role="alert">ចម្លងមិនបានទេ។ សូមបើកទំព័រនេះក្នុង Safari ឬ Chrome។</p>
    </article>
  </main>
</template>
