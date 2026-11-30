import type { Metadata } from "next";
import { site } from "./site";

/**
 * Per-page search metadata: one call gives a page its title, description, canonical link and
 * social-share tags, all in the server HTML (no JavaScript needed for Google to read them).
 * Titles follow "what people search, where | brand", e.g. "Colour Roofing Sheets in Sri Lanka | REEGO by WWS".
 * Keep titles under ~60 characters and descriptions under ~160, and only state facts that are on the page.
 */
// The designed link-preview card (app/opengraph-image.jpg). A page that sets its own openGraph replaces the
// layout's, so the card is named here explicitly to keep it on every page.
const shareImage = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "WWS Group of Companies — Building Sri Lanka since 2006" };

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", siteName: site.name, locale: "en_LK", images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  };
}

const address = {
  "@type": "PostalAddress",
  streetAddress: site.address[0],
  addressLocality: "Siyambalape",
  addressRegion: "Western Province",
  addressCountry: "LK",
};

/**
 * Business details for Google (schema.org JSON-LD): the group and its two operating businesses,
 * which can feed Google's business panel and local results. Uses only details already shown on the site.
 * The email is left out until the real address replaces the placeholder in lib/site.ts.
 */
export function businessJsonLd() {
  const opening = [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:30", closes: "17:30" }]; // CONFIRM hours
  const group = { "@id": `${site.url}/#group` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#group`,
        name: site.name,
        alternateName: "WWS Group",
        url: site.url,
        logo: `${site.url}/brand/wws-logo.png`,
        foundingDate: "2006",
        slogan: "Build on Trust",
        telephone: site.phoneHref,
        address,
      },
      {
        "@type": "RoofingContractor",
        "@id": `${site.url}/roofing#business`,
        name: site.roofingName,
        legalName: site.legalName,
        brand: { "@type": "Brand", name: site.brand },
        description: "REEGO zinc-aluminium roofing and cladding sheets made, cut and curved at our Siyambalape factory, with gutters, accessories and installation.",
        url: `${site.url}/roofing`,
        image: `${site.url}/images/hero-curved-sheet.jpg`,
        telephone: site.phoneHref,
        address,
        areaServed: { "@type": "Country", name: "Sri Lanka" },
        openingHoursSpecification: opening,
        parentOrganization: group,
      },
      {
        "@type": ["GeneralContractor", "Electrician"],
        "@id": `${site.url}/construction-electricals#business`,
        name: "WWS Construction & Electricals",
        description: "Building construction and electrical works for projects of any size, delivered by our own technical team since 2006.",
        url: `${site.url}/construction-electricals`,
        telephone: site.phoneHref,
        address,
        areaServed: { "@type": "Country", name: "Sri Lanka" },
        foundingDate: "2006",
        parentOrganization: group,
      },
    ],
  };
}
