"use client"

import { useEffect, useRef } from "react"

/**
 * PixelField
 * ----------
 * A full-viewport, fixed canvas that renders thousands of tiny pixel particles.
 *
 * Motion system:
 *   1. Flow field — each pixel's velocity is derived from a time-varying
 *      trigonometric field (cheap stand-in for Perlin noise). This produces
 *      the organic, wave-like "breeding" motion.
 *   2. Shape attractors — every ~9 seconds the system selects a new soft
 *      geometric shape (circle, rounded square, triangle, lemniscate, wave).
 *      Each pixel is assigned a target point on that shape. A `formation`
 *      scalar eases from 0 → 1 → 0 so pixels gather, hold briefly, then
 *      dissolve back into the flow.
 *   3. Pointer interaction — a gentle radial repulsion around the cursor,
 *      so moving the mouse ripples the field without stealing focus.
 *
 * Color:
 *   Pixels are tinted between amber (hue ~65), coral (hue ~30), and cream
 *   (hue ~80) via per-particle phase. Alpha is modulated by formation + speed.
 */

type Shape = "circle" | "roundedSquare" | "triangle" | "lemniscate" | "wave"

const SHAPES: Shape[] = ["circle", "roundedSquare", "triangle", "lemniscate", "wave"]

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  // Target on the currently-active shape (computed from t0)
  tx: number
  ty: number
  // Per-particle offsets
  hueBias: number // 0..1 — interpolates between amber and coral
  size: number // 1..2 device px
  phase: number // phase used to vary along the shape
}

