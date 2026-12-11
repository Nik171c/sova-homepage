import "./hospitality-cards.css";

export default function HospitalityCards() {
  return (
    <section className="collections-section">
      <div className="collections-grid">
        {/* HOTEL */}
        <article className="collection-card">
          <div className="collection-content">
            <span className="collection-label">HOTEL</span>

            <h2>
              Premium collections
              <br />
              for a higher standard
              <br />
              of hospitality.
            </h2>

            <p>
              Thoughtfully crafted bedding that combines exceptional comfort,
              durable quality and a refined guest experience.
            </p>

            <a href="/hotel" className="collection-link">
              Explore the hotel collection <span>→</span>
            </a>
          </div>

          <div className="collection-image">
            <img
              src="/images/hero/hotel-bedding.jpg"
              alt="aura Hotel collection"
            />
          </div>
        </article>

        {/* HYTTER */}
        <article className="collection-card">
          <div className="collection-content">
            <span className="collection-label">HYTTER</span>

            <h2>
              Natural materials
              <br />
              for comfort in
              <br />
              nature.
            </h2>

            <p>
              Natural materials, thoughtful details and timeless design bring
              exceptional comfort to cabins and private retreats.
            </p>

            <a href="/hytter" className="collection-link">
              Explore the Hytter collection <span>→</span>
            </a>
          </div>

          <div className="collection-image">
            <img
              src="/images/hero/hytter-bedding.jpg"
              alt="aura Hytter collection"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
