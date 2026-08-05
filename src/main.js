import './assets/main.css'
import './plugins/gsap'
import { applyPinRotations } from './plugins/pins'

import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)
app.mount('#app')

// Run pin rotation after the app mounts so dynamically-rendered pins are handled
if (typeof applyPinRotations === 'function') {
  // small timeout may help if child components render asynchronously
  setTimeout(() => applyPinRotations(), 50);
}
