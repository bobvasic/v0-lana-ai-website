import { Waves, Shapes, MousePointer2, Gauge } from "lucide-react"

const PILLARS = [
  {
    icon: Waves,
    title: "Flow field",
    body: "A time-varying trigonometric field assigns each pixel a gentle velocity. The result reads as a slow ocean — never repeating, never chaotic.",
  },
  {
    icon: Shapes,
    title: "Soft geometry",
    body: "Every ~9 seconds the field collapses toward a circle, squircle, triangle, lemniscate, or sine band. Pixels form, hold, then dissolve back into flow.",
  },
  {
    icon: MousePointer2,
    title: "Pointer ripples",
    body: "Your cursor pushes a radial wake through the field. Light touch, no capture — the interaction informs without interrupting the reading.",
  },
  {
    icon: Gauge,
    title: "Adaptive density",
    body: "Particle count scales with viewport and honors prefers-reduced-motion. The canvas holds 60fps on modern hardware and degrades gracefully below.",
  },
]

export function Concept() {
  return (
    <section
      id="concept"
      className="relative mx-auto w-[min(1200px,calc(100%-2rem))] py-24"
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
            01 — concept
          </span>
          <h2 className="mt-4 font-serif text-4xl leading-[1.02] tracking-tight text-balance text-foreground sm:text-5xl">
            Pixels breed.{" "}
            <em className="italic text-secondary">Waves form.</em>{" "}
            Shapes settle.
          </h2>
          <p className="mt-5 max-w-[46ch] text-pretty leading-relaxed text-muted-foreground">
            The IntelliChance background is not decoration — it is a visualization
            language. Each pixel is an agent following three rules at once:
            drift with the field, listen for the shape, respect the user.
            Together they produce a calm, legible canvas behind every page of
            the product.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {PILLARS.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              className="glass group relative overflow-hidden rounded-2xl p-6 transition-colors hover:bg-card/70"
            >
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 size-32 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-80"
              />
              <Icon className="size-5 text-primary" />
              <h3 className="mt-4 font-serif text-xl text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
