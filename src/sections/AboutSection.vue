<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useDraggablePatches } from '@/composables/useDraggablePatches'
import PatchTitle from '@/components/PatchTitle.vue'
import SkillTags from '@/components/SkillTags.vue'
import { patchLetters } from '@/data/patchLetters'
import profilePic from '@/assets/images/autre/profile.png'
import pinVscode from '@/assets/images/pins/vscode.svg'
import pinFigma from '@/assets/images/pins/figma.svg'
import pinCamunda from '@/assets/images/pins/camunda.svg'
import pinCss from '@/assets/images/pins/css.svg'
import pinHtml from '@/assets/images/pins/html.svg'
import pinWordpress from '@/assets/images/pins/wordpress.svg'

defineProps({ textTitles: Boolean })

const softSkills = [
  'Curieuse',
  'Dynamique',
  'Autonome',
  'Rigoureuse',
  'Créative',
  'Adaptable',
]

const pins = [
  { src: pinVscode, label: 'VS Code' },
  { src: pinFigma, label: 'Figma' },
  { src: pinCamunda, label: 'Camunda' },
  { src: pinCss, label: 'CSS3' },
  { src: pinHtml, label: 'HTML5' },
  { src: pinWordpress, label: 'WordPress' },
].map((pin) => ({
  ...pin,
  rotation: Math.random() * 6 - 3,
}))

const rootEl = ref(null)
useScrollReveal(rootEl)

const pinsEl = ref(null)
useDraggablePatches(pinsEl, 'li', { keepInFlow: true })
</script>

<template>
  <section id="a-propos" ref="rootEl" class="about section-anchor" aria-labelledby="about-title" tabindex="-1">
    <PatchTitle
      id="about-title"
      class="about__title"
      text="À propos"
      :images="patchLetters.about"
      :text-only="textTitles"
    />

    <div class="about__content">
      <div class="about__text">
        <img
          class="about__photo"
          :src="profilePic"
          width="282"
          height="282"
          alt="Photo de Juliette Mouillac"
        />
        <p>
          Récemment diplômée d'un master en Information-Communication, spécialisé Web éditorial
          et stratégie UX, je suis activement en recherche d'emploi. Le design d’interface me
          donne la liberté d’explorer des idées visuelles, et la recherche utilisateur me permet
          de les confronter aux besoins des personnes qui utiliseront l’interface. C’est cette
          complémentarité qui me plaît dans le métier.
        </p>
        <p>
          Je collectionne les façons de donner vie à mes idées. Je peux passer des heures à
          modeler un motif en relief sur un ongle, à façonner un objet en argile ou à peindre
          sur du papier et des meubles. Changer de support m’apprend à composer avec de
          nouvelles contraintes, à explorer plusieurs pistes et à soigner les détails. En UI,
          cette curiosité me permet d’imaginer des interfaces vivantes, dont les choix visuels
          répondent aux besoins des utilisateurs.
        </p>
        <p>
          Lors de mon expérience au ministère des Armées, j’ai travaillé sur l’accessibilité
          des systèmes d’information RH. J’ai repéré des obstacles à la navigation, mené des
          ateliers avec les utilisateurs pour comprendre leurs difficultés et recueillir leurs
          besoins. J'ai également animé des ateliers de sensibilisation à l’accessibilité web auprès des
          équipes chargées de publier les contenus de ces outils. C’est dans ce travail de
          terrain que mon empathie trouve sa place professionnelle. Elle m’aide à écouter les
          personnes, à comprendre ce qui les freine au quotidien et à traduire leurs retours
          en pistes d’amélioration concrètes.
        </p>
        <ul ref="pinsEl" class="about__pins">
          <li
            v-for="pin in pins"
            :key="pin.label"
            :style="{ '--rotation': `${pin.rotation}deg` }"
          >
            <img :src="pin.src" :alt="pin.label" />
          </li>
        </ul>
      </div>
      <div class="about__skills">
        <SkillTags class="about__skills-list" :items="softSkills" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  max-width: 60rem;
  margin: 0 auto;
  padding: 6rem 2rem;
}

.about__title {
  margin: 0 auto 3rem;
}

.about__photo {
  display: block;
  float: inline-start;
  width: 14rem;
  max-width: 100%;
  height: auto;
  margin-inline-end: clamp(1.25rem, 3vw, 2rem);
  margin-block-end: 0.75rem;
  border-radius: 0.25rem;
  border: 4px dashed var(--color-tertiary);
  padding: 0.5rem;
  background: var(--color-surface);
  box-shadow: 0 8px 20px rgba(66, 88, 103, 0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.about__photo:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(66, 88, 103, 0.22);
}

.about__text {
  display: flow-root;
  overflow-wrap: anywhere;
}

.about__text p {
  margin-bottom: 1rem;
}

.about__pins {
  clear: both;
  position: relative;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  width: 100%;
  gap: 1.25rem;
  list-style: none;
  padding: 0;
  margin-top: 2rem;
}

.about__pins li {
  position: relative;
  min-inline-size: 0;
  max-inline-size: 100%;
  transform: rotate(var(--rotation));
}

.about__pins img {
  width: clamp(4rem, 6vw, 4.8rem);
  height: clamp(4rem, 6vw, 4.8rem);
  max-inline-size: 100%;
  object-fit: contain;
  filter: drop-shadow(3px 7px 12px rgba(66, 88, 103, 0.22));
  transition: filter 0.25s ease;
}

.about__pins img:hover {
  filter: drop-shadow(4px 12px 18px rgba(66, 88, 103, 0.35));
}

@media (max-width: 640px) {
  .about__text {
    text-align: center;
  }

  .about__photo {
    float: none;
    margin: 0 auto 1.5rem;
  }

  .about__pins {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    justify-items: center;
  }
}

.about__skills {
  margin-top: 3rem;
  margin-bottom: 1.5rem;
}

.about__skills-list {
  justify-content: space-between;
}
</style>
