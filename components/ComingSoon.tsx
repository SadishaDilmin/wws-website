import Logo from "./Logo";
import { HeroSlideshow, type HeroSlide } from "./HeroSlideshow";
import { Stagger, SplitWords } from "./motion";
import { PhoneIcon, WhatsAppIcon, PinIcon } from "./Icons";
import { site, companies } from "@/lib/site";

/*
 * Full-screen "coming soon" page, shown on every URL while COMING_SOON is on (see lib/flags.ts).
 *
 * Sequence (pure CSS, so it plays without waiting for JavaScript; styles are under "Coming soon" in globals.css):
 *  1. A white curtain with the WWS logo: the six blocks of the mark stack up one by one, then the wordmark
 *     and "Build on Trust" settle in.                                                     (0 – 1.5s)
 *  2. The curtain lifts, revealing the factory photos cross-fading behind the page.       (1.5 – 2.4s)
 *  3. The headline rises word by word and the red roofline draws under "built".           (from 1.8s)
 * With "reduce motion" on, the curtain is skipped and everything shows at once.
 */

const slides: HeroSlide[] = [
  { src: "/images/factory-hall.jpg", label: "Our factory in Siyambalape" },
  { src: "/images/factory-roll-former.jpg", label: "Roll forming" },
  { src: "/images/hero-curved-sheet.jpg", label: "Curved roofing sheets" },
  { src: "/images/factory-coil-stock.jpg", label: "Zinc-aluminium coil store" },
  { src: "/images/factory-production-line.jpg", label: "Production line" },
];

const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi WWS, I'd like to make an enquiry.")}`;

export default function ComingSoon() {
  return (
    <div className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-deep text-white">
      {/* 1. Intro curtain */}
      <div aria-hidden="true" className="cs-curtain">
        <Logo intro className="h-20 w-auto sm:h-28" />
      </div>

      {/* Background: our own factory and product photos, at full strength with a scrim behind the text */}
      <HeroSlideshow slides={slides} controls={false} />

      <header className="cs-late container-site flex items-center justify-between gap-4 pt-6 sm:pt-8" style={{ "--d": "2s" } as React.CSSProperties}>
        <Logo onDark className="h-8 w-auto sm:h-10" />
        <a href={`tel:${site.phoneHref}`} className="hidden items-center gap-2 text-[15px] font-medium text-white/80 transition-colors hover:text-white sm:inline-flex">
          <PhoneIcon /> {site.phone}
        </a>
      </header>

      <main className="container-site flex flex-1 flex-col justify-center py-16 sm:py-20">
        <Stagger trigger="mount" delay={1.8} className="max-w-3xl">
          <p className="eyebrow text-brand-light">New website · Coming soon</p>
          <h1 className="mt-5 text-[42px] font-bold leading-[1.04] sm:text-6xl lg:text-[76px]">
            <SplitWords text="Our new website is being built" accent={["built"]} />
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85">
            A new online home for the WWS Group of Companies is on its way. Until it opens, our team is only a call or a message away.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`tel:${site.phoneHref}`} className="btn-primary"><PhoneIcon /> Call {site.phone}</a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-light">
              <WhatsAppIcon className="h-5 w-5 text-[#1DA851]" /> WhatsApp us
            </a>
          </div>
        </Stagger>
      </main>

      <footer className="cs-late container-site pb-7 sm:pb-9" style={{ "--d": "2.35s" } as React.CSSProperties}>
        <ul className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3" aria-label="Companies in the WWS Group">
          {companies.map((c) => (
            <li key={c.key} className="bg-navy-deep/70 px-5 py-4 backdrop-blur-sm">
              <p className="font-display text-[15px] font-semibold text-white">{c.name}</p>
              <p className="mt-1 flex items-center gap-2 text-[13px] text-white/60">
                {c.status === "soon" && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-light" />}
                {c.tag}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[13px] text-white/75">
          <p className="inline-flex items-center gap-2"><PinIcon className="h-4 w-4" /> {site.address.join(", ")}</p>
          <p>© {new Date().getFullYear()} {site.name} · Build on Trust</p>
        </div>
      </footer>
    </div>
  );
}
