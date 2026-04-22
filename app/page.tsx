import { PixelField } from "@/components/pixel-field"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { SignalMarquee } from "@/components/signal-marquee"
import { Concept } from "@/components/concept"
import { ShapeCycle } from "@/components/shape-cycle"
import { Capabilities } from "@/components/capabilities"
import { CtaFooter } from "@/components/cta-footer"

export default function Page() {
  return (
    <main className="relative isolate min-h-dvh">
      {/* Living canvas — pixel genesis */}
      <PixelField />

      <SiteHeader />
      <Hero />
      <SignalMarquee />
      <Concept />
      <ShapeCycle />
      <Capabilities />
      <CtaFooter />
    </main>
  )
}
