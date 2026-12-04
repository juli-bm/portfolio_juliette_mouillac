
import { onMounted, onBeforeUnmount } from 'vue'
import { gsap, Draggable } from '@/plugins/gsap'

export function useDraggablePatches(containerRef, selector, { snapDistance = 0, keepInFlow = false } = {}) {
  let initialized = false
  let elements = []
  const draggables = []
  const originalRotations = new Map()
  const motionDuration = (duration) =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : duration

  function reset() {
    if (!initialized) return

    elements.forEach((el, index) => {
      const draggable = draggables[index]
      const rotation = originalRotations.get(el) ?? 0

      gsap.to(el, {
        x: 0,
        y: 0,
        rotation,
        scale: 1,
        duration: motionDuration(0.5),
        ease: 'back.out(1.7)',
        onUpdate() {
          draggable?.update()
        },
      })

      el.style.zIndex = ''
    })
  }

  function initialize(event, pressedElement) {
    if (initialized) return
    initialized = true

    const container = containerRef.value
    if (!container) return

    elements = Array.from(container.querySelectorAll(selector))

    elements.forEach((el) => {
      el.classList.add('is-draggable-active')
      el.style.transition = 'none'

      originalRotations.set(
        el,
        parseFloat(getComputedStyle(el).getPropertyValue('--rotation')) || 0
      )
    })

    void container.offsetHeight

    let positions
    // Les éléments en flux gardent leur place même quand GSAP les déplace.
    if (!keepInFlow) {
      const parent = container.getBoundingClientRect()
      positions = elements.map((el) => {
        const rect = el.getBoundingClientRect()
        return {
          position: 'absolute',
          left: rect.left - parent.left,
          top: rect.top - parent.top,
          margin: 0,
        }
      })

      container.style.height = `${container.offsetHeight}px`
      container.style.width = `${container.offsetWidth}px`
    }

    elements.forEach((el, index) => {
      const rotation = originalRotations.get(el) ?? 0

      gsap.set(el, {
        ...positions?.[index],
        x: 0,
        y: 0,
        scale: 1,
        rotation,
      })

      el.style.transition = ''

      const [draggable] = Draggable.create(el, {
        type: 'x,y',
        cursor: false,

        onPress() {
          this.target.classList.add('is-pointer-held')
          this.target.style.zIndex = 100

          gsap.to(this.target, {
            scale: 1.15,
            duration: motionDuration(0.2),
          })
        },

        onRelease() {
          this.target.classList.remove('is-pointer-held')
          this.target.style.zIndex = 1

          gsap.to(this.target, {
            scale: 1,
            duration: motionDuration(0.3),
          })

          if (snapDistance > 0) {
            const distance = Math.hypot(this.x, this.y)

            if (distance > 0 && distance < snapDistance) {
              gsap.to(this.target, {
                x: 0,
                y: 0,
                rotation,
                duration: motionDuration(0.45),
                ease: 'back.out(1.7)',
                onUpdate: () => this.update(),
              })
            }
          }
        },
      })

      draggables.push(draggable)
    })

    // Reprend le glissement dès le premier appui.
    if (event) draggables.find((draggable) => draggable.target === pressedElement)?.startDrag(event)
  }

  function handlePointerDown(event) {
    if (initialized) return
    initialize(event, event.currentTarget)
  }

  onMounted(() => {
    const container = containerRef.value
    if (!container) return
    const items = container.querySelectorAll(selector)
    items.forEach((el) => el.setAttribute('data-draggable', ''))

    if (keepInFlow) {
      initialize()
    } else {
      items.forEach((el) => {
        el.addEventListener('pointerdown', handlePointerDown)
      })
    }

    window.addEventListener('patch-title:reset', reset)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('patch-title:reset', reset)

    const container = containerRef.value

    if (container) {
      container.querySelectorAll(selector).forEach((el) => {
        el.removeEventListener('pointerdown', handlePointerDown)
      })
    }

    draggables.forEach((draggable) => draggable.kill())
    gsap.killTweensOf(elements)
  })
}
