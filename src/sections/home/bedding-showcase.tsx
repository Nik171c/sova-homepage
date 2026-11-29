import { useState } from "react";
import "./bedding-showcase.css";

const categories = [
  {
    id: "bed-runner",
    name: "Bed Runner",
    image: "/images/products/bed-runner.jpg",
    products: [
      "/images/products/bed-1.jpg",
      "/images/products/bed-2.jpg",
      "/images/products/bed-3.jpg",
      "/images/products/bed-4.jpg",
    ],
  },
  {
    id: "duvet",
    name: "Duvet Cover",
    image: "/images/products/duvet-cover.jpg",
    products: [
      "/images/products/duvet-1.jpg",
      "/images/products/duvet-2.jpg",
      "/images/products/duvet-3.jpg",
      "/images/products/duvet-4.jpg",
    ],
  },
  {
    id: "bedding",
    name: "Bedding Set",
    image: "/images/products/bedding-set.jpg",
    products: [
      "/images/products/set-1.jpg",
      "/images/products/set-2.jpg",
      "/images/products/set-3.jpg",
      "/images/products/set-4.jpg",
    ],
  },
  {
    id: "pillows",
    name: "Pillows",
    image: "/images/products/pillows.jpg",
    products: [
      "/images/products/pillow-1.jpg",
      "/images/products/pillow-2.jpg",
      "/images/products/pillow-3.jpg",
      "/images/products/pillow-4.jpg",
    ],
  },
  {
    id: "bedskirt",
    name: "Bed Skirt",
    image: "/images/products/bed-skirt.jpg",
    products: [
      "/images/products/skirt-1.jpg",
      "/images/products/skirt-2.jpg",
      "/images/products/skirt-3.jpg",
      "/images/products/skirt-4.jpg",
    ],
  },
];

export default function BeddingShowcase() {
  const [activeIndex, setActiveIndex] = useState(2);

  const activeCategory = categories[activeIndex];

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? categories.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === categories.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="sova-collection">
      {/* HEADER */}

      <div className="sova-collection-header">
        <h2>
          Premium bedding solutions for luxury hotels, boutique resorts and
          private retreats.
        </h2>

        <a href="#sova-products">Explore the collection</a>
      </div>

      {/* CAROUSEL */}

      <div className="sova-carousel">
        <button
          className="sova-arrow sova-arrow-left"
          onClick={prevSlide}
          aria-label="Previous collection"
        >
          ←
        </button>

        <div className="sova-carousel-track">
          {categories.map((category, index) => {
            const distance =
              (index - activeIndex + categories.length) % categories.length;

            const position =
              distance <= 2 ? distance : distance - categories.length;

            return (
              <div
                key={category.id}
                className={`sova-carousel-card ${
                  index === activeIndex ? "active" : ""
                }`}
                data-position={position}
                onClick={() => setActiveIndex(index)}
              >
                <img src={category.image} alt={category.name} />

                {index === activeIndex && (
                  <button
                    className="sova-carousel-label"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex(index);
                    }}
                  >
                    {category.name}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <button
          className="sova-arrow sova-arrow-right"
          onClick={nextSlide}
          aria-label="Next collection"
        >
          →
        </button>
      </div>

      {/* PROGRESS */}

      <div className="sova-carousel-progress">
        <div
          className="sova-carousel-progress-active"
          style={{
            width: `${100 / categories.length}%`,
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        />
      </div>

      {/* CATEGORY NAVIGATION */}

      <div className="sova-category-nav">
        {categories.map((category, index) => (
          <button
            key={category.id}
            className={`sova-category-item ${
              activeIndex === index ? "selected" : ""
            }`}
            onClick={() => setActiveIndex(index)}
          >
            <span>{category.name}</span>
            <span className="sova-category-arrow">→</span>
          </button>
        ))}
      </div>

      {/* PRODUCTS */}

      <div className="sova-products" id="sova-products" key={activeCategory.id}>
        <div className="sova-products-heading">
          <h3>{activeCategory.name}</h3>

          <span>Discover the collection</span>
        </div>

        <div className="sova-products-grid">
          {activeCategory.products.map((image, index) => (
            <article
              className="sova-product-card"
              key={`${activeCategory.id}-${index}`}
            >
              <div className="sova-product-photo">
                <img src={image} alt={`${activeCategory.name} ${index + 1}`} />
              </div>

              <div className="sova-product-name">
                {activeCategory.name} {String(index + 1).padStart(2, "0")}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
