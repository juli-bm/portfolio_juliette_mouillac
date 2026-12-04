<script setup>
import { ref } from 'vue'
import FloatingNav from '@/components/FloatingNav.vue'
import ResetLettersButton from '@/components/ResetLettersButton.vue'
import ThemeSwitch from '@/components/ThemeSwitch.vue'
import HeroSection from '@/sections/HeroSection.vue'
import ProjectsSection from '@/sections/ProjectsSection.vue'
import AboutSection from '@/sections/AboutSection.vue'
import ContactSection from '@/sections/ContactSection.vue'
import { scrollToSection } from '@/composables/useScrollTo'

const titlesPreferenceKey = 'portfolio-text-titles'
const textTitles = ref(false)

try {
  textTitles.value = window.localStorage.getItem(titlesPreferenceKey) === 'true'
} catch {
  // Les titres en patchs restent le rendu par défaut.
}

function toggleTextTitles() {
  textTitles.value = !textTitles.value
  try {
    window.localStorage.setItem(titlesPreferenceKey, String(textTitles.value))
  } catch {
    // Le choix reste actif sur la page ouverte.
  }
}

function goToContactForm(event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return

  if (scrollToSection('contact-form')) event.preventDefault()
}
</script>

<template>
  <header class="portfolio-header">
    <a class="skip-link pill-button" href="#contenu">Aller au contenu</a>
    <div class="portfolio-header__tools">
      <ResetLettersButton />
      <div class="portfolio-header__display">
        <button
          type="button"
          class="text-titles-switch"
          role="switch"
          aria-label="Titres en texte"
          :aria-checked="textTitles"
          :title="textTitles ? 'Afficher les titres en patchs' : 'Afficher les titres en texte'"
          @click="toggleTextTitles"
        >
          <span aria-hidden="true">Aa</span>
        </button>
        <ThemeSwitch />
      </div>
    </div>
    <FloatingNav />
  </header>
  <main id="contenu" tabindex="-1">
    <HeroSection :text-titles="textTitles" />
    <ProjectsSection />
    <AboutSection :text-titles="textTitles" />
    <div class="portfolio-invitation">
      <p>
        Avide collectionneuse, j'aime collecter de nouvelles expériences et je porte fièrement
        ce qu’elles m’ont appris, comme des patchs sur un sac à dos... Et si on y ajoutait le
        prochain ensemble ?
      </p>
      <a
        class="portfolio-invitation__arrow"
        href="#contact-form"
        aria-label="Aller au formulaire de contact"
        @click="goToContactForm"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 4v15m-6-6 6 6 6-6" />
        </svg>
      </a>
    </div>
    <ContactSection :text-titles="textTitles" />
  </main>
</template>

<style scoped>
.portfolio-header__tools {
  --display-switch-size: 3.6rem;
}

.portfolio-header__display {
  position: fixed;
  top: 1.25rem;
  right: calc(var(--side-nav-right) + (var(--side-nav-width) - var(--display-switch-size)) / 2);
  z-index: 101;
  display: flex;
  gap: 0.65rem;
}

.text-titles-switch {
  display: grid;
  place-items: center;
  width: var(--display-switch-size);
  height: var(--display-switch-size);
  padding: 0;
  border: 1px solid var(--color-tertiary);
  border-radius: 50%;
  background: var(--color-surface);
  color: var(--color-text);
  box-shadow: 0 4px 12px #0003;
  font: 700 1rem / 1 var(--font-body);
}

.text-titles-switch span {
  font-weight: inherit;
}

.text-titles-switch[aria-checked='true'] {
  background: var(--color-secondary);
  color: var(--color-on-pastel);
  box-shadow: inset 0 0 0 2px var(--color-on-pastel);
}

.text-titles-switch:hover {
  background: var(--color-tertiary);
  color: var(--color-surface);
}

.skip-link {
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 110;
  max-inline-size: calc(100% - 1.5rem);
}

.skip-link:not(:focus) {
  width: 1px;
  height: 1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (48rem < width <= 78rem) {
  #contenu {
    padding-inline-end: calc(var(--side-nav-right) + var(--side-nav-width));
  }
}

@media (max-width: 48rem) {
  .portfolio-header {
    padding: 1rem clamp(0.75rem, 3vw, 1.25rem) 0;
  }

  .portfolio-header__tools {
    --display-switch-size: clamp(44px, 14vw, 3.6rem);
    display: flex;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 0.75rem;
  }

  .portfolio-header__display {
    position: static;
    gap: clamp(0.35rem, 2vw, 0.65rem);
  }

  .portfolio-header__tools :deep(.reset-star) {
    position: static;
    width: var(--display-switch-size);
    height: var(--display-switch-size);
  }
}

.portfolio-invitation {
  max-inline-size: 45rem;
  margin-inline: auto;
  padding: 1.5rem clamp(1.25rem, 5vw, 3rem);
  text-align: center;
}

.portfolio-invitation p {
  margin-block-end: 1.25rem;
  font-family: var(--font-body);
  font-size: clamp(1rem, 2vw, 1.25rem);
  line-height: 1.65;
}

.portfolio-invitation__arrow {
  display: inline-grid;
  place-items: center;
  width: 3.25rem;
  height: 3.25rem;
  border: 1px solid var(--color-on-pastel);
  border-radius: 50%;
  background: var(--color-primary);
  color: var(--color-on-pastel);
  box-shadow: inset 0 0 0 3px #ffffff38, 0 4px 10px #241a2026;
}

.portfolio-invitation__arrow svg {
  width: 1.75rem;
  height: 1.75rem;
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .portfolio-invitation__arrow {
    transition: transform 0.2s ease;
  }

  .portfolio-invitation__arrow:hover {
    transform: translateY(3px);
  }
}
</style>
