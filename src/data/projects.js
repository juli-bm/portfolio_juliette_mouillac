import patchScrappy from '@/assets/images/patchs/scrappy.png'
import patchMandalorian from '@/assets/images/patchs/mandalorian.png'
import patchLalalangues from '@/assets/images/patchs/lalalangues.png'
import patchEsport from '@/assets/images/patchs/esport.png'
import patchAdmissio from '@/assets/images/patchs/admissio.png'
import patchGeres from '@/assets/images/patchs/geres.png'
import patchBloomBrew from '@/assets/images/patchs/bloom-brew.png'

// Velcro : la face "accroche" révélée sous le patch quand on le fait glisser.
import velcroScrappy from '@/assets/images/patchs/scrappy-velcro.png'
import velcroMandalorian from '@/assets/images/patchs/mandalorian-velcro.png'
import velcroLalalangues from '@/assets/images/patchs/lalalangues-velcro.png'
import velcroEsport from '@/assets/images/patchs/esport-velcro.png'
import velcroAdmissio from '@/assets/images/patchs/admissio-velcro.png'
import velcroGeres from '@/assets/images/patchs/geres-velcro.png'
import velcroBloomBrew from '@/assets/images/patchs/bloom-brew-velcro.png'

import previewScrappy from '@/assets/images/previews/scrappy-poster.webp'
import videoScrappy from '@/assets/images/previews/scrappy-apercu.mp4'
import previewMandalorian from '@/assets/images/previews/mandalorian-modal.webp'
import previewLalalangues from '@/assets/images/previews/lalalangues-modal.webp'
import previewEsport from '@/assets/images/previews/esport-modal.webp'
import previewAdmissio from '@/assets/images/previews/admissio-modal.webp'
import previewBloomBrew from '@/assets/images/previews/bloom-brew-modal.webp'

