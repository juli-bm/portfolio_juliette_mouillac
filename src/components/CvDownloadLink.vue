<script setup>
defineProps({
  compact: Boolean,
  expanded: Boolean,
})

const cvUrl = `${import.meta.env.BASE_URL}cv-juliette-mouillac.pdf?v=20261204`
</script>

<template>
  <a
    class="cv-download"
    :class="{ 'cv-download--compact': compact, 'is-expanded': expanded }"
    :href="cvUrl"
    aria-label="Télécharger mon CV (PDF)"
    download
  >
    <span class="cv-download__fill">
      <span class="cv-download__label">Télécharger mon CV</span>
    </span>
    <span class="cv-download__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 4v11m0 0 4-4m-4 4-4-4M5 18h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </span>
    <span v-if="compact" class="cv-download__mobile-label" aria-hidden="true">CV</span>
  </a>
</template>

<style scoped>
.cv-download {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  max-inline-size: 100%;
  min-block-size: 3rem;
  border-radius: 999px;
  color: var(--nav-foreground);
  font-family: var(--font-body, sans-serif);
  text-decoration: none;
}

.cv-download__fill {
  min-inline-size: 0;
  align-self: stretch;
  display: flex;
  align-items: center;
  margin-inline-end: -1.5rem;
  padding: 0.4rem 1.65rem 0.4rem 1.1rem;
  border-radius: 1.5rem 0 0 1.5rem;
  background: var(--color-cv-download);
}

.cv-download__label {
  min-inline-size: 0;
  font-size: var(--nav-label-size);
  font-weight: var(--nav-label-weight);
  letter-spacing: var(--nav-label-tracking);
  line-height: 1.3;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}

.cv-download__icon {
  position: relative;
  display: grid;
  place-items: center;
  flex: 0 0 3rem;
  width: 3rem;
  height: 3rem;
  border: 1px solid transparent;
  border-radius: 50%;
  background: var(--color-cv-download);
  color: var(--nav-foreground);
}

.cv-download__icon svg {
  width: 1.4rem;
  height: 1.4rem;
}

.cv-download--compact {
  display: flex;
  height: 3.4rem;
}

.cv-download--compact .cv-download__fill {
  position: absolute;
  top: 50%;
  right: 1.5rem;
  transform: translateY(-50%);
  width: 0;
  height: 3rem;
  margin: 0;
  padding: 0;
  overflow: hidden;
  white-space: nowrap;
  transition: width 0.75s cubic-bezier(0.4, 0, 0.2, 1);
}

.cv-download--compact .cv-download__label {
  padding-inline: 1.1rem 2rem;
  opacity: 0;
  transition: opacity 0.15s ease;
}

.cv-download--compact:is(.is-expanded, :focus-visible) .cv-download__fill {
  width: 11.5rem;
}

.cv-download--compact:is(.is-expanded, :focus-visible) .cv-download__label {
  opacity: 1;
  transition: opacity 0.4s ease 0.25s;
}

.cv-download:focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 3px;
}

.cv-download__mobile-label {
  display: none;
}

@media (max-width: 48rem) {
  .cv-download--compact {
    flex-direction: column;
    justify-content: flex-start;
    height: auto;
    min-width: 0;
    min-height: 2.75rem;
    gap: 0.3rem;
    color: var(--color-text);
  }

  .cv-download--compact .cv-download__fill {
    display: none;
  }

  .cv-download--compact .cv-download__icon {
    flex: none;
    width: clamp(2rem, 11vw, 3rem);
    height: clamp(2rem, 11vw, 3rem);
  }

  .cv-download__mobile-label {
    display: block;
    font-size: 0.75rem;
    font-weight: 700;
    line-height: 1.25;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cv-download--compact .cv-download__fill,
  .cv-download--compact .cv-download__label {
    transition: none;
  }
}
</style>
