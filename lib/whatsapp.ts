import { site } from "./site";

// One place for every WhatsApp link, so each message says where the visitor came from.
// Keep messages short and never put personal data in them; the visitor adds their own details in the chat.
export const waMessages = {
  general: "Hi WWS, I'd like to make an enquiry.",
  roofing: "Hi WWS, I'd like to ask about REEGO roofing sheets.",
  sheets: (colour?: string) => colour ? `Hi WWS, I'm interested in REEGO roofing sheets in ${colour}.` : "Hi WWS, I'm interested in REEGO roofing sheets.",
  home: "Hi WWS, I'm planning a roof for my house and would like some advice.",
  trade: "Hi WWS, I'd like a price for a project or bulk order of roofing sheets.",
  construction: "Hi WWS, I'd like to discuss a construction / electrical project.",
  hotel: "Hi WWS, I'd like to hear about the WWS Hotel.",
} as const;

export const waLink = (text: string = waMessages.general) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/** The right opening message for a page, used by the floating WhatsApp button. */
export function waMessageForPath(path: string): string {
  if (path.startsWith("/roofing/products/roofing-sheets")) return waMessages.sheets();
  if (path.startsWith("/roofing")) return waMessages.roofing;
  if (path.startsWith("/construction-electricals")) return waMessages.construction;
  if (path.startsWith("/hotel")) return waMessages.hotel;
  return waMessages.general;
}

/** The message for a company key used by CtaBanner and the contact form. */
export function waMessageForCompany(company?: string): string {
  if (company === "roofing") return waMessages.roofing;
  if (company === "construction") return waMessages.construction;
  if (company === "hotel") return waMessages.hotel;
  return waMessages.general;
}