// - description / context : résumé et rôle affichés dans la carte projet.
// - modalDescription : récit du projet, en plusieurs paragraphes.
// - stack : compétences et outils affichés sous forme de tags dans la modale.
export const projects = [
  {
    id: 'scrappy',
    title: 'Scrappy',
    patch: patchScrappy,
    velcro: velcroScrappy,
    description:
      "Réseau social de partage de balades, pensé sans la pression sociale des réseaux classiques : ni likes ni commentaires, des avatars plutôt que des photos, et la publication en privé possible.",
    context: "Développement complet à 3, j'occupais le rôle de développeuse principale.",
    modalDescription: [
      'Scrappy est parti d’une idée simple. Et si un réseau social servait surtout à garder une trace de ses balades et à partager ses découvertes à son rythme ? On y choisit un avatar et on peut décider de garder ses publications privées. Les likes et les commentaires ont été écartés pour faire de la balade le cœur de l’expérience.',
      'On a construit le projet à trois. En tant que développeuse principale, j’ai pris en charge une grande partie du développement en HTML, CSS et JavaScript pour donner vie à cette idée.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Développement web'],
    siteUrl: null,
    preview: { src: previewScrappy, video: videoScrappy, width: 1080, height: 524 },
  },
  {
    id: 'admissio',
    title: 'ADMISSIO',
    isInternalSystem: true,
    patch: patchAdmissio,
    velcro: velcroAdmissio,
    description:
      "Maquettes pour ADMISSIO, système d'information de l'État, dans le cadre d'un audit RGAA et d'actions d'amélioration du SI.",
    context: null,
    modalDescription: [
      'ADMISSIO est un système d’information de l’État. J’ai travaillé sur l’accessibilité dans le cadre d’un audit RGAA, le référentiel utilisé pour évaluer l’accessibilité numérique en France.',
      'J’ai ensuite travaillé sur des maquettes d’amélioration dans Figma. L’idée était de rendre les recommandations de l’audit concrètes, en montrant à quoi l’interface pourrait ressembler une fois les corrections intégrées. La maquette présentée ici est une version déjà rendue publique.',
    ],
    stack: ['Figma', 'Audit RGAA', 'ARA', 'Maquettage'],
    siteUrl: 'https://admissio.defense.gouv.fr/',
    preview: { src: previewAdmissio, width: 643, height: 916 },
  },
  {
    id: 'geres',
    title: 'GERES',
    isInternalSystem: true,
    patch: patchGeres,
    velcro: velcroGeres,
    description:
      "Maquettes pour la refonte du SI RH GERES : réimagination du parcours utilisateur, livrables destinés aux développeurs.",
    context: null,
    modalDescription: [
      'GERES est une plateforme du ministère des Armées et des Anciens combattants qui facilite la reconversion vers la fonction publique. Elle accompagne les militaires blessés, les victimes de guerre ou d’attentats ainsi que leurs proches dans leur accès à des emplois publics.',
      'Mon stage portait principalement sur l’outil métier, avec une contribution à la version publique. J’ai organisé et animé des ateliers avec l’ensemble des organismes qui utilisent GERES au quotidien. Leurs retours m’ont aidée à comprendre où le parcours coinçait et ce dont ils avaient besoin pour travailler plus facilement.',
      'À partir de ces échanges, j’ai travaillé sur la refonte du parcours de bout en bout. J’ai réalisé des maquettes dans Figma pour donner forme aux nouvelles étapes et préparer les livrables destinés à l’équipe de développement.',
    ],
    stack: ['Figma', 'Ateliers utilisateurs', 'Refonte de parcours', 'Maquettage', 'Livrables pour les développeurs'],
    siteUrl: 'https://geres.defense.gouv.fr/',
    preview: null,
  },
  {
    id: 'lalalangues',
    title: 'La La Langues',
    patch: patchLalalangues,
    velcro: velcroLalalangues,
    description:
      "Site vitrine pour un organisme de formation en langues à Bordeaux. Charte, maquettage et développement WordPress en équipe de 4.",
    context: "J'occupais le rôle de cheffe de projet et développeuse.",
    modalDescription: [
      'La La Langues est un organisme de formation en langues à Bordeaux. À quatre, nous avons conçu un site vitrine pour présenter son activité et ses formations. Le projet couvrait la charte graphique, les maquettes et le développement du site sur WordPress.',
      'J’avais une double casquette de cheffe de projet et de développeuse. J’ai coordonné le travail de l’équipe tout en participant à l’intégration. Ça m’a permis de suivre le projet de la maquette jusqu’au site.',
    ],
    stack: ['WordPress', 'Figma', 'Gestion de projet', 'Charte graphique', 'Maquettage'],
    siteUrl: 'https://lalalangues.com/',
    preview: { src: previewLalalangues, width: 1240, height: 3521 },
  },
  {
    id: 'esport',
    title: 'Esport olympique',
    patch: patchEsport,
    velcro: velcroEsport,
    description: 'Projet de Master à 5 : storytelling autour du thème du sport.',
    context: "J'occupais le rôle de développeuse web.",
    modalDescription: [
      "Et si l'esport devenait un sport olympique ? Nous avons imaginé un récit autour de cette idée, en créant un site web qui raconte l’histoire de l’esport et de son intégration aux Jeux Olympiques.",
      'Dans l’équipe composée de cinq personnes, j’étais développeuse web. Mon rôle consistait à donner forme au récit à l’écran, en travaillant sur la structure des pages et leur mise en scène avec HTML, CSS et JavaScript.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Storytelling'],
    siteUrl: 'https://juli-bm.github.io/site_esport/index.html',
    preview: { src: previewEsport, width: 1240, height: 3647 },
  },
  {
    id: 'mandalorian',
    title: 'The Mandalorian',
    patch: patchMandalorian,
    velcro: velcroMandalorian,
    description:
      "Mon tout premier site en HTML/CSS (licence LEA anglais-russe) : reproduire l'univers graphique d'une série TV. Fan de Star Wars, le choix a été vite fait.",
    context: null,
    modalDescription: [
      'The Mandalorian, c’est mon premier site en HTML et CSS. En licence LEA anglais-russe, j’ai eu l’occasion de recréer l’univers visuel d’une série sous la forme d’un site web. Fan de Star Wars, j’ai vite trouvé mon sujet.',
      'Le défi était de retrouver l’ambiance de la série à travers la mise en page, les couleurs et les images. Ce projet m’a permis de découvrir comment le code pouvait prolonger une intention graphique.',
    ],
    stack: ['HTML', 'CSS', 'Storytelling', 'Intégration web'],
    siteUrl: 'https://juli-bm.github.io/site_mando/Index.html',
    preview: { src: previewMandalorian, width: 1240, height: 2241 },
  },
  {
    id: 'bloom-brew',
    title: 'Bloom & Brew',
    patch: patchBloomBrew,
    velcro: velcroBloomBrew,
    description: "Identité visuelle d'une marque fictive de thé bio et éthique.",
    context: null,
    modalDescription: [
      'Bloom & Brew est une marque fictive de thé bio et éthique. L’exercice consistait à imaginer une identité visuelle qui évoque à la fois le végétal et le plaisir de préparer une tasse de thé.',
      'J’ai exploré les couleurs, la typographie et les compositions avec Figma et Canva. Ce qui m’a plu dans ce projet, c’est de partir d’une idée de marque et de lui donner une personnalité reconnaissable à travers ses visuels.',
    ],
    stack: ['Figma', 'Canva', 'Identité visuelle'],
    siteUrl: null,
    preview: { src: previewBloomBrew, width: 1240, height: 1754 },
  },
]
