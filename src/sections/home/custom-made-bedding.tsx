import "./custom-made-bedding.css";

export default function CustomMadeBedding() {
  return (
    <section className="aura-custom-made">
      <div className="aura-custom-content">
        <div className="aura-custom-eyebrow">OUR SEWING WORKSHOP</div>

        <h2>
          Custom-Made
          <br />
          Bedding
        </h2>

        <p>
          In our sewing workshop, we create premium bedding with exceptional
          attention to every detail and impeccable quality.
        </p>

        <p>
          We offer embroidery of logos, initials, and decorative elements.
          Tailored solutions for sizes, fabrics, finishes, and set
          configurations — all designed to meet your specific preferences and
          standards.
        </p>

        <a href="#custom-order" className="aura-custom-button">
          Create a Custom Order
          <span>→</span>
        </a>
      </div>

      <div className="aura-custom-image">
        <img
          src="/images/hero/custom-made-bedding.jpg"
          alt="aura custom-made luxury bedding and embroidery workshop"
        />
      </div>
    </section>
  );
}
