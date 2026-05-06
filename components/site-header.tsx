import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const NAV = [
  { label: "Explorer", href: "#explorer" },
  { label: "Signals", href: "#signals" },
  { label: "Concept", href: "#concept" },
  { label: "Docs", href: "#docs" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 w-full">
      <div className="mx-auto mt-4 flex w-[min(1200px,calc(100%-2rem))] items-center justify-between rounded-full glass px-3 py-2 shadow-[0_1px_0_0_oklch(0.98_0.02_80/0.08)_inset]">
        <Link
          href="/"
          aria-label="IntelliChance — home"
          className="flex items-center gap-2 pl-2"
        >
          <IntelliChanceMark />
          <span className="font-serif text-[1.15rem] leading-none tracking-tight text-foreground">
            IntelliChance
          </span>
          <span className="ml-2 hidden items-center gap-1.5 rounded-full border border-border/60 bg-background/40 px-2 py-[3px] text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:inline-flex">
            <span className="size-1.5 rounded-full bg-primary animate-ic-pulse" />
            live · mainnet
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="#signin"
            className="hidden rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
          >
            Sign in
          </Link>
          <Link
            href="#launch"
            className="group inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            Launch explorer
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </header>
  )
}

function IntelliChanceMark() {
  return (
    <span
      aria-hidden="true"
      className="relative flex size-7 items-center justify-center rounded-md"
      style={{
        background:
          "conic-gradient(from 210deg, oklch(0.78 0.16 65), oklch(0.72 0.14 30), oklch(0.85 0.09 80), oklch(0.78 0.16 65))",
      }}
    >
      <span className="absolute inset-[2px] rounded-[5px] bg-background/80" />
      <span
        className="relative size-2.5 rounded-[2px] bg-primary"
        style={{
          boxShadow:
            "2px 0 0 0 oklch(0.72 0.14 30), 0 2px 0 0 oklch(0.85 0.09 80), -2px 0 0 0 oklch(0.55 0.12 50)",
        }}
      />
    </span>
  )
}
