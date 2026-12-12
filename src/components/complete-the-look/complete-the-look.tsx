import { useRef, useState } from "react";
import ProductHotspotButton from "../common/product-hotspot-button";

import {
  Plus,
  Minus,
  X,
  ShoppingBag,
  ArrowRight,
  Upload,
  Search,
  Sparkles,
} from "lucide-react";
import "./complete-the-look.css";

/* =========================================
   PRODUCT DATA
========================================= */

const mainProduct = {
  id: "bedding-set",
  name: "Botanical Blue Bedding Set",
  price: 2490,
  image: "/images/products/bed-1.jpg",
};

const extraProducts = [
  {
    id: "duvet",
    name: "Duvet Cover",
    price: 1290,
    image: "/images/products/duvet-1.jpg",
  },
  {
    id: "pillowcases",
    name: "Pillowcases",
    price: 590,
    image: "/images/products/pillow-1.jpg",
  },
  {
    id: "bed-runner",
    name: "Bed Runner",
    price: 890,
    image: "/images/products/bed-runner.jpg",
  },
];

const embroideryDesigns = [
  { id: 1, name: "Classic", preview: "A" },
  { id: 2, name: "Monogram", preview: "H.K" },
  { id: 3, name: "Botanical", preview: "✿" },
  { id: 4, name: "Custom", preview: "✧" },
];

const sizes = ["200 × 220 cm", "210 × 240 cm", "240 × 260 cm", "Custom size"];

const colors = [
  { name: "Botanical Blue", value: "#71869b" },
  { name: "Ivory", value: "#eee5d7" },
  { name: "White", value: "#ffffff" },
  { name: "Sand", value: "#c5ae91" },
];

/* =========================================
   TYPES
========================================= */

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

type CompleteTheLookProps = {
  productImage?: string;
};

/* =========================================
   MAIN COMPONENT
========================================= */

