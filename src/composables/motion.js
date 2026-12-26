import gsap from 'gsap'

export { gsap }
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

// Page transitions and parallax. Positions are measured live on every scroll or resize, never cached:
// phone browsers change the page height when their toolbar hides, and stale positions left whole screens faded.
const enter = {
  flip: { rotationX: -55, y: 80, transformPerspective: 1100 },
  zoom: { scale: 0.6 },
  slide: { xPercent: 70, rotation: 7 },
}
const part = (from, to, x) => gsap.utils.clamp(0, 1, (x - from) / (to - from))
export function animateScreens(root) {
  if (reduced) return () => {}
  const screens = [...root.querySelectorAll('.screen')].map((el) => {
    const stage = el.querySelector('.stage')
    return { el, stage, floral: el.matches('.floral'), tween: stage && gsap.from(stage, { ...enter[el.dataset.enter ?? 'zoom'], ease: 'none', duration: 1, paused: true }) }
  })
  const photo = root.querySelector('.hero-photo')
  const text = root.querySelector('.hero-text')
  let last = ''
  function update() {
    const h = window.innerHeight
    const key = `${window.scrollY}|${h}|${root.offsetHeight}`
    if (key === last) return
    last = key
    const boxes = screens.map(({ el }) => el.getBoundingClientRect())
    screens.forEach(({ el, stage, floral, tween }, i) => {
      const { top, bottom } = boxes[i]
      if (stage) {
        // fully clear from 15% before the screen settles until 20% of it has been left behind
        const come = part(h, h * 0.15, top)
        const leave = i === screens.length - 1 ? 0 : part(h * 0.8, h * 0.1, bottom)
        tween.progress(come)
        if (come === 1) stage.style.transform = 'none'
        stage.style.opacity = come * (1 - leave * 0.85)
      }
      if (floral) el.style.setProperty('--drift', `${(part(h, -h, top) - 0.5) * 90}px`)
    })
    const gone = part(0, -h, boxes[0].top)
    gsap.set(photo, { yPercent: 20 * gone })
    if (gone) gsap.set(text, { y: -50 * gone, opacity: 1 - 0.8 * gone })
    else if (text.style.opacity && text.style.opacity < 1) gsap.set(text, { y: 0, opacity: 1 })
  }
  gsap.ticker.add(update)
  return () => { gsap.ticker.remove(update); screens.forEach(({ tween }) => tween?.kill()) }
}
