import React from "react";
import { CUSTOM_ORDER_STEPS } from "../data/content.js";

export function CustomOrders() {
  return (
    <section id="custom-orders" className="custom-orders">
      <div className="custom-orders__inner">
        <p className="t-label">A LITTLE IMAGINATION. A LOT OF LOVE.</p>
        <h2 className="t-heading custom-orders__heading">
          Your occasion. Your cake. Uniquely yours.
        </h2>

        <div className="steps-grid">
          {CUSTOM_ORDER_STEPS.map((step) => (
            <div key={step.number} className="step-card">
              <span className="t-label">{step.number}</span>
              <h3 className="t-card-title step-card__title">{step.title}</h3>
              <p className="t-body step-card__desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
