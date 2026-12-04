<script setup>
// Étoile à 8 branches générée en points SVG (8 pointes externes, 8 creux internes).
function buildStarPoints(cx, cy, outerR, innerR, spikes) {
  const points = []
  const step = Math.PI / spikes
  let angle = -Math.PI / 2

  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR
    points.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`)
    angle += step
  }

  return points.join(' ')
}

const starPoints = buildStarPoints(50, 50, 47, 25, 8)

function resetDraggables() {
  window.dispatchEvent(new Event('patch-title:reset'))
}
</script>

<template>
  <button
    type="button"
    class="reset-star"
    aria-label="Remettre les lettres en place"
    title="Remettre les lettres en place"
    @click="resetDraggables"
  >
    <svg class="reset-star__shape" viewBox="0 0 100 100" aria-hidden="true">
      <polygon :points="starPoints" />
    </svg>
    <svg class="reset-star__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 12a8 8 0 1 1 2.34 5.66M4 12V7m0 5h5"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </button>
</template>

<style scoped>
.reset-star {
  position: fixed;
  top: 1.25rem;
  left: 1.25rem;
  z-index: 100;
  width: 3.6rem;
  height: 3.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: none;
  padding: 0;
  color: var(--color-on-pastel);
  transform: rotate(-8deg);
  transition: transform 0.25s ease;
}

.reset-star:hover {
  transform: rotate(2deg) scale(1.08);
}

.reset-star:active {
  transform: rotate(-4deg) scale(0.96);
}

.reset-star__shape {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.18));
}

.reset-star__shape polygon {
  fill: var(--color-secondary);
  stroke: var(--color-text);
  stroke-width: 2.5;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}

.reset-star__icon {
  position: relative;
  width: 1.15rem;
  height: 1.15rem;
}
</style>
