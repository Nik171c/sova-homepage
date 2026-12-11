import { useMemo, useState } from "react";
import {
  SlidersHorizontal,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  X,
} from "lucide-react";

import "./bedding-catalog-page.css";

type Material =
  | "Egyptian Cotton"
  | "SUPIMA® Cotton"
  | "European Linen"
  | "Silk";

type Product = {
  id: number;
  name: string;
  material: Material;
  price: number;
  image: string;
  color: string;
  label?: string;
};

const materials: {
  name: Material;
  image: string;
  description: string;
}[] = [
  {
    name: "Egyptian Cotton",
    image: "/images/materials/material-egyptian-cotton.jpg",
    description: "Exceptional softness and refined luxury.",
  },
  {
    name: "SUPIMA® Cotton",
    image: "/images/materials/material-supima-cotton.jpg",
    description: "Premium comfort and lasting durability.",
  },
  {
    name: "European Linen",
    image: "/images/materials/material-european-linen.jpg",
    description: "Natural texture and breathable comfort.",
  },
  {
    name: "Silk",
    image: "/images/materials/material-silk.jpg",
    description: "Exceptional smoothness and elegance.",
  },
];

const products: Product[] = [
  {
    id: 1,
    name: "Botanical Green Bedding Set",
    material: "Egyptian Cotton",
    price: 2490,
    image: "/images/products/set-1.jpg",
    color: "#84906a",
    label: "BESTSELLER",
  },
  {
    id: 2,
    name: "Classic White Luxury Bedding Set",
    material: "Egyptian Cotton",
    price: 2490,
    image: "/images/products/set-2.jpg",
    color: "#e9e0d4",
  },
  {
    id: 3,
    name: "Geometric Cotton Bedding Set",
    material: "Egyptian Cotton",
    price: 2690,
    image: "/images/products/set-3.jpg",
    color: "#87936b",
  },
  {
    id: 4,
    name: "Blue Floral Premium Bedding Set",
    material: "SUPIMA® Cotton",
    price: 2690,
    image: "/images/products/set-4.jpg",
    color: "#d6c1a9",
    label: "NEW ARRIVAL",
  },
  {
    id: 5,
    name: "Botanical Floral Bedding Set",
    material: "SUPIMA® Cotton",
    price: 2490,
    image: "/images/products/bedding-set.jpg",
    color: "#a0b1bd",
  },
  {
    id: 6,
    name: "Sateen Cotton Bedding Set",
    material: "SUPIMA® Cotton",
    price: 2690,
    image: "/images/products/set-4.jpg",
    color: "#e9dfd2",
  },
  {
    id: 7,
    name: "Striped Linen Bedding Set",
    material: "European Linen",
    price: 2690,
    image: "/images/products/bedding-set.jpg",
    color: "#a4b1b6",
  },
  // {
  //   id: 8,
  //   name: "Natural Linen Bedding Set",
  //   material: "European Linen",
  //   price: 2990,
  //   image: "/images/bedding-linen-02.jpg",
  //   color: "#c6ad91",
  // },
  // {
  //   id: 9,
  //   name: "Soft Linen Bedding Set",
  //   material: "European Linen",
  //   price: 2890,
  //   image: "/images/bedding-linen-03.jpg",
  //   color: "#b4a28b",
  // },
  // {
  //   id: 10,
  //   name: "Silk Blend Luxury Bedding Set",
  //   material: "Silk",
  //   price: 2990,
  //   image: "/images/bedding-silk-01.jpg",
  //   color: "#87916d",
  //   label: "EXCLUSIVE",
  // },
  // {
  //   id: 11,
  //   name: "Pure Silk Bedding Set",
  //   material: "Silk",
  //   price: 3990,
  //   image: "/images/bedding-silk-02.jpg",
  //   color: "#e5d5bd",
  // },
  // {
  //   id: 12,
  //   name: "Luxury Silk Collection",
  //   material: "Silk",
  //   price: 4290,
  //   image: "/images/bedding-silk-03.jpg",
  //   color: "#a4b4c0",
  // },
];

const campaignImage = "/images/card/aura-bedding-as-art.jpg";

const materialContent: Record<Material, { title: string; text: string }> = {
  "Egyptian Cotton": {
    title: "The Art of Egyptian Cotton",
    text: "Discover exceptional softness, refined texture and timeless elegance. Carefully selected Egyptian cotton creates an elevated sleeping experience for hotels and private retreats.",
  },
  "SUPIMA® Cotton": {
    title: "The Art of SUPIMA® Cotton",
    text: "Experience premium extra-long staple cotton, remarkable softness and lasting durability. A sophisticated choice for exceptional comfort and everyday luxury.",
  },
  "European Linen": {
    title: "The Art of European Linen",
    text: "Natural breathability, beautiful texture and effortless elegance. European linen creates a relaxed atmosphere and lasting comfort in every bedroom.",
  },
  Silk: {
    title: "The Art of Silk",
    text: "Discover the delicate smoothness and natural elegance of silk. An exclusive material that brings a refined touch to luxury bedrooms.",
  },
};

