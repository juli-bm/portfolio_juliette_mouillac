import { ref, onMounted, onUnmounted } from 'vue'

export function useActiveSection(sectionIds) {
  const activeId = ref(sectionIds[0])
  let elements = []
  let frameId = null

  function updateActiveSection() {
    frameId = null
    if (!elements.length) return

    const page = document.scrollingElement
    const maxScroll = page.scrollHeight - page.clientHeight

    // La dernière section peut être trop courte pour atteindre le milieu de l’écran.
    if (maxScroll > 0 && maxScroll - page.scrollTop <= 2) {
      activeId.value = elements.at(-1).id
      return
    }

    const readingLine = page.clientHeight / 2
    let current = elements[0]
    for (const section of elements) {
      if (section.getBoundingClientRect().top > readingLine) break
      current = section
    }
    activeId.value = current.id
  }

  function scheduleUpdate() {
    if (frameId === null) frameId = requestAnimationFrame(updateActiveSection)
  }

  onMounted(() => {
    elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    scheduleUpdate()
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', scheduleUpdate)
    window.removeEventListener('resize', scheduleUpdate)
    if (frameId !== null) cancelAnimationFrame(frameId)
  })

  return activeId
}
