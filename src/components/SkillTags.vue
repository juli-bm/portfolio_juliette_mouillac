<script setup>
defineProps({
  items: { type: Array, required: true },
})
</script>

<template>
  <ul class="skill-tags" role="list">
    <li
      v-for="(item, index) in items"
      :key="item"
      class="skill-tags__item"
      :style="{ '--rotation': `${(index % 5 - 2) * 1.5}deg` }"
    >
      {{ item }}
    </li>
  </ul>
</template>

<style scoped>
.skill-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.skill-tags__item {
  max-inline-size: 100%;
  padding: 0.45rem 0.85rem;
  border: 2px dashed var(--color-tertiary);
  border-radius: 999px;
  color: var(--color-text);
  font-family: var(--font-title);
  font-size: var(--font-size-small);
  font-weight: 500;
  overflow-wrap: anywhere;
  transform: rotate(var(--rotation));
  box-shadow: 2px 3px 6px #4258671a;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.skill-tags__item:nth-child(4n + 1) {
  background: #e8d9a9;
  border-color: #d4b96f;
}

.skill-tags__item:nth-child(4n + 2) {
  background: #dce8d2;
  border-color: #9baf79;
}

.skill-tags__item:nth-child(4n + 3) {
  background: #d8e5ec;
  border-color: #8bafc1;
}

.skill-tags__item:nth-child(4n) {
  background: #f1d9d5;
  border-color: #d99a91;
}

html[data-theme='dark'] .skill-tags__item {
  color: var(--color-on-pastel);
}

html[data-theme='dark'] .skill-tags__item:nth-child(4n + 1) {
  background: #f0cd91;
  border-color: #916638;
}

html[data-theme='dark'] .skill-tags__item:nth-child(4n + 2) {
  background: #c2d5a9;
  border-color: #586e4a;
}

html[data-theme='dark'] .skill-tags__item:nth-child(4n + 3) {
  background: #d9c7ee;
  border-color: #746087;
}

html[data-theme='dark'] .skill-tags__item:nth-child(4n) {
  background: #f1b3c0;
  border-color: #915669;
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .skill-tags__item:hover {
    transform: translateY(-4px) scale(1.05);
    box-shadow: 3px 6px 12px #42586729;
    z-index: 1;
  }
}
</style>