function ProductCard({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  return (
    <article className={`product-card ${className}`}>
      <a href={`/products/${product.id}`} className="product-image-link">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />

        {product.label && (
          <span className="product-label">{product.label}</span>
        )}
      </a>

      <div className="product-information">
        <span
          className="product-color"
          style={{ backgroundColor: product.color }}
        />

        <a href={`/products/${product.id}`} className="product-name">
          {product.name}
        </a>

        <p className="product-price">
          From <strong>NOK {product.price.toLocaleString("en-US")}</strong>
        </p>
      </div>
    </article>
  );
}

export default function BeddingCatalogPage() {
  const [selectedMaterial, setSelectedMaterial] = useState<Material | "All">(
    "All",
  );

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");
  const [page, setPage] = useState(1);

  const filteredProducts = useMemo(() => {
    const result =
      selectedMaterial === "All"
        ? [...products]
        : products.filter((product) => product.material === selectedMaterial);

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [selectedMaterial, sortBy]);

  const handleMaterialChange = (material: Material | "All") => {
    setSelectedMaterial(material);
    setPage(1);
    setFiltersOpen(false);
  };

  const selectedContent =
    selectedMaterial === "All"
      ? {
          title: "Premium Natural Fibers for Hotels and Cabins",
          text: "Expertly crafted from Egyptian Cotton, SUPIMA® Cotton, European Linen and Silk, our bedding delivers exceptional softness, breathability and long-lasting comfort.",
        }
      : materialContent[selectedMaterial];

  // Layout slots (mockup 5):
  //   [intro]     [product 1] [campaign]
  //   [product 2] [product 3] [campaign]
  //   [product 4] [product 5] [product 6] ...
  const [productOne, productTwo, productThree, ...restProducts] =
    filteredProducts;

  const introCard = (
    <article className="material-intro-card">
      <span className="eyebrow">THE ART OF MATERIALS</span>

      <h2>{selectedContent.title}</h2>

      <p>{selectedContent.text}</p>

      <a href="/materials" className="explore-materials">
        Explore the Materials
        <ArrowRight size={16} />
      </a>
    </article>
  );

  return (
    <>
      {/* Shared homepage header: do not create a second header */}

      <main className="bedding-catalog">
        {/* BREADCRUMB */}
        <div className="catalog-breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <a href="/bedding">Bedding</a>
          <span>/</span>
          <span>All Bedding Sets</span>
        </div>

        {/* PAGE TITLE */}
        <section className="catalog-heading">
          <h1>All Bedding Sets</h1>
          <p>Premium bedding for hotels, hytter and private retreats.</p>
        </section>

        {/* MATERIAL FILTER CARDS */}
        <section className="material-filter-section">
          <div className="material-filter-grid">
            {materials.map((material) => (
              <button
                key={material.name}
                type="button"
                className={`material-filter-card ${
                  selectedMaterial === material.name ? "active" : ""
                }`}
                onClick={() => handleMaterialChange(material.name)}
                aria-pressed={selectedMaterial === material.name}
              >
                <img src={material.image} alt={material.name} />

                <span className="material-filter-overlay" />

                <span className="material-filter-name">{material.name}</span>
              </button>
            ))}
          </div>

          {selectedMaterial !== "All" && (
            <button
              className="clear-material-filter"
              onClick={() => handleMaterialChange("All")}
            >
              <X size={14} />
              View all materials
            </button>
          )}
        </section>

        {/* FILTER AND SORT BAR */}
        <section className="catalog-toolbar">
          <div className="toolbar-right">
            <div className="filter-dropdown-wrapper">
              <button
                className={`filter-trigger ${filtersOpen ? "active" : ""}`}
                onClick={() => setFiltersOpen(!filtersOpen)}
                aria-expanded={filtersOpen}
              >
                <SlidersHorizontal size={17} />
                <span>Filters</span>
                <ChevronDown size={14} />
              </button>

              {filtersOpen && (
                <div className="filter-dropdown">
                  <div className="filter-dropdown-header">
                    <h3>Filter by material</h3>
                    <button
                      onClick={() => setFiltersOpen(false)}
                      aria-label="Close filters"
                    >
                      <X size={17} />
                    </button>
                  </div>

                  <button
                    className={
                      selectedMaterial === "All"
                        ? "filter-option selected"
                        : "filter-option"
                    }
                    onClick={() => handleMaterialChange("All")}
                  >
                    All materials
                    {selectedMaterial === "All" && " ✓"}
                  </button>

                  {materials.map((material) => (
                    <button
                      key={material.name}
                      className={
                        selectedMaterial === material.name
                          ? "filter-option selected"
                          : "filter-option"
                      }
                      onClick={() => handleMaterialChange(material.name)}
                    >
                      {material.name}
                      {selectedMaterial === material.name && " ✓"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="toolbar-divider" />

            <label className="sort-control">
              <span>Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
              <ChevronDown size={13} />
            </label>
          </div>
        </section>

        {/* PRODUCT CATALOG */}
        {selectedMaterial === "All" ? (
          <section className="catalog-products aura-editorial-grid">
            {/* TOP EDITORIAL BLOCK */}
            <div className="aura-editorial-top">
              <div className="aura-slot-intro">{introCard}</div>

              {productOne && (
                <ProductCard product={productOne} className="aura-slot-one" />
              )}
              {productTwo && (
                <ProductCard product={productTwo} className="aura-slot-two" />
              )}
              {productThree && (
                <ProductCard
                  product={productThree}
                  className="aura-slot-three"
                />
              )}

              {/* AURA CAMPAIGN — spans two rows on the right */}
              <article className="aura-campaign-card">
                <img
                  src={campaignImage}
                  alt="AURA — Bedding as Art"
                  className="aura-campaign-image"
                />
              </article>
            </div>

            {restProducts.length > 0 && (
              <>
                <div className="aura-editorial-divider" />

                {/* BOTTOM — NORMAL 3-COLUMN PRODUCT GRID */}
                <div className="aura-bottom-products">
                  {restProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            )}
          </section>
        ) : (
          /* FILTERED — INTRO + NORMAL GRID */
          <section className="catalog-products is-filtered">
            <div className="filtered-intro">{introCard}</div>

            <div className="filtered-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* PAGINATION */}
        {selectedMaterial === "All" && (
          <nav className="catalog-pagination">
            <button
              aria-label="Previous page"
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
            >
              <ChevronLeft size={18} />
            </button>

            {[1, 2, 3, 4].map((number) => (
              <button
                key={number}
                className={page === number ? "current" : ""}
                onClick={() => setPage(number)}
              >
                {number}
              </button>
            ))}

            <button
              aria-label="Next page"
              onClick={() => setPage(Math.min(4, page + 1))}
              disabled={page === 4}
            >
              <ChevronRight size={18} />
            </button>
          </nav>
        )}

        {/* RECENTLY VIEWED */}
        <section className="recently-viewed">
          <div className="section-heading">
            <h2>Recently Viewed</h2>

            <div className="recent-navigation">
              <button aria-label="Previous products">
                <ChevronLeft size={17} />
              </button>
              <button aria-label="Next products">
                <ChevronRight size={17} />
              </button>
            </div>
          </div>

          <div className="recent-products">
            {[
              "/images/card/recent-bedding-01.jpg",
              "/images/card/recent-bedding-02.jpg",
              "/images/card/recent-bedding-03.jpg",
              "/images/card/recent-bedding-04.jpg",
              "/images/card/recent-bedding-05.jpg",
            ].map((image, index) => (
              <div className="recent-product" key={image}>
                <img
                  src={image}
                  alt={`Recently viewed bedding ${index + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="catalog-faq">
          <div className="faq-intro">
            <span className="eyebrow">FAQ</span>
            <h2>Frequently Asked Questions</h2>
            <p>
              Find answers to the most common questions about our bedding,
              materials, care and orders.
            </p>
            <a href="/faq" className="faq-link">
              View all questions <ArrowRight size={15} />
            </a>
          </div>

          <div className="faq-list">
            {[
              "What materials are used in AURA bedding?",
              "How do I care for the bedding sets?",
              "Are they suitable for hotel and professional use?",
              "Can I order a custom size?",
              "Is it possible to get fabric samples?",
              "How quickly will my order be processed?",
            ].map((question) => (
              <details key={question} className="faq-item">
                <summary>
                  {question}
                  <span>+</span>
                </summary>
                <p>
                  Contact our textile specialists for more information about
                  AURA products and services.
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* HELP BANNER */}
        <section className="catalog-help-banner">
          <h2>Need Help Choosing?</h2>

          <p>
            Our textile specialists are here to help you find the perfect
            bedding solution for your project.
          </p>

          <a href="/contact">
            GET IN TOUCH <ArrowRight size={15} />
          </a>
        </section>
      </main>

      {/* Shared homepage footer: do not create a second footer */}
    </>
  );
}
