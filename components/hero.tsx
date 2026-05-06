import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative mx-auto w-[min(1200px,calc(100%-2rem))] pt-20 pb-28 sm:pt-28 sm:pb-36">
      <div className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs tracking-wide text-muted-foreground backdrop-blur-md">
          <Sparkles className="size-3.5 text-primary" />
          v2 · pixel genesis is live on Solana mainnet
        </span>

        <h1 className="mt-6 max-w-[18ch] font-serif text-5xl leading-[0.95] tracking-tight text-balance text-foreground sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          A living canvas for{" "}
          <em className="font-serif italic text-primary">on-chain</em>{" "}
          intelligence.
        </h1>

        <p className="mt-6 max-w-[54ch] text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          IntelliChance reads Solana the way light reads water. Thousands of pixels breed
          into waves, settle into soft geometry, then scatter again — a quiet
          visualization of the network thinking out loud.
        </p>

        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="#launch"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-[0_10px_40px_-12px_oklch(0.78_0.16_65/0.55)] transition-transform hover:scale-[1.02]"
          >
            Open the explorer
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="#concept"
            className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/30 px-5 py-3 text-sm text-foreground/90 backdrop-blur-md transition-colors hover:bg-background/50"
          >
            Read the concept
          </Link>
        </div>

        <LivePulseStrip />
      </div>
    </section>
  )
}

function LivePulseStrip() {
  const rows = [
    { label: "tx/s", value: "3,128", tone: "primary" as const },
    { label: "slot", value: "287,412,908", tone: "foreground" as const },
    { label: "tps avg · 60s", value: "2,841", tone: "foreground" as const },
    { label: "epoch", value: "661", tone: "secondary" as const },
  ]
  return (
    <div className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/60 bg-border/60 sm:grid-cols-4">
      {rows.map((r) => (
        <div
          key={r.label}
          className="glass flex flex-col items-start gap-1 px-4 py-4 text-left"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {r.label}
          </span>
          <span
            className={
              "font-mono text-lg tabular-nums " +
              (r.tone === "primary"
                ? "text-primary"
                : r.tone === "secondary"
                  ? "text-secondary"
                  : "text-foreground")
            }
          >
            {r.value}
          </span>
        </div>
      ))}
    </div>
  )
}
