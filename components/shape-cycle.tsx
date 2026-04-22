const SHAPES = [
  {
    key: "circle",
    name: "Circle",
    formula: "x=cos θ, y=sin θ",
    beat: "Openings & splash screens",
  },
  {
    key: "squircle",
    name: "Squircle",
    formula: "|x|ⁿ + |y|ⁿ = 1",
    beat: "Dashboard & data cells",
  },
  {
    key: "triangle",
    name: "Triangle",
    formula: "min |cos(θ−kπ/3)|",
    beat: "Validators & routing",
  },
  {
    key: "lemniscate",
    name: "Lemniscate",
    formula: "r² = a² · cos 2θ",
    beat: "Flow of capital",
  },
  {
    key: "wave",
    name: "Sine band",
    formula: "y = A·sin(kx + ωt)",
    beat: "Transaction stream",
  },
]

export function ShapeCycle() {
  return (
    <section
      id="signals"
      className="relative mx-auto w-[min(1200px,calc(100%-2rem))] py-24"
    >
      <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
            02 — shape cycle
          </span>
          <h2 className="mt-3 max-w-[22ch] font-serif text-4xl leading-[1.02] tracking-tight text-balance text-foreground sm:text-5xl">
            Five soft shapes, on a nine-second breath.
          </h2>
        </div>
        <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
          Each shape maps to a mode of on-chain reading. The canvas inhales
          toward the form, holds for four seconds, then exhales back into
          field.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {SHAPES.map((s, i) => (
          <article
            key={s.key}
            className="glass relative flex flex-col gap-4 overflow-hidden rounded-2xl p-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                0{i + 1}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                {s.beat}
              </span>
            </div>

            <ShapeGlyph kind={s.key} />

            <div>
              <h3 className="font-serif text-xl text-foreground">{s.name}</h3>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                {s.formula}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function ShapeGlyph({ kind }: { kind: string }) {
  // Static SVG previews rendered as dotted clouds to echo the pixel field.
  const dots = generateDots(kind, 180)
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border/50 bg-background/40">
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full"
        role="img"
        aria-label={`${kind} shape preview`}
      >
        <defs>
          <radialGradient id={`g-${kind}`} cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="oklch(0.78 0.16 65)" stopOpacity="1" />
            <stop offset="100%" stopColor="oklch(0.72 0.14 30)" stopOpacity="0.7" />
          </radialGradient>
        </defs>
        {dots.map((d, idx) => (
          <rect
            key={idx}
            x={d.x}
            y={d.y}
            width={d.s}
            height={d.s}
            fill={`url(#g-${kind})`}
            opacity={0.55 + (idx % 5) * 0.08}
          />
        ))}
      </svg>
    </div>
  )
}

function generateDots(kind: string, count: number) {
  const dots: { x: number; y: number; s: number }[] = []
  for (let i = 0; i < count; i++) {
    const t = i / count
    const a = t * Math.PI * 2
    const cx = 50
    const cy = 50
    const scale = 28
    let x = cx
    let y = cy
    if (kind === "circle") {
      x = cx + Math.cos(a) * scale
      y = cy + Math.sin(a) * scale
    } else if (kind === "squircle") {
      const n = 4
      const ca = Math.cos(a)
      const sa = Math.sin(a)
      x = cx + Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n) * scale
      y = cy + Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n) * scale
    } else if (kind === "triangle") {
      const r = scale / (Math.cos(((a % ((2 * Math.PI) / 3)) - Math.PI / 3)) + 1e-3)
      const rc = Math.min(r, scale * 1.3)
      x = cx + Math.cos(a) * rc * 0.92
      y = cy + Math.sin(a) * rc * 0.92 + 3
    } else if (kind === "lemniscate") {
      const denom = 1 + Math.sin(a) * Math.sin(a)
      x = cx + (scale * 1.3 * Math.cos(a)) / denom
      y = cy + (scale * 1.3 * Math.sin(a) * Math.cos(a)) / denom
    } else if (kind === "wave") {
      x = 10 + t * 80
      y = cy + Math.sin(t * Math.PI * 4) * 14
    }
    dots.push({
      x: +x.toFixed(2),
      y: +y.toFixed(2),
      s: 1.2 + ((i * 7) % 5) * 0.2,
    })
  }
  return dots
}