export default function CompleteTheLook({
  productImage = mainProduct.image,
}: CompleteTheLookProps) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const [materialOpen, setMaterialOpen] = useState(false);
  const [tryOnOpen, setTryOnOpen] = useState(false);
  const [embroideryOpen, setEmbroideryOpen] = useState(false);

  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  const [selectedDesign, setSelectedDesign] = useState(1);
  const [embroideryText, setEmbroideryText] = useState("H.K");
  const [embroideryFile, setEmbroideryFile] = useState<File | null>(null);

  const [roomPhoto, setRoomPhoto] = useState<string | null>(null);

  const roomInputRef = useRef<HTMLInputElement>(null);
  const embroideryInputRef = useRef<HTMLInputElement>(null);

  /* =========================================
     CART
  ========================================= */

  const addToCart = (item: { id: string; name: string; price: number }) => {
    setCart((previous) => {
      const exists = previous.find((product) => product.id === item.id);

      if (exists) {
        return previous.map((product) =>
          product.id === item.id
            ? {
                ...product,
                quantity: product.quantity + 1,
              }
            : product,
        );
      }

      return [
        ...previous,
        {
          ...item,
          quantity: 1,
        },
      ];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  /* =========================================
     EMBROIDERY
  ========================================= */

  const addEmbroidery = () => {
    addToCart({
      id: "embroidery",
      name: `Custom embroidery (${embroideryText || "Design"})`,
      price: 350,
    });

    setEmbroideryOpen(false);
  };

  /* =========================================
     ROOM PHOTO
  ========================================= */

  const handleRoomPhoto = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) return;

    if (roomPhoto) {
      URL.revokeObjectURL(roomPhoto);
    }

    setRoomPhoto(URL.createObjectURL(file));
  };

  /* =========================================
     RENDER
  ========================================= */

  return (
    <section className="ctl-section">
      {/* SECTION TITLE */}
      <div className="ctl-heading">
        <h2>The Perfect Partner</h2>
        <p>Complete your bedroom collection</p>
      </div>

      <div className="ctl-layout">
        {/* =================================
          LEFT: MAIN BEDROOM PRODUCT
      ================================= */}

        <div className="ctl-main-product">
          <div className="ctl-main-image">
            {/* MAIN BEDROOM IMAGE */}
            <img
              src={productImage}
              alt={mainProduct.name}
              className="ctl-bedroom-photo"
            />
            {/* PRODUCT HOTSPOTS — ONLY ON THE ACTIVE BEDDING IMAGE */}
            {position === 0 && (
              <>
                {/* PILLOWCASES */}
                <div className="aura-hotspot aura-hotspot-pillows">
                  <ProductHotspotButton
                    name="Pillowcases"
                    price="NOK 590"
                    onClick={() =>
                      addToCart({
                        id: "pillowcases",
                        name: "Pillowcases",
                        price: 590,
                      })
                    }
                  />
                </div>

                {/* BED RUNNER */}
                <div className="aura-hotspot aura-hotspot-runner">
                  <ProductHotspotButton
                    name="Bed Runner"
                    price="NOK 890"
                    onClick={() =>
                      addToCart({
                        id: "bed-runner",
                        name: "Bed Runner",
                        price: 890,
                      })
                    }
                  />
                </div>

                {/* DUVET COVER */}
                <div className="aura-hotspot aura-hotspot-duvet">
                  <ProductHotspotButton
                    name="Duvet Cover"
                    price="NOK 1,290"
                    onClick={() =>
                      addToCart({
                        id: "duvet-cover",
                        name: "Duvet Cover",
                        price: 1290,
                      })
                    }
                  />
                </div>
              </>
            )}

            {/* PILLOWCASES HOTSPOT */}
            <div className="ctl-hotspot ctl-hotspot-pillows">
              <ProductHotspotButton
                name="Pillowcases"
                price="NOK 590"
                onClick={() => {
                  addToCart({
                    id: "pillowcases",
                    name: "Pillowcases",
                    price: 590,
                  });
                }}
              />
            </div>

            {/* BED RUNNER HOTSPOT */}
            <div className="ctl-hotspot ctl-hotspot-runner">
              <ProductHotspotButton
                name="Bed Runner"
                price="NOK 890"
                onClick={() => {
                  addToCart({
                    id: "bed-runner",
                    name: "Bed Runner",
                    price: 890,
                  });
                }}
              />
            </div>

            {/* DUVET COVER HOTSPOT */}
            <div className="ctl-hotspot ctl-hotspot-duvet">
              <ProductHotspotButton
                name="Duvet Cover"
                price="NOK 1,290"
                onClick={() => {
                  addToCart({
                    id: "duvet-cover",
                    name: "Duvet Cover",
                    price: 1290,
                  });
                }}
              />
            </div>

            {/* ONLINE TRY-ON */}
            <button
              type="button"
              className="ctl-tryon-button"
              onClick={() => setTryOnOpen(true)}
            >
              <Sparkles size={16} />
              Try in your room
              <span className="ctl-beta">BETA</span>
            </button>

            {/* FABRIC ZOOM */}
            <button
              type="button"
              className="ctl-material-button"
              onClick={() => setMaterialOpen(true)}
              aria-label="Examine fabric"
            >
              <Search size={17} />
            </button>

            {/* PILLOWCASES HOTSPOT */}
            <div className="ctl-hotspot ctl-hotspot-pillows">
              <ProductHotspotButton
                name="Pillowcases"
                price="NOK 590"
                onClick={() =>
                  addToCart({
                    id: "pillowcases",
                    name: "Pillowcases",
                    price: 590,
                  })
                }
              />
            </div>

            {/* BED RUNNER HOTSPOT */}
            <div className="ctl-hotspot ctl-hotspot-runner">
              <ProductHotspotButton
                name="Bed Runner"
                price="NOK 890"
                onClick={() =>
                  addToCart({
                    id: "bed-runner",
                    name: "Bed Runner",
                    price: 890,
                  })
                }
              />
            </div>

            {/* DUVET COVER HOTSPOT */}
            <div className="ctl-hotspot ctl-hotspot-duvet">
              <ProductHotspotButton
                name="Duvet Cover"
                price="NOK 1,290"
                onClick={() =>
                  addToCart({
                    id: "duvet",
                    name: "Duvet Cover",
                    price: 1290,
                  })
                }
              />
            </div>

            {/* MAIN PRODUCT LABEL */}
            <div className="ctl-main-label">
              <span>AURA COLLECTION</span>

              <h3>{mainProduct.name}</h3>

              <strong>NOK {mainProduct.price.toLocaleString("en-US")}</strong>

              <button type="button" onClick={() => addToCart(mainProduct)}>
                Add to Cart
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* =================================
          RIGHT: EXTRA PRODUCTS
      ================================= */}

        <div className="ctl-right-column">
          <div className="ctl-products-grid">
            {extraProducts.map((product) => (
              <article className="ctl-product-card" key={product.id}>
                <div className="ctl-product-image">
                  <img src={product.image} alt={product.name} loading="lazy" />

                  <button
                    type="button"
                    className="ctl-add-button"
                    onClick={() => addToCart(product)}
                    aria-label={`Add ${product.name} to cart`}
                  >
                    <Plus size={19} />
                  </button>
                </div>

                <div className="ctl-product-info">
                  <h3 className="ctl-product-name">{product.name}</h3>

                  <p className="ctl-product-price">
                    NOK {product.price.toLocaleString("en-US")}
                  </p>

                  <button
                    type="button"
                    className="ctl-card-add"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingBag size={14} />
                    <span>Add to Cart</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}

            {/* PERSONAL EMBROIDERY */}

            <article className="ctl-product-card ctl-embroidery-card">
              <button
                type="button"
                className="ctl-embroidery-preview"
                onClick={() => setEmbroideryOpen(true)}
              >
                <span className="ctl-embroidery-monogram">
                  {embroideryText || "H.K"}
                </span>

                <span className="ctl-custom-label">PERSONALISE</span>

                <span className="ctl-embroidery-plus">
                  <Plus size={19} />
                </span>
              </button>

              <div className="ctl-product-info">
                <h3>Personal Embroidery</h3>

                <p>From NOK 350</p>

                <button
                  type="button"
                  className="ctl-card-add ctl-card-add-embroidery"
                  onClick={() => setEmbroideryOpen(true)}
                >
                  <span>Choose design</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* =================================
          MATERIAL MODAL
      ================================= */}

      {materialOpen && (
        <div
          className="ctl-modal-overlay"
          onMouseLeave={() => setMaterialOpen(false)}
          onClick={() => setMaterialOpen(false)}
        >
          <div
            className="ctl-modal ctl-material-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="ctl-modal-close"
              onClick={() => setMaterialOpen(false)}
            >
              <X />
            </button>

            <div className="ctl-material-preview">
              <img
                src="/images/products/bed-1.jpg"
                alt="Botanical Blue fabric"
              />
            </div>

            <div className="ctl-modal-content">
              <span className="ctl-eyebrow">AURA · FABRIC COLLECTION</span>

              <h2>Examine the fabric</h2>

              <p>
                Premium Egyptian Cotton. Softness, comfort and refined quality.
              </p>

              <label>Select size</label>

              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
              >
                {sizes.map((size) => (
                  <option key={size}>{size}</option>
                ))}
              </select>

              <label>Select colour</label>

              <div className="ctl-colors">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    className={
                      selectedColor.name === color.name ? "selected" : ""
                    }
                    style={{ background: color.value }}
                    title={color.name}
                    onClick={() => setSelectedColor(color)}
                  />
                ))}
              </div>

              <p className="ctl-selected-color">{selectedColor.name}</p>

              <button
                className="ctl-primary-button"
                onClick={() => setMaterialOpen(false)}
              >
                Confirm selection
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================
          ONLINE TRY-ON MODAL
      ================================= */}

      {tryOnOpen && (
        <div className="ctl-modal-overlay" onClick={() => setTryOnOpen(false)}>
          <div
            className="ctl-modal ctl-tryon-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="ctl-modal-close"
              onClick={() => setTryOnOpen(false)}
            >
              <X />
            </button>

            <span className="ctl-eyebrow">AURA · VIRTUAL EXPERIENCE</span>

            <h2>Try in your room</h2>

            <p>
              Upload a photo of your hotel room to preview your selected
              bedding.
            </p>

            <div className="ctl-room-preview">
              {roomPhoto ? (
                <img src={roomPhoto} alt="Uploaded hotel room" />
              ) : (
                <div className="ctl-upload-placeholder">
                  <Upload size={30} />

                  <span>Upload your room photo</span>

                  <small>JPG, PNG or WEBP</small>
                </div>
              )}
            </div>

            <input
              ref={roomInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={handleRoomPhoto}
            />

            <button
              className="ctl-primary-button"
              onClick={() => roomInputRef.current?.click()}
            >
              <Upload size={17} />

              {roomPhoto ? "Change photo" : "Upload photo"}
            </button>

            {roomPhoto && (
              <p className="ctl-coming-soon">
                Photo uploaded. AI bedding visualisation needs to be connected
                separately.
              </p>
            )}
          </div>
        </div>
      )}

      {/* =================================
          EMBROIDERY MODAL
      ================================= */}

      {embroideryOpen && (
        <div
          className="ctl-modal-overlay"
          onClick={() => setEmbroideryOpen(false)}
        >
          <div
            className="ctl-modal ctl-embroidery-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="ctl-modal-close"
              onClick={() => setEmbroideryOpen(false)}
            >
              <X />
            </button>

            <span className="ctl-eyebrow">AURA · PERSONALISATION</span>

            <h2>Add monogram embroidery</h2>

            <p>Choose your preferred design.</p>

            {/* EMBROIDERY DESIGNS */}

            <div className="ctl-design-grid">
              {embroideryDesigns.map((design) => (
                <button
                  key={design.id}
                  className={selectedDesign === design.id ? "selected" : ""}
                  onClick={() => setSelectedDesign(design.id)}
                >
                  <span>{design.preview}</span>
                  <small>{design.name}</small>
                </button>
              ))}
            </div>

            <label>Your text / initials</label>

            <input
              type="text"
              maxLength={20}
              value={embroideryText}
              onChange={(e) => setEmbroideryText(e.target.value)}
              placeholder="Enter initials or text"
            />

            <label>Or upload your own design</label>

            <input
              ref={embroideryInputRef}
              type="file"
              accept="image/*,.svg,.pdf"
              hidden
              onChange={(e) => setEmbroideryFile(e.target.files?.[0] || null)}
            />

            <button
              className="ctl-upload-button"
              onClick={() => embroideryInputRef.current?.click()}
            >
              <Upload size={17} />
              Upload design
            </button>

            {embroideryFile && (
              <p className="ctl-file-name">{embroideryFile.name}</p>
            )}

            <p className="ctl-embroidery-price">From NOK 350</p>

            <button className="ctl-primary-button" onClick={addEmbroidery}>
              Add embroidery to order
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}

      {/* =================================
          CART SUMMARY
      ================================= */}

      {cart.length > 0 && (
        <div className="ctl-cart-bar">
          <div className="ctl-cart-items">
            <div className="ctl-cart-heading">
              <ShoppingBag size={18} />

              <span>Your selection</span>

              <span className="ctl-cart-count">{totalItems}</span>
            </div>

            <div className="ctl-cart-list">
              {cart.map((item) => (
                <div className="ctl-cart-item" key={item.id}>
                  <span>{item.name}</span>

                  <div className="ctl-cart-controls">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove one ${item.name}`}
                    >
                      <Minus size={13} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        addToCart({
                          id: item.id,
                          name: item.name,
                          price: item.price,
                        })
                      }
                      aria-label={`Add one ${item.name}`}
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  <strong>
                    NOK {(item.price * item.quantity).toLocaleString("en-US")}
                  </strong>
                </div>
              ))}
            </div>
          </div>

          {/* TOTAL */}

          <div className="ctl-cart-total">
            <span>Total order</span>

            <strong>NOK {total.toLocaleString("en-US")}</strong>

            <button
              onClick={() => {
                sessionStorage.setItem("aura-cart", JSON.stringify(cart));

                window.location.href = "/commercial-enquiry";
              }}
            >
              Continue
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
