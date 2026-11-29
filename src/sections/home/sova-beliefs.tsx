import "./sova-beliefs.css";

export default function SovaBeliefs() {
  return (
    <section className="sova-beliefs" id="beliefs">
      {/* TEXT */}
      <div className="sova-beliefs-content">
        <div className="sova-beliefs-eyebrow">
          <span>OUR BELIEFS</span>
          <div className="sova-beliefs-line"></div>
        </div>

        <h2>
          Luxury that
          <br />
          cares for tomorrow.
        </h2>

        <p>
          We believe that true comfort should not come at the expense of nature.
          For SOVA, luxury is natural materials, a conscious choice, lasting
          quality, and respect for the world we live in.
        </p>

        <p>
          We choose materials, value craftsmanship, and create textiles that are
          meant to be kept for years. Because things made with care should be
          beautiful and meaningful — beyond bedtime.
        </p>

        <a href="#sustainability" className="sova-beliefs-button">
          <span>Learn more about our values</span>
          <span className="sova-beliefs-arrow">→</span>
        </a>
      </div>

      {/* IMAGE */}
      <div className="sova-beliefs-image">
        <img
          src="/images/hero/sova-beliefs.jpg"
          alt="SOVA natural bedding surrounded by cotton fields and nature"
        />
      </div>
    </section>
  );
}
