import Link from "next/link";
import Logo from "./Logo";
import BackToTop from "./BackToTop";
import { PhoneIcon, MailIcon, PinIcon, WhatsAppIcon } from "./Icons";
import { site, companies, roofingNav } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";

const explore = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.join(", "))}`;

/*
 * Site footer. Pages end with their own call to action (CtaBanner or a contact section), so the footer
 * keeps contact details to one compact column instead of a second big "talk to us" block.
 * On phones the columns sit two by two and the outline wordmark is hidden, keeping it to about one screen.
 */
export default function Footer() {
  const contact = [
    { icon: PhoneIcon, label: site.phone, href: `tel:${site.phoneHref}`, aria: `Call WWS on ${site.phone}` },
    { icon: WhatsAppIcon, label: "WhatsApp", href: waLink(), external: true, aria: "Chat with WWS on WhatsApp" },
    { icon: MailIcon, label: site.email, href: `mailto:${site.email}`, aria: `Email WWS at ${site.email}` },
  ];
  const link = "footer-link py-1.5";

  return (
    <footer className="relative isolate overflow-hidden bg-navy-deep text-white/70">
      {/* Hairline in brand red fading out to the sides */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent" />

      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:gap-y-12 sm:py-16 lg:grid-cols-[1.4fr_1fr_1fr_0.7fr_1.3fr] lg:gap-10">
        <div className="col-span-2 sm:space-y-5 lg:col-span-1">
          <Link href="/" aria-label="WWS Group of Companies home" className="inline-block"><Logo onDark className="h-10 w-auto sm:h-12" /></Link>
          <p className="hidden max-w-xs text-[15px] leading-relaxed sm:block">
            Roofing products, construction and electrical works, and hospitality. One group, built on quality and trust since 2006.
          </p>
        </div>

        <nav aria-label="Our companies">
          <h2 className="footer-heading">Our companies</h2>
          <ul className="text-[15px]">
            {companies.map((c) => (
              <li key={c.key}>
                <Link href={c.href} className={link}>
                  {c.name.replace("WWS ", "")}
                  {c.status === "soon" && <span className="ml-2 rounded-full border border-white/25 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/75">Soon</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Roofing">
          <h2 className="footer-heading">Roofing</h2>
          <ul className="text-[15px]">
            {roofingNav.map((n) => (
              <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Explore">
          <h2 className="footer-heading">Explore</h2>
          <ul className="text-[15px]">
            {explore.map((n) => (
              <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer-heading">Contact</h2>
          <ul className="text-[15px]">
            {contact.map(({ icon: I, label, href, external, aria }) => (
              <li key={href}>
                <a href={href} aria-label={aria} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${link} gap-2.5 font-semibold text-white`}>
                  <I className="h-4 w-4 shrink-0 text-brand-light" /><span className="break-all">{label}</span>
                </a>
              </li>
            ))}
          </ul>
          <address className="mt-4 flex gap-2.5 text-[14px] not-italic leading-relaxed">
            <PinIcon className="mt-1 h-4 w-4 shrink-0 text-brand-light" />
            <span>
              {site.address[0]}, {site.address[1]}
              <br />{site.hours}
              <br /><a href={mapsHref} target="_blank" rel="noopener noreferrer" className={`${link} inline-block font-semibold text-white`}>Get directions</a>
            </span>
          </address>
        </div>
      </div>

      {/* Oversized outline wordmark, a quiet signature at the foot of every page (larger screens only) */}
      <div aria-hidden="true" className="pointer-events-none hidden select-none overflow-hidden sm:block">
        <div className="container-site"><p className="footer-wordmark">WWS Group</p></div>
      </div>

      {/* Bottom padding keeps "Back to top" clear of the floating WhatsApp button. */}
      <div className="border-t border-white/10">
        <div className="container-site flex items-center justify-between gap-4 py-5 pr-24 text-sm sm:pr-40">
          <p>© {new Date().getFullYear()} WWS Group</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
