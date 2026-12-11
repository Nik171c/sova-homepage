import "./hero-section.css";

export default function HeroSection() {
  return (
    <section className="aura-hero">
      {/* BACKGROUND */}
      <img
        src="/images/hero/winter_3.jpg"
        alt="Snowy Norwegian mountains and luxury bedding"
        className="aura-hero-background"
      />

      {/* OVERLAY */}
      <div className="aura-hero-overlay"></div>

      {/* HERO CONTENT */}
      <div className="aura-hero-content">
        <p className="aura-hero-eyebrow">THE ART OF</p>

        <h1>
          EXCEPTIONAL
          <br />
          REST
        </h1>

        <div className="aura-hero-gold-line"></div>

        <p className="aura-hero-description">
          Premium bedding solutions
          <br />
          for boutique hotels and exclusive
          <br />
          hytt er in Norway and beyond.
        </p>

        <a href="/about" className="aura-hero-cta">
          <span>DISCOVER AURA</span>

          <span className="aura-hero-arrow">→</span>
        </a>
      </div>
    </section>
  );
}
