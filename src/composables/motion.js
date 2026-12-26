import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

// v-reveal, v-reveal:left | right | zoom | flip | fade, optional delay in ms.
// Plays each time the element comes into view; adds .shown for CSS effects such as the map roads.
const start = { up: { y: 34 }, left: { x: -46 }, right: { x: 46 }, zoom: { scale: 0.8 }, flip: { rotationX: -75, y: 24, transformPerspective: 700 }, fade: {} }
const seen = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
  const { from, delay } = target._reveal
  if (!isIntersecting) {
    target.classList.remove('shown')
    if (!reduced) { gsap.killTweensOf(target); gsap.set(target, { opacity: 0, ...from }) }
  } else if (intersectionRatio >= 0.12 && !target.classList.contains('shown')) {
    target.classList.add('shown')
    if (!reduced) gsap.to(target, { opacity: 1, x: 0, y: 0, scale: 1, rotationX: 0, duration: 0.95, delay, ease: 'power3.out', clearProps: 'transform' })
  }
}), { threshold: [0, 0.12] })
export const vReveal = {
  mounted(el, { value = 0, arg = 'up' }) {
    el._reveal = { from: start[arg], delay: value / 1000 }
    if (!reduced) gsap.set(el, { opacity: 0, ...start[arg] })
    seen.observe(el)
  },
  unmounted: (el) => { seen.unobserve(el); gsap.killTweensOf(el) },
}

// Page transitions and parallax, tied to the scroll position
const enter = {
  flip: { rotationX: -55, y: 80, transformPerspective: 1100 },
  zoom: { scale: 0.6 },
  slide: { xPercent: 70, rotation: 7 },
}
export function animateScreens(root) {
  if (reduced) return () => {}
  const ctx = gsap.context(() => {
    root.querySelectorAll('.screen').forEach((screen) => {
      const stage = screen.querySelector('.stage')
      if (stage) {
        gsap.from(stage, { opacity: 0, ...enter[screen.dataset.enter ?? 'zoom'], ease: 'none', scrollTrigger: { trigger: screen, start: 'top bottom', end: 'top top', scrub: true } })
        gsap.fromTo(stage, { '--leave': 1 }, { '--leave': 0.15, ease: 'none', immediateRender: false, scrollTrigger: { trigger: screen, start: 'bottom bottom', end: 'bottom 10%', scrub: true } })
      }
      if (screen.matches('.floral')) gsap.fromTo(screen, { '--drift': '-45px' }, { '--drift': '45px', ease: 'none', scrollTrigger: { trigger: screen, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
    gsap.to('.hero-photo', { yPercent: 20, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to('.hero-text', { y: -50, opacity: 0.2, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 10%', scrub: true } })
  }, root)
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  return () => ctx.revert()
}
