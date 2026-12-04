<script setup>
import { ref, computed } from 'vue'
import { projects } from '@/data/projects'
import ProjectCard from '@/components/ProjectCard.vue'
import ProjectModal from '@/components/ProjectModal.vue'

const openId = ref(null)
const openProject = computed(() => projects.find((project) => project.id === openId.value) ?? null)
</script>

<template>
  <section id="projets" class="projects section-anchor" aria-labelledby="projects-title" tabindex="-1">
    <h2 id="projects-title" class="visually-hidden">Mes projets</h2>
    <div class="projects__list">
      <ProjectCard
        v-for="(project, index) in projects"
        :key="project.id"
        :project="project"
        :reverse="index % 2 === 1"
        @open="openId = $event"
      />
    </div>

    <ProjectModal :project="openProject" @close="openId = null" />
  </section>
</template>

<style scoped>
.projects {
  max-width: 60rem;
  margin: 0 auto;
  padding: 6rem 2rem;
}

.projects__list {
  display: flex;
  flex-direction: column;
}
</style>
