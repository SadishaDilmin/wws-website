"use client";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "./Icons";
import { waLink, waMessageForPath } from "@/lib/whatsapp";

/**
 * Floating WhatsApp button. Deliberately still: no pop-in, pulse or hover zoom.
 * The opening message matches the page (lib/whatsapp.ts). Hidden on /contact, which has its own WhatsApp card,
 * so it never sits over the enquiry form.
 */
export default function WhatsAppButton() {
  const path = usePathname();
  if (path.startsWith("/contact")) return null;
  return (
    <a
      href={waLink(waMessageForPath(path))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with WWS on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 items-center gap-2.5 rounded-full border border-line bg-white px-4 text-[15px] font-semibold text-ink shadow-[0_12px_30px_-12px_rgba(20,22,63,0.45)] transition-colors duration-200 hover:border-[#25D366] sm:pr-5"
    >
      <WhatsAppIcon className="h-6 w-6 text-[#1DA851]" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
