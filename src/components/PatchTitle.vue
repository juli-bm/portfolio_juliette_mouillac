<script setup>
import PatchLetters from '@/components/PatchLetters.vue'

defineProps({
  text: { type: String, required: true },
  images: { type: Array, required: true },
  as: { type: String, default: 'h2' },
  size: { type: String, default: 'clamp(2.6rem, 7vw, 5rem)' },
  stacked: Boolean,
  textOnly: Boolean,
})
</script>

<template>
  <component
    :is="as"
    class="patch-title"
    :class="{ 'patch-title--text': textOnly }"
    :style="{ '--title-size': size }"
  >
    <span :class="{ 'visually-hidden': !textOnly }">{{ text }}</span>
    <PatchLetters v-if="!textOnly" :words="images" :stacked="stacked" />
  </component>
</template>

<style scoped>
.patch-title {
  max-inline-size: 100%;
  text-align: center;
}

.patch-title--text {
  color: #5c3643;
  font-family: var(--font-body);
  font-size: clamp(1.7rem, 5vw, 3.8rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

h1.patch-title--text {
  font-size: clamp(2rem, 7vw, 5.5rem);
}

.patch-title--text > span {
  font-weight: inherit;
  overflow-wrap: anywhere;
}

.patch-title--text::after {
  content: '';
  display: block;
  width: 0.9em;
  height: max(2px, 0.06em);
  margin: 0.3em auto 0;
  border-radius: 999px;
  background: var(--color-cv-download);
}

html[data-theme='dark'] .patch-title--text::after {
  background: var(--color-primary);
}

html[data-theme='dark'] .patch-title--text {
  color: #ffe7d6;
}
</style>
