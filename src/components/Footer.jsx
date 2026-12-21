import React from "react";
import { SITE } from "../data/content.js";

export function Footer() {
  const { footer } = SITE;

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__row">
          <h2 className="t-heading site-footer__brand">{SITE.brandName}</h2>

          <div className="site-footer__col">
            <p className="t-label">{footer.boutiqueLabel}</p>
            <p className="t-body site-footer__text">{footer.address}</p>
          </div>

          <div className="site-footer__col">
            <p className="t-label">{footer.hoursLabel}</p>
            <p className="t-body site-footer__text">{footer.hours}</p>
            <p className="t-body site-footer__text">{footer.handle}</p>
          </div>
        </div>

        <p className="t-body site-footer__text">{footer.notice}</p>
        <p className="t-label">{footer.copyright}</p>
      </div>
    </footer>
  );
}
