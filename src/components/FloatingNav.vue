<script setup>
import { ref } from 'vue'
import CvDownloadLink from '@/components/CvDownloadLink.vue'
import { useActiveSection } from '@/composables/useActiveSection'
import { scrollToSection } from '@/composables/useScrollTo'

const icons = {
  home: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 11.5 12 4l8 7.5M6 10v9a1 1 0 0 0 1 1h3v-5h4v5h3a1 1 0 0 0 1-1v-9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  projects: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H9a2 2 0 0 1 2 2v13H5.5A1.5 1.5 0 0 1 4 17.5v-12ZM13 6a2 2 0 0 1 2-2h3.5c.8 0 1.5.7 1.5 1.5v12c0 .8-.7 1.5-1.5 1.5H13V6Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  info: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 9h3M8 12.5h8M8 16h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="6" width="17" height="12" rx="1.5" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
}

const sections = [
  { id: 'accueil', label: 'Accueil', shortLabel: 'Accueil', color: 'var(--nav-home)', icon: 'home' },
  { id: 'projets', label: 'Mes projets', shortLabel: 'Projets', color: '#687e41', icon: 'projects' },
  { id: 'a-propos', label: 'À propos', shortLabel: 'À propos', color: '#59799b', icon: 'info' },
  { id: 'contact', label: 'Contact', shortLabel: 'Contact', color: '#886d93', icon: 'mail' },
]

const allItems = [...sections, { id: 'cv' }]

const activeId = useActiveSection(sections.map((section) => section.id))
const hoveredId = ref(null)
</script>

<template>
  <nav class="floating-nav" aria-label="Navigation principale">
    <!-- Filtre SVG Gooey optimisé sans tremblement -->
    <svg class="floating-nav__defs" aria-hidden="true">
      <defs>
        <filter id="nav-goo" x="-260%" y="-20%" width="400%" height="140%" color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4.5" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 15 -6"
            result="goo"
          />
        </filter>
      </defs>
    </svg>

    <div class="floating-nav__stack">
      <!-- Rail d'ombre indépendant (évite les bugs avec le filtre SVG) -->
      <div class="floating-nav__shadow-rail" />

      <!-- Ombres des capsules ouvertes, hors du filtre gooey (sinon il les détruit) -->
      <div class="floating-nav__shadow-layer">
        <div v-for="item in allItems" :key="'shadow-' + item.id" class="floating-nav__shadow-row">
          <div class="floating-nav__shadow-blob" :class="{ 'is-open': hoveredId === item.id }" />
        </div>
      </div>

      <!-- Couche liquide Gooey en arrière-plan -->
      <div class="floating-nav__goo-layer">
        <div class="floating-nav__goo-rail" />
        <div v-for="item in allItems" :key="'goo-' + item.id" class="floating-nav__goo-row">
          <div class="floating-nav__goo-blob" :class="{ 'is-open': hoveredId === item.id }" />
        </div>
      </div>

      <!-- Couche de contenu nette (Boutons + Icônes) -->
      <div class="floating-nav__content-layer">
        <button
          v-for="section in sections"
          :key="section.id"
          class="floating-nav__item"
          :class="{ 'is-active': activeId === section.id }"
          :aria-current="activeId === section.id ? 'location' : undefined"
          :aria-label="section.label"
          :style="{ '--item-color': section.color }"
          type="button"
          @click="scrollToSection(section.id)"
          @mouseenter="hoveredId = section.id"
          @mouseleave="hoveredId = null"
        >
          <span class="floating-nav__fill" :class="{ 'is-open': hoveredId === section.id }">
            <span class="floating-nav__label">{{ section.label }}</span>
          </span>
          <span class="floating-nav__icon-circle">
            <span class="floating-nav__icon" aria-hidden="true" v-html="icons[section.icon]" />
          </span>
          <span class="floating-nav__mobile-label" aria-hidden="true">{{ section.shortLabel }}</span>
        </button>

        <!-- Bouton Télécharger CV -->
        <CvDownloadLink
          compact
          :expanded="hoveredId === 'cv'"
          @mouseenter="hoveredId = 'cv'"
          @mouseleave="hoveredId = null"
        />
      </div>
    </div>
  </nav>
</template>

<style scoped>
.floating-nav {
  position: fixed;
  top: 50%;
  right: var(--side-nav-right);
  transform: translateY(-50%);
  z-index: 100;
}

.floating-nav__defs {
  position: absolute;
  width: 0;
  height: 0;
  pointer-events: none;
}

.floating-nav__stack {
  position: relative;
  width: var(--side-nav-width);
}

