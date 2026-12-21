import React from "react";
import { SITE, WHATSAPP_URL } from "../data/content.js";

export function Navbar() {
  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <a href="#top" className="brand-mark" aria-label="Maison Crème Home">
          <span className="brand-mark__name">{SITE.brandName}</span>
          <span className="brand-mark__tagline">{SITE.brandTagline}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {SITE.navLinks.map((item) => (
            <a key={item.href} href={item.href} className="t-body nav-link">
              {item.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-nav t-button"
          >
            Order on WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
