import "./sample-banner.css";

export default function SampleBanner() {
  return (
    <section className="aura-sample-banner">
      <div className="aura-sample-overlay">
        <div className="aura-sample-container">
          <div className="aura-sample-text">
            <h2>REQUEST A SAMPLE</h2>
            <p>
              Experience the quality of AURA fabrics and craftsmanship
              <br />
              with a personalized sample set.
            </p>
          </div>

          <a href="#sample-request" className="aura-sample-button">
            ORDER SAMPLE
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
