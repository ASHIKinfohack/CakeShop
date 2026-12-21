import React from "react";
import { SITE, SIGNATURE_CREATIONS, WHATSAPP_URL } from "../data/content.js";

export function SignatureCreations() {
  const { collectionSection } = SITE;

  return (
    <section id="best-sellers" className="creations">
      <p className="t-label">{collectionSection.eyebrow}</p>

      <div className="creations__header">
        <h2 className="t-heading creations__title">
          {collectionSection.title}
        </h2>
        <p className="t-body creations__subtitle">
          {collectionSection.subtitle}
        </p>
      </div>

      <div className="creations__grid">
        {SIGNATURE_CREATIONS.map((cake) => (
          <article key={cake.id} className="cake-card">
            <div className="cake-card__image-wrap">
              <img
                src={cake.image}
                alt={cake.alt}
                className="cake-card__image"
                loading="lazy"
              />
            </div>

            <div className="cake-card__details">
              <h3 className="t-card-title cake-card__title">{cake.name}</h3>
              <p className="cake-card__desc">{cake.description}</p>
              <div className="cake-card__footer">
                <span className="cake-card__price">{cake.price}</span>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cake-card__inquire"
                >
                  Inquire
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
