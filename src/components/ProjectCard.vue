<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useDraggablePatches } from '@/composables/useDraggablePatches'

const props = defineProps({
  project: { type: Object, required: true },
  reverse: { type: Boolean, default: false },
})

defineEmits(['open'])

const rootEl = ref(null)
useScrollReveal(rootEl)

const mediaEl = ref(null)
useDraggablePatches(mediaEl, '.project-card__patch', {
  snapDistance: 90,
  // La silhouette haute de La La Langues doit se redimensionner avec son scratch.
  keepInFlow: props.project.id === 'lalalangues',
})
</script>

<template>
  <article ref="rootEl" class="project-card" :class="{ 'project-card--reverse': reverse }">
    <div ref="mediaEl" class="project-card__media">
      <div
        v-if="project.id === 'scrappy' && project.velcro"
        class="project-card__velcro-scrappy"
        :style="{ backgroundImage: `url(${project.velcro})`, maskImage: `url(${project.patch})` }"
        aria-hidden="true"
      ></div>
      <img v-else-if="project.velcro" class="project-card__velcro" :src="project.velcro" alt="" aria-hidden="true" />
      <img class="project-card__patch" :src="project.patch" :alt="`Patch du projet ${project.title}`" />
    </div>

    <div class="project-card__body">
      <h3>{{ project.title }}</h3>
      <p class="project-card__description">{{ project.description }}</p>
      <p v-if="project.context" class="project-card__context">{{ project.context }}</p>

      <div class="project-card__footer">
        <button type="button" class="pill-button pill-button--secondaire" @click="$emit('open', project.id)">
          <span>Voir plus de détails</span>
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  display: flex;
  align-items: center;
  gap: clamp(1.5rem, 5vw, 4rem);
  padding: 3rem 0;
}

.project-card--reverse {
  flex-direction: row-reverse;
}

.project-card__media {
  position: relative;
  display: grid;
  flex: 0 1 40%;
  min-inline-size: 0;
  width: 40%;
  perspective: 1000px;
}

.project-card__velcro {
  grid-area: 1 / 1;
  align-self: stretch;
  justify-self: stretch;
  width: 100%;
  height: 100%;
  object-fit: contain;
  pointer-events: none;
  z-index: 0;
}

/* La silhouette du patch borde la texture jusqu'à sa pointe inférieure. */
.project-card__velcro-scrappy {
  position: absolute;
  inset: 0;
  background-repeat: no-repeat;
  background-size: 100% 100.8%;
  mask-mode: alpha;
  mask-repeat: no-repeat;
  mask-size: 100% 100%;
  pointer-events: none;
  z-index: 0;
}

.project-card__patch {
  grid-area: 1 / 1;
  z-index: 1;
  width: 100%;
  height: auto;
  display: block;
  filter: drop-shadow(4px 10px 18px rgba(66, 88, 103, 0.22)) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.12));
  transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), filter 0.4s ease;
  will-change: transform, filter;
}

.project-card__patch:hover:not(.is-draggable-active) {
  transform: translateY(-6px) scale(1.025);
  filter: drop-shadow(6px 16px 26px rgba(66, 88, 103, 0.32)) drop-shadow(0 4px 8px rgba(0, 0, 0, 0.18));
}
.project-card__body {
  flex: 1 1 60%;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.project-card__body h3 {
  font-family: var(--font-title);
  font-size: var(--font-size-card-title);
  margin-bottom: 1.25rem;
}

.project-card__description {
  margin-bottom: 1rem;
}

.project-card__context {
  margin-bottom: 1.75rem;
}

.project-card__footer {
  display: flex;
  margin-top: 1.5rem;
}

@media (max-width: 640px) {
  .project-card,
  .project-card--reverse {
    flex-direction: column;
    text-align: center;
  }

  .project-card__media,
  .project-card__body {
    flex: none;
    width: 100%;
  }

  .project-card__media {
    max-width: 260px;
  }

  .project-card__footer {
    justify-content: center;
  }
}
</style>
