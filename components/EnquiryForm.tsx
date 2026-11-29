"use client";
import { useEffect, useState } from "react";
import { site, sheetColours, companies } from "@/lib/site";
import { waLink, waMessageForCompany } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

const productOptions = ["Roofing Sheets", "Curved & Crimped Sheets", "Cladding & Walling Sheets", "Gutters & Down Pipes", "Accessories", "Professional Installation", "Not sure yet"];
const audienceOptions = [{ value: "home", label: "Homeowner" }, { value: "trade", label: "Contractor or business" }];
const supplyOptions = ["Supply only", "Supply and install"];

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

/**
 * Enquiry form. It renders fully on the server (no wait for JavaScript); links such as
 * /contact?company=roofing&colour=Maroon&audience=trade pre-fill it once the page is interactive.
 * Required: name, phone and which company. Everything else is optional.
 */
export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [company, setCompany] = useState("");
  const [product, setProduct] = useState("");
  const [colour, setColour] = useState("");
  const [audience, setAudience] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const pick = (v: string | null, ok: (v: string) => boolean) => (v && ok(v) ? v : "");
    setCompany(pick(p.get("company"), (v) => companies.some((c) => c.key === v)));
    setProduct(pick(p.get("product"), (v) => productOptions.includes(v)));
    setColour(pick(p.get("colour"), (v) => sheetColours.some((c) => c.name === v)));
    setAudience(pick(p.get("audience"), (v) => audienceOptions.some((a) => a.value === v)));
  }, []);

  function values(form: HTMLFormElement) {
    return Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    // The GitHub Pages preview is static, so there is no server to send email from.
    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      setStatus({ kind: "error", message: "Online sending isn't available in this preview." });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values(form)) });
      const body = await res.json().catch(() => ({}));
      if (res.ok) { setStatus({ kind: "sent" }); form.reset(); }
      else setStatus({ kind: "error", message: body.error ?? "We couldn't send your enquiry." });
    } catch {
      setStatus({ kind: "error", message: "We couldn't send your enquiry. Check your connection and try again." });
    }
  }

  // WhatsApp needs nothing filled in: it sends whatever the visitor has entered so far.
  function sendWhatsApp(e: React.MouseEvent<HTMLButtonElement>) {
    const v = values(e.currentTarget.form!);
    const text = [
      waMessageForCompany(v.company),
      v.audience && `I am a: ${audienceOptions.find((a) => a.value === v.audience)?.label}`,
      v.name && `Name: ${v.name}`,
      v.product && `Product: ${v.product}`, v.colour && `Colour: ${v.colour}`, v.supply && `Need: ${v.supply}`,
      v.quantity && `Quantity / area: ${v.quantity}`,
      v.location && `Location: ${v.location}`, v.message && `Details: ${v.message}`,
    ].filter(Boolean).join("\n");
    window.open(waLink(text), "_blank", "noopener");
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="rounded-2xl bg-mist p-10 text-center">
        <h2 className="text-2xl font-semibold">Thank you, your enquiry has been sent</h2>
        <p className="mt-3 text-muted">Our team will contact you soon. For anything urgent, call {site.phone}.</p>
        <button className="btn-outline mt-6" onClick={() => setStatus({ kind: "idle" })}>Send another enquiry</button>
      </div>
    );
  }

  const field = "mt-1.5 w-full rounded-lg border border-line bg-white px-4 py-3 text-[15px] outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15";
  const label = "text-sm font-semibold text-ink";
  const optional = <span className="font-normal text-muted">(optional)</span>;
  const choice = "flex cursor-pointer items-center gap-2.5 rounded-lg border border-line px-4 py-3 text-[15px] transition-colors has-[:checked]:border-navy has-[:checked]:bg-navy-soft has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy/30";

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div><label htmlFor="name" className={label}>Your name</label><input id="name" name="name" required autoComplete="name" className={field} /></div>
      <div><label htmlFor="phone" className={label}>Phone number</label><input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="07X XXX XXXX" className={field} /></div>
      <div className="sm:col-span-2">
        <label htmlFor="company" className={label}>Which WWS company is this for?</label>
        <select id="company" name="company" required value={company} onChange={(e) => setCompany(e.target.value)} className={field}>
          <option value="">Choose a company</option>
          {companies.map((c) => <option key={c.key} value={c.key}>{c.name}</option>)}
          <option value="general">General enquiry</option>
        </select>
      </div>

      <fieldset className="sm:col-span-2">
        <legend className={label}>I am a {optional}</legend>
        <div className="mt-1.5 grid gap-3 sm:grid-cols-2">
          {audienceOptions.map((a) => (
            <label key={a.value} className={choice}>
              <input type="radio" name="audience" value={a.value} checked={audience === a.value} onChange={() => setAudience(a.value)} className="h-4 w-4 accent-navy" />
              {a.label}
            </label>
          ))}
        </div>
      </fieldset>

      {company === "roofing" && (<>
        <div>
          <label htmlFor="product" className={label}>Product {optional}</label>
          <select id="product" name="product" value={product} onChange={(e) => setProduct(e.target.value)} className={field}>
            <option value="">Choose a product</option>
            {productOptions.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="colour" className={label}>Colour {optional}</label>
          <select id="colour" name="colour" value={colour} onChange={(e) => setColour(e.target.value)} className={field}>
            <option value="">Choose a colour</option>
            {sheetColours.map((c) => <option key={c.name}>{c.name}</option>)}
          </select>
        </div>
        <fieldset className="sm:col-span-2">
          <legend className={label}>What do you need? {optional}</legend>
          <div className="mt-1.5 grid gap-3 sm:grid-cols-2">
            {supplyOptions.map((o) => (
              <label key={o} className={choice}>
                <input type="radio" name="supply" value={o} className="h-4 w-4 accent-navy" />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
      </>)}

      <div><label htmlFor="quantity" className={label}>Approx. quantity or roof area {optional}</label><input id="quantity" name="quantity" placeholder="e.g. 40 sheets, or 1,500 sq ft" className={field} /></div>
      <div><label htmlFor="location" className={label}>Project location {optional}</label><input id="location" name="location" placeholder="e.g. Gampaha" className={field} /></div>
      <div className="sm:col-span-2"><label htmlFor="email" className={label}>Email {optional}</label><input id="email" name="email" type="email" autoComplete="email" className={field} /></div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>Project details {optional}</label>
        <textarea id="message" name="message" rows={4} placeholder="Type of building, size, when you need it…" className={field} />
      </div>
      {/* Honeypot field to stop spam bots. Hidden from people. */}
      <input type="text" name="website_url" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {status.kind === "error" && (
        <p role="alert" className="rounded-lg bg-brand-soft p-4 text-[15px] text-brand-dark sm:col-span-2">
          {status.message} You can send it on WhatsApp instead, or call {site.phone}.
        </p>
      )}

      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" disabled={status.kind === "sending"} className="btn-primary disabled:opacity-60">
          {status.kind === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <button type="button" onClick={sendWhatsApp} className="btn border border-[#25D366] text-[#0E7A3F] hover:bg-[#25D366]/10">
          <WhatsAppIcon className="h-5 w-5" /> Send on WhatsApp
        </button>
      </div>
    </form>
  );
}
