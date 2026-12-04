<script setup>
import PatchTitle from '@/components/PatchTitle.vue'
import { scrollToSection } from '@/composables/useScrollTo'
import { patchLetters } from '@/data/patchLetters'

defineProps({ textTitles: Boolean })
</script>

<template>
  <section id="accueil" class="hero section-anchor" aria-labelledby="home-title" tabindex="-1">
    <PatchTitle
      id="home-title"
      as="h1"
      text="Juliette Mouillac"
      :images="patchLetters.home"
      :text-only="textTitles"
      size="clamp(3.4rem, 9vw, 6rem)"
      stacked
    />

    <button
      type="button"
      class="hero__scroll-down"
      @click="scrollToSection('projets')"
      aria-label="Défiler vers la section projets"
    >
      <span class="scroll-text">Découvrir</span>

      <svg
        class="chevron"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  color: var(--color-text);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3rem;
  text-align: center;
  padding: 2rem 2rem 7rem;
}

.hero__scroll-down {
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  background: transparent;
  border: none;
  color: var(--color-tertiary);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.55rem;
  padding: 0.6rem 0.8rem;
  border-radius: 20px;
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.hero__scroll-down:hover {
  transform: translateX(-50%) translateY(-3px);
}

.scroll-text {
  font-family: var(--font-title);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.chevron {
  animation: bounceChevron 2s infinite ease-in-out;
}

@media (prefers-reduced-motion: reduce) {
  .chevron {
    animation: none;
  }
}

@keyframes bounceChevron {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(5px);
  }
}
</style>