export function PixelField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    // ------- Reduced motion respect -------
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    // ------- Sizing -------
    let dpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2)
    let width = 0
    let height = 0

    // Density tuned for performance. Desktops get a richer field; mobiles get a
    // lighter one so the canvas never drops below ~50fps.
    const getCount = () => {
      if (typeof window === "undefined") return 1800
      const w = window.innerWidth
      if (w < 520) return 1100
      if (w < 900) return 1700
      if (w < 1400) return 2600
      return 3400
    }

    let particles: Particle[] = []

    const pointer = { x: -9999, y: -9999, active: false }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Re-seed particles to match new viewport
      const count = getCount()
      particles = new Array(count).fill(0).map((_, i) => {
        const x = Math.random() * width
        const y = Math.random() * height
        return {
          x,
          y,
          vx: 0,
          vy: 0,
          tx: x,
          ty: y,
          hueBias: Math.random(),
          size: 1 + Math.random() * 1.1,
          phase: i / count, // 0..1
        }
      })
    }

    resize()

    // ------- Shape target computation -------
    // Given a particle's phase (0..1) and current shape + time, compute target.
    const computeTarget = (
      p: Particle,
      shape: Shape,
      cx: number,
      cy: number,
      scale: number,
      time: number,
    ) => {
      const t = p.phase
      switch (shape) {
        case "circle": {
          const a = t * Math.PI * 2 + time * 0.15
          p.tx = cx + Math.cos(a) * scale
          p.ty = cy + Math.sin(a) * scale * 0.95
          return
        }
        case "roundedSquare": {
          // Parametric squircle: (cos^(2/n) * scale, sin^(2/n) * scale)
          const n = 4
          const a = t * Math.PI * 2 + time * 0.1
          const ca = Math.cos(a)
          const sa = Math.sin(a)
          p.tx =
            cx +
            Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n) * scale * 1.05
          p.ty =
            cy +
            Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n) * scale * 0.95
          return
        }
        case "triangle": {
          // Equilateral triangle with rounded corners via smoothing.
          // Signed-distance inspired parametric approximation.
          const a = t * Math.PI * 2 + time * 0.12
          const r = scale / (Math.cos(((a % ((2 * Math.PI) / 3)) - Math.PI / 3)) + 1e-3)
          const rClamped = Math.min(r, scale * 1.25)
          p.tx = cx + Math.cos(a) * rClamped
          p.ty = cy + Math.sin(a) * rClamped * 0.95
          // Soften corners
          p.tx = cx + (p.tx - cx) * 0.92
          p.ty = cy + (p.ty - cy) * 0.92 + scale * 0.08
          return
        }
        case "lemniscate": {
          // Lemniscate of Bernoulli (figure-8)
          const a = t * Math.PI * 2 + time * 0.18
          const denom = 1 + Math.sin(a) * Math.sin(a)
          p.tx = cx + (scale * 1.25 * Math.cos(a)) / denom
          p.ty = cy + (scale * 1.25 * Math.sin(a) * Math.cos(a)) / denom
          return
        }
        case "wave": {
          // Horizontal sine band spanning the viewport
          const span = Math.min(width, 1400) * 0.82
          const x = cx - span / 2 + t * span
          const y = cy + Math.sin(t * Math.PI * 6 + time * 0.9) * (scale * 0.35)
          p.tx = x
          p.ty = y
          return
        }
      }
    }

    // ------- Shape scheduling -------
    // Each cycle: form (1.5s) → hold (4.5s) → dissolve (2.5s) → flow (1s) = ~9.5s
    const CYCLE = 9.5
    const FORM = 1.5
    const HOLD = 4.5
    const DISSOLVE = 2.5
    // After dissolve, 1s of pure flow before next shape

    const startTime = performance.now() / 1000
    let lastShapeIndex = -1

    const getFormation = (now: number) => {
      const elapsed = now - startTime
      const cyclePos = elapsed % CYCLE
      const shapeIndex = Math.floor(elapsed / CYCLE) % SHAPES.length
      const shape = SHAPES[shapeIndex]

      let formation = 0
      if (cyclePos < FORM) {
        const k = cyclePos / FORM
        formation = easeOutCubic(k)
      } else if (cyclePos < FORM + HOLD) {
        formation = 1
      } else if (cyclePos < FORM + HOLD + DISSOLVE) {
        const k = (cyclePos - FORM - HOLD) / DISSOLVE
        formation = 1 - easeInCubic(k)
      } else {
        formation = 0
      }

      return { shape, shapeIndex, formation, elapsed }
    }

    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3)
    const easeInCubic = (x: number) => x * x * x

    // ------- Pointer -------
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }
    const onPointerLeave = () => {
      pointer.active = false
      pointer.x = -9999
      pointer.y = -9999
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerleave", onPointerLeave)

    // ------- Visibility throttling -------
    let paused = false
    const onVisibility = () => {
      paused = document.hidden
    }
    document.addEventListener("visibilitychange", onVisibility)

    // ------- Resize -------
    let resizeTimeout: number | null = null
    const onResize = () => {
      if (resizeTimeout) window.clearTimeout(resizeTimeout)
      resizeTimeout = window.setTimeout(resize, 120)
    }
    window.addEventListener("resize", onResize)

    // ------- Animation loop -------
    let rafId = 0
    let lastFrame = performance.now()
    let frameIndex = 0

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick)
      if (paused) {
        lastFrame = now
        return
      }
      // Reduced-motion: render at ~15fps so the page still feels alive
      // without constant animation pressure.
      if (prefersReduced) {
        frameIndex++
        if (frameIndex % 4 !== 0) return
      }

      // Delta clamp so tab-switch doesn't fling particles
      const dt = Math.min((now - lastFrame) / 1000, 0.05)
      lastFrame = now
      const nowSec = now / 1000

      const { shape, shapeIndex, formation } = getFormation(nowSec)

      // Recompute shape targets when shape changes
      const shapeChanged = shapeIndex !== lastShapeIndex
      if (shapeChanged) {
        lastShapeIndex = shapeIndex
      }

      // Shape center + scale
      const cx = width * 0.5
      // Shift shape center slightly above middle so it reads behind hero copy
      const cy = height * 0.52
      const baseScale = Math.min(width, height) * 0.28

      // Fade the previous frame rather than clearing — this gives pixels a
      // soft trail that reads as "wave-like motion".
      ctx.fillStyle = "rgba(20, 15, 10, 0.22)"
      ctx.fillRect(0, 0, width, height)

      // Flow field constants
      const fScale = 0.0022
      const fSpeed = 0.28
      const time = nowSec * fSpeed

      // Pointer influence radius (viewport-relative)
      const influence = Math.max(80, Math.min(width, height) * 0.12)
      const influenceSq = influence * influence

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // Recompute targets each frame for slowly-rotating shapes (keeps the
        // formation alive even while holding). Cheap — just trig.
        if (formation > 0.001) {
          computeTarget(p, shape, cx, cy, baseScale, nowSec)
        }

        // Flow field velocity
        const fx =
          Math.sin(p.x * fScale + time) * Math.cos(p.y * fScale * 1.3 - time * 0.7)
        const fy =
          Math.cos(p.x * fScale * 1.1 - time * 0.5) *
          Math.sin(p.y * fScale + time * 0.8)

        // Attractor pull toward target — strength scales with formation
        const dxT = p.tx - p.x
        const dyT = p.ty - p.y
        const pull = formation * 2.6 // stronger when formed

        // Pointer repulsion
        let rx = 0
        let ry = 0
        if (pointer.active) {
          const pdx = p.x - pointer.x
          const pdy = p.y - pointer.y
          const d2 = pdx * pdx + pdy * pdy
          if (d2 < influenceSq && d2 > 0.001) {
            const d = Math.sqrt(d2)
            const strength = (1 - d / influence) * 140
            rx = (pdx / d) * strength
            ry = (pdy / d) * strength
          }
        }

        // Blend: in flow mode we use field; as formation rises we ease into pull
        const flowWeight = 1 - formation
        const targetVx = fx * 46 * flowWeight + dxT * pull + rx
        const targetVy = fy * 46 * flowWeight + dyT * pull + ry

        // Critically-damped-ish smoothing
        const damping = 0.86 - formation * 0.08
        p.vx = p.vx * damping + targetVx * (1 - damping) * (dt * 60)
        p.vy = p.vy * damping + targetVy * (1 - damping) * (dt * 60)

        // Integrate
        p.x += p.vx * dt
        p.y += p.vy * dt

        // Wrap (only meaningful when in flow)
        if (formation < 0.2) {
          if (p.x < -8) p.x = width + 8
          else if (p.x > width + 8) p.x = -8
          if (p.y < -8) p.y = height + 8
          else if (p.y > height + 8) p.y = -8
        }

        // Draw
        const speed = Math.min(Math.hypot(p.vx, p.vy) / 180, 1)
        const alpha = 0.28 + formation * 0.5 + speed * 0.22
        // Hue blend: amber (38) ↔ coral (14) ↔ cream (46) via particle bias + formation
        // Using HSL for cheaper perf than oklch on hot path.
        const hue = 14 + p.hueBias * 32 + formation * 8 // 14..54
        const sat = 78 - formation * 18 // less saturated when formed → softer
        const light = 58 + speed * 10 - formation * 6

        ctx.fillStyle = `hsla(${hue}, ${sat}%, ${light}%, ${alpha})`
        // True pixel rendering — draw axis-aligned squares
        const s = p.size + formation * 0.35
        ctx.fillRect(p.x, p.y, s, s)
      }

    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerleave", onPointerLeave)
      document.removeEventListener("visibilitychange", onVisibility)
      if (resizeTimeout) window.clearTimeout(resizeTimeout)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className={
        "pointer-events-none fixed inset-0 -z-10 overflow-hidden " + (className ?? "")
      }
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Soft vignette to anchor foreground content */}
      <div className="absolute inset-0 bg-vignette" />
      {/* Faint grain for texture */}
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-soft-light"
        style={{
          backgroundImage:
            "radial-gradient(oklch(0.98 0.02 80 / 0.6) 1px, transparent 1px)",
          backgroundSize: "3px 3px",
        }}
      />
    </div>
  )
}
