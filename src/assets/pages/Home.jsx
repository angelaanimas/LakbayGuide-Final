// Home.jsx

import Hero from "../components/Hero.jsx";
import TransportDivider from "../components/TransportDivider.jsx";
import Featured from "../components/Featured.jsx";
import Sponsors from "../components/Sponsors.jsx";
import Features from "../components/Features.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Pricing from "../components/Pricing.jsx";
import CTA from "../components/CTA.jsx";

import Footer from "./home/Footer.jsx";

export default function Home() {
  return (
    <div className="home-page">

      {/* HERO */}
      <div className="pop">
        <Hero />
      </div>

      {/* HERO TRANSITION */}
      <div className="hero-accent"></div>

      {/* TRANSPORT DIVIDER */}
      <div className="pop delay-1">
        <TransportDivider />
      </div>

      {/* FEATURED DESTINATIONS */}
      <div className="pop delay-2">
        <Featured />
      </div>

      {/* SPONSORS */}
      <div className="pop delay-3">
        <Sponsors />
      </div>

      {/* FEATURES */}
      <div className="pop delay-1">
        <Features />
      </div>

      {/* TESTIMONIALS */}
      <div className="pop delay-2">
        <Testimonials />
      </div>

      {/* PRICING */}
      <div className="pop delay-3">
        <Pricing />
      </div>

      {/* CTA */}
      <div className="pop delay-1">
        <CTA />
      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}