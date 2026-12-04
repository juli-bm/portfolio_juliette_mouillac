<script setup>
import { ref } from 'vue'
import { useDraggablePatches } from '@/composables/useDraggablePatches'

defineProps({
  words: { type: Array, required: true },
  stacked: Boolean,
})

const rootEl = ref(null)
useDraggablePatches(rootEl, '.patch-title__letter', { keepInFlow: true })
</script>

<template>
  <span
    ref="rootEl"
    class="patch-letters"
    :class="{ 'patch-letters--stacked': stacked }"
    aria-hidden="true"
  >
    <span v-for="(word, index) in words" :key="index" class="patch-letters__word">
      <img
        v-for="(src, position) in word"
        :key="position"
        class="patch-title__letter"
        :src="src"
        draggable="false"
        alt=""
      />
    </span>
  </span>
</template>

<style scoped>
.patch-letters,
.patch-letters__word {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-end;
  gap: 0.6rem;
  max-inline-size: 100%;
}

.patch-letters {
  position: relative;
  isolation: isolate;
}

.patch-letters--stacked {
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.patch-title__letter {
  height: var(--title-size);
  max-inline-size: 100%;
  object-fit: contain;
  user-select: none;
  touch-action: none;
  filter: drop-shadow(2px 5px 9px #2d190f26);
  transition: filter 0.35s ease;
}

.patch-title__letter:hover,
.patch-title__letter.is-pointer-held {
  filter: drop-shadow(4px 12px 18px #2d190f40);
}
</style>
