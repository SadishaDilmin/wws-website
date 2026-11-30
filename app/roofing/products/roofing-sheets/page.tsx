import type { Metadata } from "next";
import Link from "next/link";
import ColourSelector from "@/components/ColourSelector";
import { CtaBanner } from "@/components/Section";
import { Stagger, StaggerItem, SplitWords, Reveal } from "@/components/motion";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Colour Roofing Sheets in Sri Lanka | REEGO by WWS",
  description: "Zinc-aluminium roofing sheets in 10 colours, from maroon and green to blue and bronze. Preview each colour on a real REEGO sheet, then get a quote.",
  path: "/roofing/products/roofing-sheets",
});

export default function RoofingSheets() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <div className="container-site">
          <Stagger trigger="mount" delay={0.1}>
            <StaggerItem as="div" variant="fade">
              <nav aria-label="Breadcrumb" className="mb-4 text-[13px] font-medium uppercase tracking-[0.16em] text-muted">
                <Link href="/" className="inline-block py-2 hover:text-ink">WWS Group</Link> / <Link href="/roofing" className="inline-block py-2 hover:text-ink">Roofing</Link> / <span className="text-navy">Roofing Sheets</span>
              </nav>
            </StaggerItem>
            <StaggerItem as="p" className="eyebrow">REEGO roofing sheets by WWS Roofing Products</StaggerItem>
            <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl"><SplitWords text="Zinc-aluminium roofing sheets in Sri Lanka" /></h1>
            <StaggerItem as="p" className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">
              Hi-tensile steel roofing sheets with a zinc-aluminium coating, made at our Siyambalape factory. Pick a colour to see how your roof will look.
            </StaggerItem>
          </Stagger>
          <Reveal delay={0.35} className="mt-10"><ColourSelector /></Reveal>
        </div>
      </section>
      <CtaBanner company="roofing" />
    </>
  );
}
