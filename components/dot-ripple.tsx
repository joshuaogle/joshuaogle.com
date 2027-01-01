'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

const DURATION = 7200   // ms for the ripples to cross the screen
const DELAY = 2200      // ms before the first, so the pencil can finish the notebooks
const REST = 9900       // ms between ripples on the home page
const SPLIT = 2         // the ripple also lights the points halfway between the paper's dots
const FRONT = 70        // px: how gently the first ring arrives...
const TAIL = 330        // ...and how far the rings behind it trail before they die away
const GAP = 135         // px from one ring to the next
const STRENGTH = 0.45   // the opacity of a dot at its strongest

// Ripples of darker dots, like a drop in water, that spread from Joshua's portrait across
// the dotted paper. They play once on arrival, and again now and then on the home page while
// its top is in view. The canvas scrolls with the page, so its dots stay on the ones
// .app::after paints (styles/_layout.css): both use --dot-spacing, from the center of a wide
// page or the left edge of a narrow one.
const DotRipple = () => {
  const ref = useRef<HTMLCanvasElement>(null)
  const isHome = usePathname() === '/'

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const stillness = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let timer = 0

    const ripple = () => {
      if (isHome) timer = window.setTimeout(ripple, DURATION + REST)
      if (stillness.matches || document.hidden || window.scrollY > window.innerHeight / 2) return

      const width = canvas.clientWidth, height = canvas.clientHeight
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * scale
      canvas.height = height * scale
      ctx.scale(scale, scale)

      const row = parseFloat(getComputedStyle(canvas).columnGap)
      const wide = window.matchMedia('(min-width: 864px)').matches
      const stepX = (wide ? row : width / Math.round(width / row)) / SPLIT
      const stepY = row / SPLIT
      const firstX = wide ? (width / 2) % stepX : 0

      const top = canvas.getBoundingClientRect()
      const portrait = document.querySelector('[data-ripple-origin]')?.getBoundingClientRect()
      const originX = portrait ? portrait.left + portrait.width / 2 - top.left : 0
      const originY = portrait ? portrait.top + portrait.height / 2 - top.top : 0
      const reach = Math.hypot(Math.max(originX, width - originX), height - originY) + TAIL * 1.5
      const seed = Math.random() * 100
      const start = performance.now()

      const draw = (now: number) => {
        const t = (now - start) / DURATION
        ctx.clearRect(0, 0, width, height)
        if (t >= 1) return
        ctx.fillStyle = getComputedStyle(canvas).color
        const radius = reach * (1 - (1 - t) ** 1.6)
        const fade = Math.min(1, t * 8) * (1 - t) ** 0.5

        for (let y = 0; y <= height; y += stepY) {
          for (let x = firstX; x <= width; x += stepX) {
            // Slow overlapping waves bend the ring, and others make it stronger in places
            const bend = 60 * Math.sin(x * 0.006 + y * 0.004 + seed + t * 2)
              + 32 * Math.sin(y * 0.013 - x * 0.006 + seed * 2 + t * 4)
              + 14 * Math.sin(x * 0.021 + y * 0.017 + seed * 3 - t * 5)
            const behind = radius - Math.hypot(x - originX, y - originY) - bend
            const envelope = Math.exp(-((behind / (behind < 0 ? FRONT : TAIL)) ** 2))
            if (envelope < 0.03) continue
            const strength = envelope * (0.5 + 0.5 * Math.cos((behind / GAP) * Math.PI * 2)) ** 1.5
            if (strength < 0.03) continue
            const patch = 0.72 + 0.28 * Math.sin(x * 0.009 - y * 0.011 + seed * 3 + t * 2)
            const glow = strength * patch * fade
            ctx.globalAlpha = glow * STRENGTH
            ctx.beginPath()
            ctx.arc(x, y, 0.8 + glow * 0.6, 0, Math.PI * 2)
            ctx.fill()
          }
        }
        frame = requestAnimationFrame(draw)
      }
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }

    timer = window.setTimeout(ripple, isHome ? DELAY : 900)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
  }, [isHome])

  return <canvas ref={ref} className="dot-ripple" aria-hidden="true" />
}

export default DotRipple