/* Rail d'ombre propre hors du filtre SVG (ombre de base, au repos) */
.floating-nav__shadow-rail {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06);
  pointer-events: none;
}

/* Ombres des capsules beiges : couche séparée, jamais touchée par le filtre gooey
   (feColorMatrix écraserait un box-shadow doux en un aplat dur ou invisible) */
.floating-nav__shadow-layer,
.floating-nav__goo-layer {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.75rem;
  pointer-events: none;
}

.floating-nav__shadow-row,
.floating-nav__goo-row {
  position: relative;
  height: 3.4rem;
}

.floating-nav__shadow-blob,
.floating-nav__goo-blob {
  position: absolute;
  top: 50%;
  right: 1.5rem;
  transform: translateY(-50%);
  width: 0;
  height: 4rem;
  border-radius: 999px 0 0 999px;
  transition: width 0.75s cubic-bezier(0.4, 0, 0.2, 1);
}

.floating-nav__shadow-blob {
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.14), 0 2px 6px rgba(0, 0, 0, 0.07);
}

.floating-nav__shadow-blob.is-open,
.floating-nav__goo-blob.is-open {
  width: 12.5rem;
}

/* Couche Gooey (Filtrée par le SVG sans conflit de drop-shadow) */
.floating-nav__goo-layer {
  filter: url(#nav-goo);
  transform: translateZ(0);
  will-change: transform;
}

.floating-nav__goo-rail {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: var(--color-surface);
}

.floating-nav__goo-blob {
  background: var(--color-surface);
}

/* Couche de contenu Nette */
.floating-nav__content-layer {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.75rem;
}

.floating-nav__item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  height: 3.4rem;
  border: none;
  background: none;
  padding: 0;
  text-decoration: none;
  font-family: var(--font-body, sans-serif);
}

/* Arrière-plan coloré déployable vers la gauche */
.floating-nav__fill {
  position: absolute;
  right: 1.5rem; /* Ancré au centre du cercle d'icône */
  display: flex;
  align-items: center;
  height: 3rem;
  width: 0;
  overflow: hidden;
  border-radius: 1.5rem 0 0 1.5rem;
  background: var(--item-color);
  transition: width 0.75s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1;
}

.floating-nav__fill.is-open,
.floating-nav__item:focus-visible .floating-nav__fill {
  width: 11.5rem;
}

.floating-nav__label {
  padding-left: 1.1rem;
  padding-right: 2rem;
  font-size: var(--nav-label-size);
  font-weight: var(--nav-label-weight);
  text-transform: uppercase;
  letter-spacing: var(--nav-label-tracking);
  color: var(--nav-foreground);
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.15s ease;
}

.floating-nav__fill.is-open .floating-nav__label,
.floating-nav__item:focus-visible .floating-nav__label {
  opacity: 1;
  transition: opacity 0.4s ease 0.25s;
}

/* Cercle d'icône (Ancré fixement à droite) */
.floating-nav__icon-circle {
  position: relative;
  z-index: 2;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border: 1px solid var(--nav-outline, transparent);
  border-radius: 999px;
  background: var(--item-color);
  color: var(--nav-foreground);
  transition: box-shadow 0.3s ease;
}

.floating-nav__item.is-active .floating-nav__icon-circle {
  box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--item-color);
}

.floating-nav__icon {
  flex-shrink: 0;
  width: 1.4rem;
  height: 1.4rem;
  display: flex;
}

.floating-nav__icon :deep(svg) {
  width: 100%;
  height: 100%;
}

.floating-nav__mobile-label {
  display: none;
}

@media (max-width: 48rem) {
  .floating-nav {
    position: static;
    transform: none;
  }

  .floating-nav__stack {
    width: auto;
  }

  .floating-nav__shadow-rail,
  .floating-nav__shadow-layer,
  .floating-nav__goo-layer,
  .floating-nav__fill {
    display: none;
  }

  .floating-nav__content-layer {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 3.1rem), 1fr));
    gap: 0.25rem;
    padding: 0.5rem;
    border-radius: 1.15rem;
    background: var(--color-surface);
  }

  .floating-nav__item {
    flex-direction: column;
    justify-content: flex-start;
    height: auto;
    min-width: 0;
    min-height: 2.75rem;
    gap: 0.3rem;
    color: var(--color-text);
  }

  .floating-nav__icon-circle {
    flex: none;
    width: clamp(2rem, 11vw, 3rem);
    height: clamp(2rem, 11vw, 3rem);
  }

  .floating-nav__mobile-label {
    display: block;
    max-width: 100%;
    font-weight: 700;
    font-size: 0.75rem;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
}
</style>
