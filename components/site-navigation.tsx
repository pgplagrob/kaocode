"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { number: "01", label: "Home", href: "#home" },
  { number: "02", label: "About", href: "#about" },
  { number: "03", label: "Work", href: "#work" },
  { number: "04", label: "Contact", href: "#contact" },
];

export function SiteNavigation() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = document.querySelector("main");
    if (open) {
      document.body.style.overflow = "hidden";
      main?.setAttribute("inert", "");
    } else {
      document.body.style.overflow = "";
      main?.removeAttribute("inert");
    }
    return () => {
      document.body.style.overflow = "";
      main?.removeAttribute("inert");
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const panel = panelRef.current;
    const firstLink = panel?.querySelector<HTMLElement>("a[href]");
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const items = [
        buttonRef.current,
        ...(panel ? Array.from(panel.querySelectorAll<HTMLElement>("a[href]")) : []),
      ].filter((el): el is HTMLElement => el !== null);

      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as Node | null;

      if (event.shiftKey) {
        if (active === first || (active && !panel?.contains(active))) {
          event.preventDefault();
          last.focus();
        }
      } else {
        if (active === last || (active && !panel?.contains(active))) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [open]);

  return (
    <>
      <header className={`site-header flex items-center justify-between ${open ? "menu-open" : ""}`}>
        <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Weraphat portfolio home">
          <span className="brand-mark">W</span><span className="brand-label">WERAPHAT / PORTFOLIO</span>
        </a>
        <button ref={buttonRef} className="menu-button" type="button" onClick={() => setOpen(current => !current)} aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"}>
          <span>{open ? "CLOSE" : "MENU"}</span><i aria-hidden="true" />
        </button>
      </header>
      <nav ref={panelRef} className={`menu-panel ${open ? "open" : ""}`} id="menu" aria-hidden={!open}>
        <div className="menu-kicker">INDEX / 2026</div>
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}><small>{link.number}</small>{link.label}</a>)}
        <p>FULL-STACK DEVELOPER<br />THOUGHTFUL DIGITAL SYSTEMS</p>
      </nav>
    </>
  );
}
