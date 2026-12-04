import { onMounted, onUnmounted } from 'vue'
import { gsap } from '@/plugins/gsap'

export function useScrollReveal(targetRef) {
  let motion

  onMounted(() => {
    const el = targetRef.value
    if (!el) return

    motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(el, {
        y: 16,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          toggleActions: 'play none none reverse',
        },
      })
    })
  })

  onUnmounted(() => motion?.revert())
}
