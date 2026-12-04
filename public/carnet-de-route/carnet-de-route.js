/**
 * Carnet de route — animation du tracé pointillé au scroll (GSAP + ScrollTrigger).
 * Purement décoratif : n'affecte ni le contenu ni sa disponibilité au clavier
 * ou aux lecteurs d'écran. Respecte prefers-reduced-motion.
 */
(function () {
  var prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  var pathEl = document.querySelector('.carnet-route__tracé-path')

  // Sans GSAP (CDN indisponible) ou en mouvement réduit : tout reste visible
  // tel quel, sans animation. Le contenu et l'ordre de lecture ne dépendent
  // jamais du JS.
  if (typeof gsap === 'undefined' || prefersReducedMotion || !pathEl) {
    return
  }

  gsap.registerPlugin(ScrollTrigger)

  // Seul élément animé : le tracé pointillé, purement décoratif
  // (aria-hidden côté HTML). Aucun contenu réel ne dépend de cette
  // animation pour être visible ou lu — volontaire : un item de CV masqué
  // par défaut en attendant un scroll/resize serait une régression RGAA.
  var longueur = pathEl.getTotalLength()

  gsap.set(pathEl, {
    strokeDasharray: longueur,
    strokeDashoffset: longueur,
  })

  gsap.to(pathEl, {
    strokeDashoffset: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.carnet-route',
      start: 'top 80%',
      end: 'bottom bottom',
      scrub: 0.5,
    },
  })
})()
