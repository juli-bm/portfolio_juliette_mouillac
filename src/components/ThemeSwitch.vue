<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const storageKey = 'portfolio-theme'
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
let preference

try {
  const savedTheme = window.localStorage.getItem(storageKey)
  if (savedTheme === 'light' || savedTheme === 'dark') preference = savedTheme
} catch {
  // Le thème reste utilisable lorsque le stockage est bloqué.
}

const isDark = ref(false)

function applyTheme() {
  isDark.value = preference ? preference === 'dark' : systemTheme.matches
  document.documentElement.dataset.theme = isDark.value ? 'dark' : 'light'
}

function toggleTheme() {
  preference = isDark.value ? 'light' : 'dark'
  applyTheme()

  try {
    window.localStorage.setItem(storageKey, preference)
  } catch {
    // Le choix s’applique quand même à la page ouverte.
  }
}

applyTheme()
onMounted(() => systemTheme.addEventListener('change', applyTheme))
onUnmounted(() => systemTheme.removeEventListener('change', applyTheme))
</script>

<template>
  <button
    type="button"
    class="theme-switch"
    role="switch"
    aria-label="Mode sombre"
    :aria-checked="isDark"
    :title="isDark ? 'Passer en mode clair' : 'Passer en mode sombre'"
    @click="toggleTheme"
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <template v-if="isDark">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42" />
      </template>
      <path v-else d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
    </svg>
  </button>
</template>

<style scoped>
.theme-switch {
  display: grid;
  place-items: center;
  width: var(--display-switch-size, 3.6rem);
  height: var(--display-switch-size, 3.6rem);
  padding: 0;
  border: 1px solid var(--color-tertiary);
  border-radius: 50%;
  background: var(--color-surface);
  color: var(--color-text);
  box-shadow: 0 4px 12px #0003;
}

.theme-switch:hover {
  background: var(--color-tertiary);
  color: var(--color-surface);
}

html[data-theme='dark'] .theme-switch:not(:hover) {
  color: var(--color-secondary);
}

.theme-switch svg {
  width: 1.4rem;
  height: 1.4rem;
}
</style>
