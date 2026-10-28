"use client";

import { useEffect, useState } from "react";

const links = [
  { number: "01", label: "Home", href: "#home" },
  { number: "02", label: "About", href: "#about" },
  { number: "03", label: "Work", href: "#work" },
  { number: "04", label: "Contact", href: "#contact" },
];

export function SiteNavigation() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className="site-header flex items-center justify-between">
        <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Weraphat portfolio home">
          <span className="brand-mark">W</span><span className="brand-label">WERAPHAT / PORTFOLIO</span>
        </a>
        <button className="menu-button" type="button" onClick={() => setOpen(current => !current)} aria-expanded={open} aria-controls="menu">
          <span>MENU</span><i aria-hidden="true" />
        </button>
      </header>
      <nav className={`menu-panel ${open ? "open" : ""}`} id="menu" aria-hidden={!open}>
        <div className="menu-kicker">INDEX / 2026</div>
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}><small>{link.number}</small>{link.label}</a>)}
        <p>FULL-STACK DEVELOPER<br />THOUGHTFUL DIGITAL SYSTEMS</p>
      </nav>
    </>
  );
}
