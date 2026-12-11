import "./materials-details.css";

const materials = [
  {
    name: "Egyptian Cotton",
    subtitle: "Luxury softness and an elegant look",
    description:
      "Egyptian cotton is known for its exceptional softness, long fibres and refined texture. It creates a smooth, luxurious sleeping experience.",
    benefits: [
      "Exceptionally soft and smooth",
      "Elegant, refined look",
      "Strong, high-quality yarn",
      "Comfort for everyday use",
    ],
    image: "/images/materials/material-egyptian-cotton.jpg",
  },
  {
    name: "SUPIMA® Cotton",
    subtitle: "Premium comfort and durability",
    description:
      "SUPIMA® cotton is an American cotton with extra-long staple fibres. It is known for its softness, durability and excellent quality.",
    benefits: [
      "Premium softness",
      "Long-lasting durability",
      "Smooth surface",
      "Reduced pilling",
    ],
    image: "/images/materials/material-supima-cotton.jpg",
  },
  {
    name: "European Linen",
    subtitle: "Natural freshness and a cosy atmosphere",
    description:
      "European linen offers a natural texture, breathable comfort and a timeless aesthetic, ideal for elegant hotels and private retreats.",
    benefits: [
      "Natural texture",
      "Excellent moisture absorption",
      "Comfort in different temperatures",
      "Distinctive natural appearance",
    ],
    image: "/images/materials/material-european-linen.jpg",
  },
  {
    name: "Silk",
    subtitle: "Exceptional smoothness and a luxurious feel",
    description:
      "Silk is a natural fibre appreciated for its smooth touch, elegant sheen and delicate texture.",
    benefits: [
      "Exceptionally smooth surface",
      "Lightweight and delicate texture",
      "Natural elegance",
      "Exclusive premium feel",
    ],
    image: "/images/materials/material-silk.jpg",
  },
];

export default function MaterialsDetails() {
  return (
    <section id="materials-details" className="materials-details">
      <div className="materials-details-hero">
        <span>THE ART OF MATERIALS</span>

        <h1>
          Premium Natural Fibers
          <br />
          for Hotels and Cabins
        </h1>

        <p>
          We select the finest natural materials to create bedding that delivers
          a deep, restful sleep, an exceptional guest experience and
          long-lasting value for your property.
        </p>
      </div>

      <div className="materials-details-list">
        {materials.map((material, index) => (
          <article className="material-detail-card" key={material.name}>
            <div className="material-detail-image">
              <img src={material.image} alt={material.name} />
            </div>

            <div className="material-detail-content">
              <span className="material-number">MATERIAL 0{index + 1}</span>

              <h2>{material.name}</h2>

              <h3>{material.subtitle}</h3>

              <p>{material.description}</p>
            </div>

            <div className="material-detail-benefits">
              <h4>KEY BENEFITS</h4>

              <ul>
                {material.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="materials-samples">
        <h2>Experience the Materials</h2>

        <p>
          Discover the texture, quality and finishing in person before choosing
          materials for your next project.
        </p>

        <a href="#samples">Request Samples →</a>
      </div>
    </section>
  );
}
