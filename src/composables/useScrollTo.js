export function scrollToSection(id) {
  const section = document.getElementById(id)
  if (!section) return false

  section.focus({ preventScroll: true })
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  section.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' })
  return true
}
