import { onMounted, onUnmounted } from 'vue'

const previewImages = new Map()

export function useProjectPreview(cardRef, getPreview) {
  let observer

  function preload(priority = 'high') {
    const src = getPreview()?.src
    if (!src) return

    const existing = previewImages.get(src)
    if (existing) {
      if (priority === 'high') existing.fetchPriority = 'high'
      return
    }

    const image = new Image()
    image.fetchPriority = priority
    image.addEventListener('error', () => previewImages.delete(src), { once: true })
    previewImages.set(src, image)
    image.src = src
  }

  onMounted(() => {
    if (!cardRef.value || !getPreview() || navigator.connection?.saveData) return
    if (!('IntersectionObserver' in window)) return

    observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      preload('low')
    }, { rootMargin: '280px 0px' })

    observer.observe(cardRef.value)
  })

  onUnmounted(() => observer?.disconnect())

  return preload
}
