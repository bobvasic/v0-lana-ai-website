import { Search, Network, LineChart, ShieldCheck, Bot, Layers } from "lucide-react"

const CAPS = [
  {
    icon: Search,
    title: "Natural-language search",
    body: "Ask IntelliChance about any address, program, or token. Answers arrive with provenance.",
  },
  {
    icon: Network,
    title: "Graph of flows",
    body: "Walk capital across wallets and programs. The canvas responds with matching motion.",
  },
  {
    icon: LineChart,
    title: "Signal feed",
    body: "Curated, explainable on-chain events — ranked by impact, not by volume.",
  },
  {
    icon: ShieldCheck,
    title: "Risk lens",
    body: "Contract heuristics, entity clusters, and exposure scoring in one transparent view.",
  },
  {
    icon: Bot,
    title: "Agents",
    body: "Saved prompts that watch the chain for you — pinging only when something matters.",
  },
  {
    icon: Layers,
    title: "Composable API",
    body: "Every answer in the UI has a matching endpoint. Build your own explorers on top.",
  },
]

export function Capabilities() {
  return (
    <section
      id="explorer"
      className="relative mx-auto w-[min(1200px,calc(100%-2rem))] py-24"
    >
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
            03 — explorer
          </span>
          <h2 className="mt-3 max-w-[22ch] font-serif text-4xl leading-[1.02] tracking-tight text-balance text-foreground sm:text-5xl">
            Read the chain{" "}
            <em className="italic text-secondary">like a sentence.</em>
          </h2>
        </div>
        <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
          IntelliChance translates Solana&apos;s raw signal into prose, graphs, and
          quiet motion. Built for analysts, traders, and the curious.
        </p>
      </div>

      <ul className="grid gap-px overflow-hidden rounded-3xl border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
        {CAPS.map(({ icon: Icon, title, body }) => (
          <li key={title} className="glass relative p-7">
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary ring-1 ring-inset ring-primary/25">
                <Icon className="size-4" />
              </span>
              <h3 className="font-serif text-lg text-foreground">{title}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
