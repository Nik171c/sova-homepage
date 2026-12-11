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
    <section className="aura-collection">
      {/* HEADER */}

      <div className="aura-collection-header">
        <h2>
          Premium bedding solutions for luxury hotels, boutique resorts and
          private retreats.
        </h2>

        <a href="#aura-products">Explore the collection</a>
      </div>

      {/* CAROUSEL */}

      <div className="aura-carousel">
        <button
          className="aura-arrow aura-arrow-left"
          onClick={prevSlide}
          aria-label="Previous collection"
        >
          ←
        </button>

        <div className="aura-carousel-track">
          {categories.map((category, index) => {
            const distance =
              (index - activeIndex + categories.length) % categories.length;

            const position =
              distance <= 2 ? distance : distance - categories.length;

            return (
              <div
                key={category.id}
                className={`aura-carousel-card ${
                  index === activeIndex ? "active" : ""
                }`}
                data-position={position}
                onClick={() => setActiveIndex(index)}
              >
                <img src={category.image} alt={category.name} />

                {index === activeIndex && (
                  <button
                    className="aura-carousel-label"
                    onClick={(e) => {
                      e.stopPropagation();

                      if (category.id === "bedding") {
                        window.location.assign("/collections/bedding");
                      } else {
                        setActiveIndex(index);
                      }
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
          className="aura-arrow aura-arrow-right"
          onClick={nextSlide}
          aria-label="Next collection"
        >
          →
        </button>
      </div>

      {/* PROGRESS */}

      <div className="aura-carousel-progress">
        <div
          className="aura-carousel-progress-active"
          style={{
            width: `${100 / categories.length}%`,
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        />
      </div>

      {/* CATEGORY NAVIGATION */}

      <div className="aura-category-nav">
        {categories.map((category, index) => (
          <button
            key={category.id}
            className={`aura-category-item ${
              activeIndex === index ? "selected" : ""
            }`}
            onClick={() => {
              if (category.id === "bedding") {
                window.location.assign("/collections/bedding");
              } else {
                setActiveIndex(index);
              }
            }}
          >
            <span>{category.name}</span>
            <span className="aura-category-arrow">→</span>
          </button>
        ))}
      </div>

      {/* PRODUCTS */}

      <div className="aura-products" id="aura-products" key={activeCategory.id}>
        <div className="aura-products-heading">
          <h3>{activeCategory.name}</h3>

          <span>Discover the collection</span>
        </div>

        <div className="aura-products-grid">
          {activeCategory.products.map((image, index) => {
            const productCard = (
              <>
                <div className="aura-product-photo">
                  <img
                    src={image}
                    alt={`${activeCategory.name} ${index + 1}`}
                  />
                </div>

                <div className="aura-product-name">
                  {activeCategory.name} {String(index + 1).padStart(2, "0")}
                </div>
              </>
            );

            return (
              <article
                className="aura-product-card"
                key={`${activeCategory.id}-${index}`}
                onClick={() => {
                  if (activeCategory.id === "bedding") {
                    window.location.assign("/collections/bedding");
                  }
                }}
                style={{
                  cursor:
                    activeCategory.id === "bedding" ? "pointer" : "default",
                }}
              >
                {productCard}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
