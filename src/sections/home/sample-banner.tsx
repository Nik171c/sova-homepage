import "./sample-banner.css";

export default function SampleBanner() {
  return (
    <section className="sova-sample-banner">
      <div className="sova-sample-overlay">
        <div className="sova-sample-container">
          <div className="sova-sample-text">
            <h2>REQUEST A SAMPLE</h2>
            <p>
              Experience the quality of SOVA fabrics and craftsmanship
              <br />
              with a personalized sample set.
            </p>
          </div>

          <a href="#sample-request" className="sova-sample-button">
            ORDER SAMPLE
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
