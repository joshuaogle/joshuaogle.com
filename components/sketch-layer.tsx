'use client'

import { useEffect, useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import { createTimeline, guide, note, svgEl, type Ink, type NoteSpec } from '../lib/pencil/draw'
import type { Point } from '../lib/pencil/geometry'
import styles from '../styles/components/_sketch-layer.module.css'

export type Box = { x: number, y: number, w: number, h: number, el: HTMLElement }

export type Measure = {
  width: number
  height: number
  // Elements marked data-sketch-id="name", in layer coordinates
  rect: (name: string) => Box | null
  rects: (name: string) => Box[]
}

export type Guide = { from: Point, to: Point, color?: string }
// A box shaded in with colored pencil hatching, standing in for content before it's revealed
// radii: the four corners, clockwise from top left, as CSS lengths
export type Hatch = { box: { x: number, y: number, w: number, h: number }, color: string, radii?: [string, string, string, string] }
export type SketchPlan = { guides?: Guide[], hatches?: Hatch[], notes?: NoteSpec[] }

type Props = {
  // Describes what to draw, from measurements of the rendered content.
  // Pass a stable function (defined at module level), or the drawing restarts.
  plan: (m: Measure) => SketchPlan
  children: ReactNode
  className?: string
}

// The whole sequence takes TOTAL ms, from the first guide drawn to the last drawn back out.
// Guides start within SPREAD ms however many there are, and each takes LINE ms to draw in
// or out. Hatches shade in from HATCH_START, HATCH_STEP apart (the sweep's length is in the
// CSS); revealed content wipes in over them from REVEAL_START, REVEAL_STEP apart.
const TOTAL = 2000, LINE = 360, SPREAD = 300
const HATCH_START = 150, HATCH_STEP = 70
const REVEAL_START = 750, REVEAL_STEP = 70
const ERASE_START = TOTAL - SPREAD - LINE

// A pencil layer over its children. When it scrolls into view it drafts faint
// construction lines, shades in colored hatching where content will go, reveals
// children marked data-sketch-reveal one by one over it, draws handwritten notes, then
// draws the construction back out and clears the hatching. The notes stay.
// Until the script runs, CSS hides the revealable content so it doesn't flash first; it
// shows anyway after a few seconds, without JavaScript, or with reduced motion.
export default function SketchLayer({ plan, children, className }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const guidesSvg = useRef<SVGSVGElement>(null)
  const inkSvg = useRef<SVGSVGElement>(null)
  const hatchLayer = useRef<HTMLDivElement>(null)
  const idPrefix = 'sk' + useId().replace(/[^a-zA-Z0-9]/g, '')

  // Go straight to the finished state if it shouldn't animate, or if the page was so slow to
  // start that the content has already shown itself
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const alreadyShown = [...el.querySelectorAll('[data-sketch-reveal]')]
      .some(n => n.getAnimations().some(a => a.playState === 'finished'))
    el.dataset.sketch = reduce || alreadyShown ? 'done' : 'armed'
  }, [])

  useEffect(() => {
    const el = root.current, gSvg = guidesSvg.current, iSvg = inkSvg.current, hLayer = hatchLayer.current
    if (!el || !gSvg || !iSvg || !hLayer) return

    const measure = (): Measure => {
      const base = el.getBoundingClientRect()
      const box = (node: HTMLElement): Box => {
        const r = node.getBoundingClientRect()
        return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height, el: node }
      }
      const all = (name: string) => [...el.querySelectorAll<HTMLElement>(`[data-sketch-id="${name}"]`)].map(box)
      return {
        width: base.width, height: base.height,
        rect: (name) => all(name)[0] ?? null,
        rects: all,
      }
    }

    const reset = (svg: SVGSVGElement, w: number, h: number) => {
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`)
      svg.replaceChildren()
    }

    const makeInk = (): Ink => {
      const defs = svgEl('defs', {}, iSvg)
      // Pencil grain: speckles the graphite so it doesn't read as flat vector
      const filter = svgEl('filter', { id: `${idPrefix}-graphite`, x: '-5%', y: '-5%', width: '110%', height: '110%' }, defs)
      svgEl('feTurbulence', { type: 'fractalNoise', baseFrequency: 1.4, numOctaves: 1, seed: 3, result: 'n' }, filter)
      svgEl('feColorMatrix', { in: 'n', type: 'matrix', values: '0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.35', result: 'speck' }, filter)
      svgEl('feComposite', { in: 'SourceGraphic', in2: 'speck', operator: 'in' }, filter)
      const group = svgEl('g', { filter: `url(#${idPrefix}-graphite)` }, iSvg)
      return { svg: iSvg, defs, group, idPrefix, inkClass: styles.ink, noteClass: styles.note }
    }

    let tl = createTimeline(true)

    // The finished state: notes only, nothing hidden
    const drawFinished = () => {
      tl.clear()
      const m = measure()
      reset(gSvg, m.width, m.height)
      reset(iSvg, m.width, m.height)
      hLayer.replaceChildren()
      tl = createTimeline(true)
      const ink = makeInk()
      plan(m).notes?.forEach(n => note(ink, tl, n, 0))
      el.querySelectorAll<HTMLElement>('[data-sketch-reveal]').forEach(n => { n.dataset.revealed = 'true' })
      el.dataset.sketch = 'done'
    }

    const animate = () => {
      const m = measure()
      reset(gSvg, m.width, m.height)
      reset(iSvg, m.width, m.height)
      tl = createTimeline(false)
      const { guides = [], hatches = [], notes = [] } = plan(m)
      // Hatching is plain HTML painted once and swept in with clip-path, under the guides and
      // behind the content (an SVG grain filter over animated masks repainted every frame)
      hLayer.replaceChildren()
      hatches.forEach((h, i) => {
        const shade = document.createElement('div')
        shade.className = styles.hatch
        const [topLeft, topRight, bottomRight, bottomLeft] = h.radii ?? ['0', '0', '0', '0']
        Object.assign(shade.style, {
          left: `${h.box.x}px`, top: `${h.box.y}px`, width: `${h.box.w}px`, height: `${h.box.h}px`,
          borderTopLeftRadius: topLeft, borderTopRightRadius: topRight, borderBottomRightRadius: bottomRight, borderBottomLeftRadius: bottomLeft,
        })
        shade.style.setProperty('--hatch-color', h.color)
        hLayer.appendChild(shade)
        tl.at(HATCH_START + i * HATCH_STEP, () => { shade.dataset.shaded = 'true' })
      })
      const g = svgEl('g', {}, gSvg)
      const step = guides.length > 1 ? SPREAD / (guides.length - 1) : 0
      const paths = guides.map((line, i) => guide(g, styles.guide, tl, line.from, line.to, i * step, { color: line.color, duration: LINE }))
      const reveals = [...el.querySelectorAll<HTMLElement>('[data-sketch-reveal]')]
      reveals.forEach((n, i) => tl.at(REVEAL_START + i * REVEAL_STEP, () => { n.dataset.revealed = 'true' }))
      let t = REVEAL_START + reveals.length * REVEAL_STEP
      const ink = makeInk()
      notes.forEach(n => { t = note(ink, tl, n, t) })
      paths.forEach((path, i) => tl.erase(path, ERASE_START + i * step, LINE))
      // The revealed content now covers the hatching; clear it so nothing shows past an edge on hover
      tl.at(TOTAL, () => { hLayer.replaceChildren() })
      tl.at(Math.max(TOTAL, t), () => { el.dataset.sketch = 'done' })
    }

    let started = false
    if (el.dataset.sketch === 'done') {
      started = true
      drawFinished()
    }
    const io = new IntersectionObserver((entries) => {
      if (!started && entries[0].isIntersecting) { started = true; animate() }
    }, { rootMargin: '0px 0px -15% 0px' })  // once its top is properly on screen, however tall it is
    io.observe(el)

    // Keep the notes attached to the layout when it reflows
    let raf = 0, lastWidth = el.getBoundingClientRect().width
    const ro = new ResizeObserver(() => {
      const w = el.getBoundingClientRect().width
      if (!started || Math.abs(w - lastWidth) < 1) return
      lastWidth = w
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(drawFinished)
    })
    ro.observe(el)

    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); tl.clear() }
  }, [idPrefix, plan])

  return (
    <div ref={root} data-sketch="waiting" className={[styles.root, className].filter(Boolean).join(' ')}>
      <div ref={hatchLayer} className={styles.hatches} aria-hidden="true" />
      <svg ref={guidesSvg} className={styles.guides} aria-hidden="true" />
      <div className={styles.content}>{children}</div>
      <svg ref={inkSvg} className={styles.inkLayer} aria-hidden="true" />
    </div>
  )
}
