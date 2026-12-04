<script setup>
import { ref, watch } from 'vue'
import SkillTags from '@/components/SkillTags.vue'

defineProps({
  project: { type: Object, default: null },
})

const emit = defineEmits(['close'])
const dialogEl = ref(null)

watch(dialogEl, (dialog) => dialog?.showModal(), { flush: 'post' })

function closeModal() {
  dialogEl.value?.close()
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <dialog
      v-if="project"
      ref="dialogEl"
      class="modal-overlay"
      aria-labelledby="project-modal-title"
      @click.self="closeModal"
      @cancel.prevent="closeModal"
    >
      <div class="modal-panel" tabindex="0">
        <button type="button" class="modal-panel__close" aria-label="Fermer" autofocus @click="closeModal">
          ×
        </button>

        <h3 id="project-modal-title">{{ project.title }}</h3>
        <video
          v-if="project.preview?.video"
          class="modal-panel__preview"
          :src="project.preview.video"
          :poster="project.preview.src"
          :width="project.preview.width"
          :height="project.preview.height"
          :aria-label="`Démonstration de ${project.title}`"
          controls
          muted
          playsinline
          preload="none"
        />
        <img
          v-else-if="project.preview"
          class="modal-panel__preview"
          :src="project.preview.src"
          :width="project.preview.width"
          :height="project.preview.height"
          :alt="`Aperçu du projet ${project.title}`"
          fetchpriority="high"
        />

        <p v-for="paragraph in project.modalDescription" :key="paragraph">{{ paragraph }}</p>

        <div v-if="project.stack?.length" class="modal-panel__skills">
          <h4 id="project-modal-skills">Compétences et outils</h4>
          <SkillTags :items="project.stack" aria-labelledby="project-modal-skills" />
        </div>

        <p v-if="project.isInternalSystem && !project.preview" class="modal-panel__notice">
          <strong>Maquettes confidentielles</strong>
          Les maquettes réalisées étant destinées à un système d’information interne, elles ne peuvent être présentées publiquement. Je reste toutefois disponible pour échanger sur ma démarche de conception
        </p>

        <a
          v-if="project.siteUrl"
          class="pill-button pill-button--principal modal-panel__site-link"
          :href="project.siteUrl"
          :aria-label="`Visiter le site — ${project.title} (nouvel onglet)`"
          target="_blank"
          rel="noopener"
        >
          <span>Visiter le site</span>
        </a>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 1.5rem;
  border: 0;
  background: transparent;
  color: inherit;
}

.modal-overlay[open] {
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-overlay::backdrop {
  background: rgba(0, 0, 0, 0.5);
}

.modal-panel {
  position: relative;
  width: min(700px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  background: var(--color-surface);
  border-radius: 1rem;
  padding: clamp(1.25rem, 6vw, 2.5rem);
  overflow-wrap: anywhere;
}

.modal-panel__close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 1;
  width: 2rem;
  height: 2rem;
  border: 1px solid var(--color-tertiary);
  border-radius: 50%;
  background: var(--color-background);
  color: var(--color-text);
  font-size: 1.25rem;
  line-height: 1;
}

.modal-panel__preview {
  display: block;
  width: 100%;
  height: auto;
  background: var(--color-background);
  border-radius: 0.5rem;
  margin-bottom: 1.5rem;
}

.modal-panel h3 {
  font-family: var(--font-title);
  font-size: 1.5rem;
  margin-bottom: 1rem;
  padding-inline-end: 2rem;
}

.modal-panel p {
  margin-bottom: 1rem;
}

.modal-panel__skills {
  margin-block: 1.25rem 1.5rem;
}

.modal-panel__skills h4 {
  margin-bottom: 0.6rem;
  font-weight: 700;
}

.modal-panel__notice {
  padding: 0.85rem 1rem;
  border-inline-start: 3px solid #9a6a20;
  border-radius: 0.25rem;
  background: var(--color-secondary);
  color: #3d2c19;
}

.modal-panel__notice strong {
  display: block;
  margin-bottom: 0.2rem;
  font-weight: 700;
}

html[data-theme='dark'] .modal-panel__notice {
  border-inline-start-color: #f6c68b;
  background: #6a453f;
  color: #fff0d6;
}

.modal-panel__site-link {
  margin-top: 0.5rem;
}
</style>
