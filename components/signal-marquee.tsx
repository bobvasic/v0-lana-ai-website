const ITEMS = [
  "JUP · route found in 42ms",
  "PYTH · oracle update ×3",
  "BONK · whale exit 1.2M",
  "ORCA · pool rebalanced",
  "TENSOR · floor ↑ 4.7%",
  "MARINADE · stake +83k SOL",
  "JITO · bundle accepted",
  "KAMINO · liquidation alert",
  "DRIFT · funding flip",
  "META · slot 287,412,908",
]

export function SignalMarquee() {
  const doubled = [...ITEMS, ...ITEMS]
  return (
    <div className="relative mx-auto w-[min(1400px,calc(100%-1rem))] overflow-hidden rounded-full border border-border/60 bg-background/30 py-3 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent"
      />
      <div className="flex w-max animate-lana-marquee gap-10 whitespace-nowrap pr-10">
        {doubled.map((it, i) => (
          <span
            key={i}
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
          >
            <span className="mr-3 inline-block size-1.5 translate-y-[-1px] rounded-full bg-primary align-middle" />
            {it}
          </span>
        ))}
      </div>
    </div>
  )
}
