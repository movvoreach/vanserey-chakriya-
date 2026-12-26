import { createApp } from 'vue'
import App from './App.vue'
import { vReveal } from './composables/motion.js'
import './style.css'

// ?links opens the family's page for making a personal link per guest
if (new URLSearchParams(location.search).has('links')) import('./components/LinkMaker.vue').then((m) => createApp(m.default).mount('#app'))
else createApp(App).directive('reveal', vReveal).mount('#app')
