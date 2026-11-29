import "./custom-made-bedding.css";

export default function CustomMadeBedding() {
  return (
    <section className="sova-custom-made">
      <div className="sova-custom-content">
        <div className="sova-custom-eyebrow">OUR SEWING WORKSHOP</div>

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

        <a href="#custom-order" className="sova-custom-button">
          Create a Custom Order
          <span>→</span>
        </a>
      </div>

      <div className="sova-custom-image">
        <img
          src="/images/hero/custom-made-bedding.jpg"
          alt="SOVA custom-made luxury bedding and embroidery workshop"
        />
      </div>
    </section>
  );
}
