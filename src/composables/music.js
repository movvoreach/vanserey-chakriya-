import { ref } from 'vue'
import track from '../assets/music.m4a'

// Browsers only allow sound after a tap, so startMusic() is called from the "open envelope" button.
const audio = new Audio()
audio.preload = 'auto'
audio.loop = true
audio.volume = 0.6
audio.src = track

export const started = ref(false) // the guest has opened the envelope
export const wanted = ref(false) // the guest wants to hear music

const play = () => audio.play().catch(() => { if (!document.hidden) wanted.value = false })

export function startMusic() {
  started.value = true
  wanted.value = true
  play()
}
export function toggleMusic() {
  wanted.value = !wanted.value
  wanted.value ? play() : audio.pause()
}
// Quiet while the guest is in another app or on a phone call
document.addEventListener('visibilitychange', () => {
  if (document.hidden) audio.pause()
  else if (wanted.value) play()
})
