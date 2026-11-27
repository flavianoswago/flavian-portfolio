"use client";

import { useState } from "react";
import PWAInstallButton from "@/components/PWAInstallButton";

const links = [
  ["About", "/#about"],
  ["Skills", "/#skills"],
  ["Services", "/#services"],
  ["Projects", "/projects"],
  ["How It Works", "/#process"],
  ["Contact", "/contact"],
];

export default function StudioHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="studio-header">
      <a className="studio-brand" href="/#home" aria-label="F.O. Digital Studio home">
        <span className="studio-brand-mark">F.O.</span>
        <span className="studio-brand-name">F.O. <b>Digital Studio</b></span>
      </a>
      <button
        className="studio-menu-toggle"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span/><span/>
      </button>
      <nav className={open ? "studio-nav is-open" : "studio-nav"} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}<a className="studio-nav-quote-mobile" href="/quote" onClick={() => setOpen(false)}>Request a Quote</a>
      <PWAInstallButton/>
      </nav>
      <div className="studio-header-actions">
        <a className="studio-button studio-button-small" href="/quote">Request a Quote <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  );
}
