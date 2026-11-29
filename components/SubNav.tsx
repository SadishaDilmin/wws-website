"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { m } from "motion/react";
import { ease } from "./motion";

type Item = { href: string; label: string; short?: string };

/**
 * Section menu under the header. On phones it shows short labels and drops the section title, so the
 * items usually fit; if they still overflow, the right edge fades to show there's more, and the
 * current item is scrolled into view.
 */
export default function SubNav({ title, items }: { title: string; items: Item[] }) {
  const path = usePathname();
  const scroller = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const update = () => setMore(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    // Centre the current item by scrolling this strip only (scrollIntoView could also move the page).
    const active = el.querySelector<HTMLElement>('[aria-current="page"]');
    if (active && el.scrollWidth > el.clientWidth) {
      el.scrollLeft = active.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft - (el.clientWidth - active.offsetWidth) / 2;
    }
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { el.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [path]);

  return (
    <div className="border-b border-line bg-mist">
      <div
        ref={scroller}
        className={`container-site flex items-center gap-6 overflow-x-auto [scrollbar-width:none] ${more ? "[mask-image:linear-gradient(to_right,#000_80%,transparent)]" : ""}`}
      >
        <span className="eyebrow hidden shrink-0 py-4 text-navy sm:inline-flex">{title}</span>
        <span aria-hidden="true" className="hidden h-4 w-px shrink-0 bg-line sm:block" />
        <nav aria-label={`${title} sections`}>
          <ul className="flex gap-6">
            {items.map((i) => {
              const active = path === i.href;
              return (
                <li key={i.href} className="shrink-0">
                  <Link
                    href={i.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative block py-4 text-sm font-medium transition-colors hover:text-brand ${active ? "text-ink" : "text-muted"}`}
                  >
                    {i.short ? (<><span className="sm:hidden">{i.short}</span><span className="hidden sm:inline">{i.label}</span></>) : i.label}
                    {active && <m.span layoutId="subnav-underline" className="absolute inset-x-0 bottom-0 h-0.5 bg-brand" transition={{ duration: 0.45, ease }} />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
