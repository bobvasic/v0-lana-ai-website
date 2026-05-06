import Link from "next/link"
import { ArrowUpRight, Github, Twitter } from "lucide-react"

export function CtaFooter() {
  return (
    <section
      id="docs"
      className="relative mx-auto w-[min(1200px,calc(100%-2rem))] pb-16 pt-12"
    >
      <div className="glass relative overflow-hidden rounded-3xl p-10 sm:p-14">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-80 rounded-full bg-primary/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 size-80 rounded-full bg-secondary/15 blur-3xl"
        />

        <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              04 — start reading
            </span>
            <h2 className="mt-3 max-w-[22ch] font-serif text-4xl leading-[1.02] tracking-tight text-balance text-foreground sm:text-5xl">
              Open the explorer and let the canvas breathe.
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="#launch"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-[0_10px_40px_-12px_oklch(0.78_0.16_65/0.55)] transition-transform hover:scale-[1.02]"
            >
              Launch IntelliChance
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="#api"
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/30 px-5 py-3 text-sm text-foreground/90 backdrop-blur-md transition-colors hover:bg-background/50"
            >
              Read the API
            </Link>
          </div>
        </div>
      </div>

      <footer className="mt-14 flex flex-col gap-6 border-t border-border/60 pt-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="font-serif text-lg text-foreground">IntelliChance</span>
          <span className="opacity-40">·</span>
          <span>An AI-powered Solana explorer.</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link href="#changelog" className="hover:text-foreground">
            Changelog
          </Link>
          <Link href="#privacy" className="hover:text-foreground">
            Privacy
          </Link>
          <Link href="#terms" className="hover:text-foreground">
            Terms
          </Link>
          <Link
            href="#github"
            aria-label="GitHub"
            className="hover:text-foreground"
          >
            <Github className="size-4" />
          </Link>
          <Link
            href="#twitter"
            aria-label="Twitter"
            className="hover:text-foreground"
          >
            <Twitter className="size-4" />
          </Link>
        </div>
      </footer>

      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
        © {new Date().getFullYear()} IntelliChance Labs · crafted with pixels and patience
      </p>
    </section>
  )
}
