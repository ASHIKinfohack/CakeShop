import React from "react";
import { WHATSAPP_URL } from "../data/content.js";
import { WhatsAppIcon } from "./Icons.jsx";

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Chat to Order on WhatsApp"
    >
      <WhatsAppIcon />
      <span className="t-button">Chat to Order</span>
    </a>
  );
}
