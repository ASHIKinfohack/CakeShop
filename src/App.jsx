import React from "react";
import { Navbar } from "./components/Navbar.jsx";
import { Hero } from "./components/Hero.jsx";
import { SignatureCreations } from "./components/SignatureCreations.jsx";
import { CustomOrders } from "./components/CustomOrders.jsx";
import { Reviews } from "./components/Reviews.jsx";
import { Footer } from "./components/Footer.jsx";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp.jsx";

export default function App() {
  return (
    <div className="page-shell">
      <Navbar />
      <main className="page-main">
        <Hero />
        <SignatureCreations />
        <CustomOrders />
        <Reviews />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
