import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading, CtaBanner } from "@/components/Section";
import { ArrowIcon, HomeIcon, BoltIcon, BedIcon, ShieldIcon, ToolIcon, FactoryIcon } from "@/components/Icons";
import { companies, site } from "@/lib/site";
import { Stagger, StaggerItem, SplitWords } from "@/components/motion";
import { HeroSlideshow, type HeroSlide } from "@/components/HeroSlideshow";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Roofing Sheets & Construction in Sri Lanka | WWS Group",
  description: "WWS Group of Companies: REEGO zinc-aluminium roofing sheets made at our Siyambalape factory, plus building and electrical contracting across Sri Lanka since 2006.",
  path: "/",
});
const icons = { roofing: HomeIcon, construction: BoltIcon, hotel: BedIcon } as const;

const strengths = [
  { icon: ShieldIcon, t: "Quality you can trust", d: "Every WWS company is built on careful work and honest advice." },
  { icon: ToolIcon, t: "Our own skilled teams", d: "Trained technical staff deliver the work, not outside crews." },
  { icon: FactoryIcon, t: "Made and managed in Sri Lanka", d: "From our Siyambalape factory to sites across the island." },
];

// The two operating businesses, linked from the hero.
const routes = [
  { href: "/roofing", name: "WWS Roofing Products", text: "REEGO roofing sheets, gutters and installation" },
  { href: "/construction-electricals", name: "WWS Construction & Electricals", text: "Building and electrical contracting since 2006" },
];

// Homepage hero photos, in the order they are shown. The label appears at the foot of the hero.
const heroSlides: HeroSlide[] = [
  { src: "/images/factory-hall.jpg", label: "Our factory in Siyambalape" },
  { src: "/images/factory-production-line.jpg", label: "Production line" },
  { src: "/images/factory-coil-stock.jpg", label: "Zinc-aluminium coil store" },
  { src: "/images/factory-floor.jpg", label: "On the factory floor" },
  { src: "/images/factory-roll-former.jpg", label: "Roll forming" },
];

export default function GroupHome() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-deep">
        <HeroSlideshow slides={heroSlides} />
        <Stagger trigger="mount" delay={0.15} stagger={0.12} className="container-site pb-24 pt-16 sm:pb-32 sm:pt-24 lg:pb-36 lg:pt-28">
          <StaggerItem as="p" variant="fade" className="eyebrow text-brand-light">{site.group}</StaggerItem>
          <h1 className="mt-5 max-w-4xl text-[40px] font-bold leading-[1.04] text-white sm:text-6xl lg:text-[76px]">
            <SplitWords text="Building Sri Lanka since 2006" accent={["2006"]} />
          </h1>
          <StaggerItem as="p" className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Roofing, construction and electrical works from one group, backed by the WWS name.
          </StaggerItem>
          {/* Both operating businesses, reachable from the first screen on any device. */}
          <StaggerItem as="ul" className="mt-9 grid max-w-3xl gap-3 sm:grid-cols-2">
            {routes.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="group flex h-full items-center gap-4 rounded-xl border border-white/20 bg-navy-deep/45 px-5 py-4 backdrop-blur-sm transition-colors duration-300 hover:border-white/45 hover:bg-navy-deep/65">
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[17px] font-semibold leading-snug text-white">{r.name}</span>
                    <span className="mt-1 block text-[14px] leading-snug text-white/75">{r.text}</span>
                  </span>
                  <ArrowIcon className="h-5 w-5 shrink-0 text-white" />
                </Link>
              </li>
            ))}
          </StaggerItem>
        </Stagger>
      </section>

      {/* Companies */}
      <section id="companies" className="scroll-mt-24 py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading center eyebrow="Our companies" title="Choose a WWS company" intro="Each company has its own team and expertise, backed by the strength of the WWS Group." />
          <Stagger className="mt-14 grid gap-6 lg:grid-cols-3" stagger={0.12}>
            {companies.map((c) => {
              const I = icons[c.key];
              const soon = c.status === "soon";
              return (
                <StaggerItem as="div" key={c.key}>
                <Link href={c.href} className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white">
                  <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                    {c.image ? (
                      <Image src={c.image} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="card-img object-cover" />
                    ) : (
                      <div className="grid h-full place-items-center bg-gradient-to-br from-navy to-navy-deep text-white/30"><I className="h-16 w-16 transition-[scale,color] duration-700 group-hover:scale-110 group-hover:text-white/60" /></div>
                    )}
                    <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${soon ? "bg-white text-navy" : "bg-brand text-white"}`}>{c.tag}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-soft text-brand"><I /></span>
                      <h3 className="text-xl font-semibold leading-snug">{c.name}</h3>
                    </div>
                    <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted">{c.text}</p>
                    <span className="mt-6 inline-flex items-center gap-2 border-t border-line pt-5 text-[15px] font-semibold text-brand">
                      {soon ? "Find out more" : `Visit ${c.name.replace("WWS ", "")}`} <ArrowIcon />
                    </span>
                  </div>
                </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* About the group */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-6">
            <SectionHeading eyebrow="About the group" title="From one team to a group of companies" />
            <Stagger delay={0.2} className="space-y-6">
              <StaggerItem as="p" className="text-[17px] leading-relaxed text-muted">
                WWS began in 2006 as WWS Construction &amp; Electricals, a subcontractor known for completing large and complex projects with care. In 2013 we brought our businesses together as the WWS Group of Companies.
              </StaggerItem>
              <StaggerItem as="p" className="text-[17px] leading-relaxed text-muted">
                Today the group includes WWS Roofing Products, which manufactures zinc-aluminium roofing at our Siyambalape factory, and a new hotel that is on the way.
              </StaggerItem>
              <StaggerItem><Link href="/about" className="inline-flex items-center gap-2 font-semibold text-brand">Our story <ArrowIcon /></Link></StaggerItem>
            </Stagger>
          </div>
          <Stagger as="dl" className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line" stagger={0.1}>
            {([[2006, "", "Our journey began"], [2013, "", "WWS Group founded"], [3, "", "Businesses in the group"], [20, "+", "Years of experience"]] as const).map(([n, suffix, l]) => (
              <StaggerItem key={l} variant="fade" className="bg-white p-7 sm:p-9">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-4xl font-bold text-navy sm:text-5xl">{n}{suffix}</dd>
                <dd className="mt-2 text-[15px] text-muted">{l}</dd>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Strengths */}
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading center eyebrow="Why WWS" title="What every WWS company stands for" />
          <Stagger as="ul" className="mt-14 grid gap-6 md:grid-cols-3" stagger={0.12}>
            {strengths.map(({ icon: I, t, d }) => (
              <StaggerItem as="li" key={t} className="card-lift group rounded-2xl border border-line p-8">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-soft text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white"><I /></span>
                <h3 className="mt-6 text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner eyebrow="Work with WWS" title="Let's talk about your project" text="Roofing, construction or electrical work, our team is ready to help. Send us your enquiry and we'll get back to you." />
    </>
  );
}
