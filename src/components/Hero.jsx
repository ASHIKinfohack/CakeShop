import React from "react";
import { SITE, WHATSAPP_URL } from "../data/content.js";

export function Hero() {
  const { hero } = SITE;

  return (
    <section id="top" className="hero">
      <div className="hero__grid">
        <div className="hero__copy">
          <p className="t-label">{hero.eyebrow}</p>
          <h1 className="t-display">{hero.title}</h1>
          <p className="t-body hero__desc">{hero.description}</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-hero t-button"
          >
            {hero.ctaLabel}
          </a>
          <p className="hero__italic">{hero.italicNote}</p>
        </div>

        <div className="hero__media">
          <img
            src={hero.image}
            alt={hero.imageAlt}
            className="hero__image"
            loading="eager"
          />
        </div>
      </div>

      <div className="hero__footnote">
        <p className="t-label hero__footnote-left">{hero.footnoteLeft}</p>
        <p className="t-body">{hero.footnoteRight}</p>
      </div>
    </section>
  );
}
