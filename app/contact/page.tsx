import type { Metadata } from "next";
import { PageHero } from "@/components/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import EnquiryForm from "@/components/EnquiryForm";
import { PhoneIcon, WhatsAppIcon, ArrowIcon } from "@/components/Icons";
import { site } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact WWS | Roofing Quotes & Project Enquiries",
  description: "Get a free quote for roofing sheets, or discuss a construction or electrical project. Call, WhatsApp or send an enquiry to WWS in Siyambalape, Sri Lanka.",
  path: "/contact",
});

/*
 * Layout: on phones, WhatsApp and Call come first (the quickest routes), then the form, then the address.
 * On large screens the form sits on the left and the contact cards stack on the right.
 */
export default function Contact() {
  return (
    <>
      <PageHero crumb="Contact Us" title="Contact the WWS Group" accent={["WWS"]} intro="Roofing, construction, electrical work or the hotel: send us your enquiry and the right team will get back to you." image="/images/factory-team-inspection.jpg" imagePosition="object-top" />
      <section className="py-16 sm:py-24">
        <div className="container-site grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start lg:gap-x-16 lg:gap-y-6">
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:col-start-2 lg:row-start-1 lg:grid-cols-1" stagger={0.1}>
            <StaggerItem className="rounded-2xl border-2 border-[#25D366]/60 bg-white p-6 sm:p-7">
              <h2 className="flex items-center gap-2.5 text-xl font-semibold"><WhatsAppIcon className="h-6 w-6 text-[#1DA851]" /> WhatsApp</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">Send us a message, with photos or drawings of your project if you have them.</p>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn mt-5 border border-[#25D366] text-[#0E7A3F] hover:bg-[#25D366]/10">
                Open WhatsApp <ArrowIcon />
              </a>
            </StaggerItem>
            <StaggerItem className="rounded-2xl bg-navy p-6 text-white sm:p-7">
              <h2 className="text-xl font-semibold">Call our team</h2>
              <a href={`tel:${site.phoneHref}`} className="mt-3 inline-flex items-center gap-3 py-1 font-display text-2xl font-bold hover:text-white/80">
                <PhoneIcon className="h-6 w-6" /> {site.phone}
              </a>
              <p className="mt-2 text-white/75">{site.hours}</p>
            </StaggerItem>
          </Stagger>

          <Reveal className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <h2 className="mb-2 text-3xl font-semibold">Send us your enquiry</h2>
            <p className="mb-8 text-[15px] text-muted">Only your name, phone number and the company are needed. We&apos;ll reply by phone or WhatsApp.</p>
            <EnquiryForm />
          </Reveal>

          <Stagger as="aside" className="grid gap-4 sm:grid-cols-2 lg:col-start-2 lg:row-start-2 lg:grid-cols-1" stagger={0.1}>
            <StaggerItem className="rounded-2xl border border-line p-6 sm:p-7">
              <h2 className="text-xl font-semibold">Visit us</h2>
              <address className="mt-3 not-italic leading-relaxed text-muted">
                {site.group}<br />{site.address[0]}<br />{site.address[1]}
              </address>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.join(", "))}`}
                target="_blank" rel="noopener noreferrer"
                className="mt-3 inline-block py-1 font-semibold text-brand hover:underline"
              >
                Open in Google Maps
              </a>
            </StaggerItem>
            <StaggerItem className="rounded-2xl border border-line p-6 sm:p-7">
              <h2 className="text-xl font-semibold">Email</h2>
              <a href={`mailto:${site.email}`} className="mt-3 inline-block py-1 text-muted hover:text-ink">{site.email}</a>
            </StaggerItem>
          </Stagger>
        </div>
      </section>
    </>
  );
}
