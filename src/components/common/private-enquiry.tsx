import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import "./private-enquiry.css";

const products = [
  {
    id: 1,
    name: "Bedding Set 03",
    description: "Bed linen set",
    material: "Cotton sateen, 300 TC",
    image: "/images/products/bed-3.jpg",
  },
  {
    id: 2,
    name: "Bedding Set 02",
    description: "Bed linen set",
    material: "Cotton sateen, 300 TC",
    image: "/images/products/bed-2.jpg",
  },
  {
    id: 3,
    name: "Bedding Set 01",
    description: "Bed linen set",
    material: "Cotton sateen, 300 TC",
    image: "/images/products/bed-1.jpg",
  },
  {
    id: 4,
    name: "Bedding Set 04",
    description: "Bed linen set",
    material: "Cotton sateen, 300 TC",
    image: "/images/products/bed-4.jpg",
  },
];

const sizes = ["200 × 220 cm", "210 × 240 cm", "240 × 260 cm", "Custom size"];

type ProductSize =
  | {
      type: "standard";
      size: string;
    }
  | {
      type: "custom";
      width: string;
      length: string;
    };

type SizeSelectorProps = {
  value: ProductSize;
  onChange: (value: ProductSize) => void;
};

function SizeSelector({ value, onChange }: SizeSelectorProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`size-selector ${open ? "is-open" : ""}`}>
      <label className="field-label">Size</label>

      <button
        className="size-trigger"
        type="button"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{value.type === "custom" ? "Custom size" : value.size}</span>

        <span className={`chevron ${open ? "rotated" : ""}`}>⌄</span>
      </button>

      {open && (
        <div className="size-dropdown">
          {sizes.map((size) => {
            const isCustom = size === "Custom size";

            const selected = isCustom
              ? value.type === "custom"
              : value.type === "standard" && value.size === size;

            return (
              <button
                key={size}
                type="button"
                className={`size-option ${selected ? "selected" : ""}`}
                onClick={() => {
                  if (isCustom) {
                    onChange({
                      type: "custom",
                      width: value.type === "custom" ? value.width : "",
                      length: value.type === "custom" ? value.length : "",
                    });
                  } else {
                    onChange({
                      type: "standard",
                      size,
                    });
                  }
                }}
              >
                <span className="radio-circle">{selected && <span />}</span>

                <span>{size}</span>
              </button>
            );
          })}

          {value.type === "custom" && (
            <div className="custom-size-fields">
              <div className="custom-size-field">
                <label>Width</label>

                <input
                  type="number"
                  min="1"
                  placeholder="Width"
                  value={value.width}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      width: e.target.value,
                    })
                  }
                />
              </div>

              <span className="size-multiply">×</span>

              <div className="custom-size-field">
                <label>Length</label>

                <input
                  type="number"
                  min="1"
                  placeholder="Length"
                  value={value.length}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      length: e.target.value,
                    })
                  }
                />
              </div>

              <span className="cm-label">cm</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function PrivateEnquiry() {
  const [open, setOpen] = useState(false);

  const [selected, setSelected] = useState<number[]>([3]);

  const [quantities, setQuantities] = useState<Record<number, number | string>>(
    {
      1: 20,
      2: 30,
      3: 70,
      4: 10,
    },
  );

  const [productSizes, setProductSizes] = useState<Record<number, ProductSize>>(
    {
      1: {
        type: "standard",
        size: "210 × 240 cm",
      },
      2: {
        type: "standard",
        size: "200 × 220 cm",
      },
      3: {
        type: "standard",
        size: "210 × 240 cm",
      },
      4: {
        type: "standard",
        size: "240 × 260 cm",
      },
    },
  );

  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [logo, setLogo] = useState<File | null>(null);
  const [comment, setComment] = useState("");

  const totalSets = selected.reduce(
    (sum, id) => sum + Number(quantities[id] || 0),
    0,
  );

  useEffect(() => {
    if (!open) return;

    const handleEscape = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const toggleProduct = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const updateQuantity = (id: number, value: string) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const updateSize = (id: number, value: ProductSize) => {
    setProductSizes((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const enquiry = {
      company,
      email,
      logo: logo?.name || null,
      comment,

      products: products
        .filter((product) => selected.includes(product.id))
        .map((product) => ({
          ...product,
          quantity: quantities[product.id],
          size: productSizes[product.id],
        })),
    };

    console.log("AURA enquiry:", enquiry);

    alert("Your enquiry is ready to be submitted.");

    // Connect this function to your backend or email service.
  };

  return (
    <>
      <button className="private-enquiry-button" onClick={() => setOpen(true)}>
        PRIVATE ENQUIRY
      </button>

      {open && (
        <div
          className="enquiry-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setOpen(false);
            }
          }}
        >
          <div className="enquiry-modal">
            <header className="enquiry-header">
              <div className="aura-brand">
                <div className="aura-logo">
                  AURA<sup>®</sup>
                </div>

                <div className="aura-subtitle">
                  TEXTILE & MACRAMÉ
                  <br />
                  STUDIO
                </div>
              </div>

              <div className="enquiry-heading">
                <h2>Request a Commercial Offer</h2>

                <p>
                  For Hotels & Hytter · Custom Sizes · Personalisation · B2B
                  Terms
                </p>
              </div>

              <button className="ai-enquiry-button" type="button">
                ✦ AI-Powered Enquiry
              </button>

              <button
                className="modal-close"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
            </header>

            <div className="enquiry-layout">
              <main className="enquiry-main">
                <section className="products-section">
                  <div className="section-title-row">
                    <div className="section-title">
                      <span className="step-number">1</span>

                      <h3>Select Products & Quantities</h3>
                    </div>

                    <a className="collection-link" href="/collection">
                      Explore Collection →
                    </a>
                  </div>

                  <div className="products-list">
                    {products.map((product) => {
                      const isSelected = selected.includes(product.id);

                      return (
                        <div
                          className={`product-row ${
                            isSelected ? "active-product" : ""
                          }`}
                          key={product.id}
                        >
                          <input
                            className="product-checkbox"
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleProduct(product.id)}
                          />

                          <img
                            className="product-image"
                            src={product.image}
                            alt={product.name}
                          />

                          <div className="product-info">
                            <h4>{product.name}</h4>
                            <p>{product.description}</p>
                            <p>{product.material}</p>
                          </div>

                          <div className="product-size">
                            <SizeSelector
                              value={productSizes[product.id]}
                              onChange={(value) =>
                                updateSize(product.id, value)
                              }
                            />
                          </div>

                          <div className="product-quantity">
                            <label className="field-label">Qty</label>

                            <input
                              type="number"
                              min="1"
                              value={quantities[product.id]}
                              onChange={(e) =>
                                updateQuantity(product.id, e.target.value)
                              }
                            />
                          </div>

                          <button
                            className="product-more"
                            type="button"
                            aria-label="More options"
                          >
                            ⋯
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  <div className="products-footer">
                    <button className="add-product-button" type="button">
                      <span>＋</span>
                      Add Another Bedding Set
                    </button>

                    <div className="order-total">
                      <span className="stack-icon">▱</span>
                      <span>Total:</span>

                      <strong>{selected.length} product</strong>

                      <span>·</span>

                      <strong className="total-sets">{totalSets} sets</strong>
                    </div>
                  </div>
                </section>

                <form className="enquiry-form" onSubmit={handleSubmit}>
                  <section className="details-section">
                    <h3>
                      <span className="section-icon">♙</span>
                      Your Details & Personalisation
                    </h3>

                    <div className="details-grid">
                      <div className="form-field">
                        <label>
                          Company / Property <span>*</span>
                        </label>

                        <input
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Hotel / Property name"
                        />
                      </div>

                      <div className="form-field">
                        <label>
                          Email <span>*</span>
                        </label>

                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                        />
                      </div>

                      <div className="logo-upload">
                        <label>Logo & Personalisation</label>

                        <label className="upload-button">
                          <input
                            type="file"
                            accept=".svg,.png,.jpg,.jpeg,.pdf"
                            onChange={(e) =>
                              setLogo(e.target.files?.[0] || null)
                            }
                          />

                          {logo ? (
                            <span>✓ {logo.name}</span>
                          ) : (
                            <span>＋ Upload Logo</span>
                          )}
                        </label>
                      </div>
                    </div>
                  </section>

                  <section className="comment-section">
                    <h3>
                      <span className="section-icon">▱</span>
                      Your Comment
                      <span className="optional">(optional)</span>
                    </h3>

                    <textarea
                      maxLength={300}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Tell us about your requirements, delivery date, colour preferences or personalisation..."
                    />

                    <div className="character-count">
                      {comment.length} / 300
                    </div>
                  </section>

                  <footer className="enquiry-footer">
                    <button type="button" className="save-draft-button">
                      ♧ Save Draft
                    </button>

                    <button type="submit" className="send-enquiry-button">
                      <span>➤</span>
                      Send Enquiry
                    </button>
                  </footer>
                </form>
              </main>

              <aside className="ai-sidebar">
                <div className="ai-sidebar-heading">
                  <span className="ai-sparkle">✦</span>
                  <h2>AURA AI Suite</h2>
                </div>

                <p className="ai-sidebar-intro">
                  Smart tools to create your perfect bedding set
                </p>

                <div className="ai-tool">
                  <div className="ai-tool-image">
                    <img src="/images/ai-room-preview.jpg" alt="" />
                  </div>

                  <div className="ai-tool-content">
                    <h3>
                      AI Room Preview <span>AI</span>
                    </h3>

                    <p>
                      See how the selected bedding set looks in your own room.
                    </p>

                    <button type="button">Try Now →</button>
                  </div>
                </div>

                <div className="ai-tool">
                  <div className="ai-tool-image">
                    <img src="/images/ai-style.jpg" alt="" />
                  </div>

                  <div className="ai-tool-content">
                    <h3>
                      AI Style Assistant <span>AI</span>
                    </h3>

                    <p>
                      Get colour and style recommendations for your hotel or
                      hytte.
                    </p>

                    <button type="button">Get Suggestions →</button>
                  </div>
                </div>

                <div className="ai-tool">
                  <div className="ai-tool-image">
                    <img src="/images/ai-size.jpg" alt="" />
                  </div>

                  <div className="ai-tool-content">
                    <h3>
                      AI Size Assistant <span>AI</span>
                    </h3>

                    <p>
                      Find the right sizes or create custom sizes with guidance.
                    </p>

                    <button type="button">Calculate Sizes →</button>
                  </div>
                </div>

                <div className="ai-tool">
                  <div className="ai-tool-image logo-preview">
                    {logo ? <span>{logo.name}</span> : <span>AURA</span>}
                  </div>

                  <div className="ai-tool-content">
                    <h3>
                      Logo Preview <span>AI</span>
                    </h3>

                    <p>
                      Upload your logo and see it on the selected bedding set.
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        document
                          .querySelector<HTMLInputElement>(
                            ".upload-button input",
                          )
                          ?.click()
                      }
                    >
                      Upload & Preview →
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
