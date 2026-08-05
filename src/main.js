import './assets/main.css'
import './plugins/gsap'
import { applyPinRotations } from './plugins/pins'
import Chamboule from './plugins/chamboule'

import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)
app.use(Chamboule)
app.mount('#app')

// Run pin rotation after the app mounts so dynamically-rendered pins are handled
if (typeof applyPinRotations === 'function') {
  // small timeout may help if child components render asynchronously
  setTimeout(() => applyPinRotations(), 50);
}

// Initialize chamboule for existing patch-title__letter elements (if any)
if (typeof window !== 'undefined' && window.initPatchTitleChamboule === undefined) {
  // import init function from plugin and run it after a short delay
  import('./plugins/chamboule').then(mod => {
    if (typeof mod.initPatchTitleChamboule === 'function') {
      // attach to window for manual re-run
      window.initPatchTitleChamboule = mod.initPatchTitleChamboule;
      // default options: base displacement 80px, decay 0.7
      setTimeout(() => mod.initPatchTitleChamboule('.patch-title__letter', { base: 80, decay: 0.7 }), 60);
    }
  }).catch(() => {});
}
