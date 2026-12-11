import "./aura-beliefs.css";

export default function AuraBeliefs() {
  return (
    <section className="aura-beliefs" id="beliefs">
      {/* TEXT */}
      <div className="aura-beliefs-content">
        <div className="aura-beliefs-eyebrow">
          <span>OUR BELIEFS</span>
          <div className="aura-beliefs-line"></div>
        </div>

        <h2>
          Luxury that
          <br />
          cares for tomorrow.
        </h2>

        <p>
          We believe that true comfort should not come at the expense of nature.
          For AURA, luxury is natural materials, a conscious choice, lasting
          quality, and respect for the world we live in.
        </p>

        <p>
          We choose materials, value craftsmanship, and create textiles that are
          meant to be kept for years. Because things made with care should be
          beautiful and meaningful — beyond bedtime.
        </p>

        <a href="#sustainability" className="aura-beliefs-button">
          <span>Learn more about our values</span>
          <span className="aura-beliefs-arrow">→</span>
        </a>
      </div>

      {/* IMAGE */}
      <div className="aura-beliefs-image">
        <img
          src="/images/hero/aura-beliefs.jpg"
          alt="aura natural bedding surrounded by cotton fields and nature"
        />
      </div>
    </section>
  );
}
