import { useState, useRef, useEffect } from "react";
import StickyPurchaseBar from "../components/sticky-purchase-bar/sticky-purchase-bar";
import CompleteTheLook from "../components/complete-the-look/complete-the-look";
import ProductHotspotButton from "../components/common/product-hotspot-button";
import type {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Plus,
  Minus,
  ArrowRight,
  ZoomIn,
  ZoomOut,
  Search,
} from "lucide-react";

import Header from "../components/layout/header";
import "./product-detail.css";

/* HEADER BACKGROUND */
const HEADER_IMAGE = "/images/hero/winter_3.jpg";

/* PRODUCT DATA */
const product = {
  name: "Botanical Blue Bedding Set",
  subtitle: "Premium Bedding Collection",
  material: "100% Egyptian Cotton",
  weave: "Sateen",
  threadCount: "300 TC",
  description:
    "A refined bedding collection combining natural softness, elegant botanical patterns and exceptional comfort.",
  price: "From NOK 2,490",
};

/* GALLERY */
const gallery = [
  {
    id: 1,
    type: "hero",
    label: "BEDDING SET",
    image: "/images/products/beding-set.jpg",
    alt: "Complete blue botanical bedding set in luxury bedroom",
  },
  {
    id: 2,
    type: "macro",
    label: "FABRIC TEXTURE",
    image: "/images/products/bedding-set-03/fabric-macro.jpg",
    alt: "Close-up of cotton fabric texture",
  },
  {
    id: 3,
    type: "detail",
    label: "STITCH & FINISH",
    image: "/images/products/bedding-set-03/stitch-detail.jpg",
    alt: "Close-up of bedding seams and finishing",
  },
  {
    id: 4,
    type: "pillow",
    label: "PILLOW DETAIL",
    image: "/images/products/bedding-set-03/pillow-detail.jpg",
    alt: "Pillow with blue botanical print",
  },
  {
    id: 5,
    type: "duvet",
    label: "DUVET COVER",
    image: "/images/products/bedding-set-03/duvet-detail.jpg",
    alt: "Duvet cover fabric and closure detail",
  },
];

type GalleryItem = (typeof gallery)[number];

const clampNum = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const getSlidePosition = (
  index: number,
  activeIndex: number,
  total: number,
) => {
  const raw = (index - activeIndex + total) % total;
  return raw > Math.floor(total / 2) ? raw - total : raw;
};

/* =========================================================
   LENS PANEL
========================================================= */

type LensState = {
  x: number;
  y: number;
  w: number;
  h: number;
  touch: boolean;
};

function LensPanel({
  src,
  alt,
  enabled,
  className = "",
  hint,
  onClick,
  children,
  lensSize = 170,
  magnify = 2.5,
}: {
  src: string;
  alt: string;
  enabled: boolean;
  className?: string;
  hint?: string;
  onClick?: () => void;
  children?: ReactNode;
  lensSize?: number;
  magnify?: number;
}) {
  const [lens, setLens] = useState<LensState | null>(null);

  useEffect(() => {
    if (!enabled) setLens(null);
  }, [enabled]);

  const update = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!enabled) return;

    if ((e.target as HTMLElement).closest("button")) {
      setLens(null);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();

    setLens({
      x: clampNum(e.clientX - rect.left, 0, rect.width),
      y: clampNum(e.clientY - rect.top, 0, rect.height),
      w: rect.width,
      h: rect.height,
      touch: e.pointerType !== "mouse",
    });
  };

  const hide = () => setLens(null);

  const lensTop = lens ? lens.y - (lens.touch ? lensSize * 0.75 : 0) : 0;

  return (
    <div
      className={`aura-lens-panel ${
        enabled ? "aura-lens-active" : ""
      } ${className}`}
      onPointerEnter={update}
      onPointerMove={update}
      onPointerDown={update}
      onPointerLeave={hide}
      onPointerCancel={hide}
      onPointerUp={(e) => {
        if (e.pointerType !== "mouse") hide();
      }}
      onClick={onClick}
    >
      <img className="aura-panel-img" src={src} alt={alt} draggable={false} />

      {enabled && lens && (
        <div
          className="aura-lens"
          style={{
            width: lensSize,
            height: lensSize,
            left: lens.x,
            top: lensTop,
          }}
        >
          <img
            src={src}
            alt=""
            draggable={false}
            style={{
              width: lens.w * magnify,
              height: lens.h * magnify,
              left: lensSize / 2 - lens.x * magnify,
              top: lensSize / 2 - lens.y * magnify,
            }}
          />
        </div>
      )}

      {enabled && hint && !lens && (
        <div className="aura-lens-hint">
          <Search size={15} />
          {hint}
        </div>
      )}

      {children}
    </div>
  );
}

/* =========================================================
   ZOOM VIEWER
========================================================= */

const MIN_ZOOM = 1;
const MAX_ZOOM = 6;

type View = {
  s: number;
  x: number;
  y: number;
};

function ZoomViewer({
  items,
  index,
  onChange,
  onClose,
}: {
  items: GalleryItem[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const item = items[index];

  const [view, setView] = useState<View>({
    s: 1,
    x: 0,
    y: 0,
  });

  const [dragging, setDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const pointers = useRef(new Map<number, { x: number; y: number }>());

  const lastDist = useRef(0);
  const downPos = useRef({ x: 0, y: 0 });
  const lastTap = useRef({ t: 0, x: 0, y: 0 });

  useEffect(() => {
    setView({ s: 1, x: 0, y: 0 });
  }, [index]);

  /* KEYBOARD AND SCROLL LOCK */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();

      if (e.key === "ArrowLeft") {
        onChange((index - 1 + items.length) % items.length);
      }

      if (e.key === "ArrowRight") {
        onChange((index + 1) % items.length);
      }
    };

    window.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [index, items.length, onChange, onClose]);

  /* LIMIT IMAGE MOVEMENT */
  const clampView = (v: View): View => {
    const img = imgRef.current;
    const stage = stageRef.current;

    if (!img || !stage) return v;

    const s = clampNum(v.s, MIN_ZOOM, MAX_ZOOM);

    const maxX = Math.max(0, (img.offsetWidth * s - stage.clientWidth) / 2);

    const maxY = Math.max(0, (img.offsetHeight * s - stage.clientHeight) / 2);

    return {
      s,
      x: clampNum(v.x, -maxX, maxX),
      y: clampNum(v.y, -maxY, maxY),
    };
  };

  /* ZOOM AT POINTER POSITION */
  const zoomTo = (cx: number, cy: number, next: (s: number) => number) => {
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();

    const px = cx - (rect.left + rect.width / 2);
    const py = cy - (rect.top + rect.height / 2);

    setView((v) => {
      const ns = clampNum(next(v.s), MIN_ZOOM, MAX_ZOOM);
      const ratio = ns / v.s;

      return clampView({
        s: ns,
        x: px - (px - v.x) * ratio,
        y: py - (py - v.y) * ratio,
      });
    });
  };

  const stepZoom = (factor: number) => {
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();

    zoomTo(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      (s) => s * factor,
    );
  };

  /* POINTER DOWN */
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);

    pointers.current.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
    });

    if (pointers.current.size === 1) {
      downPos.current = {
        x: e.clientX,
        y: e.clientY,
      };
    }

    if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());

      lastDist.current = Math.hypot(a.x - b.x, a.y - b.y);
    }

    setDragging(true);
  };

  /* POINTER MOVE */
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const prev = pointers.current.get(e.pointerId);

    if (!prev) return;

    pointers.current.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
    });

    /* PINCH ZOOM */
    if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());

      const dist = Math.hypot(a.x - b.x, a.y - b.y);

      if (lastDist.current > 0) {
        const factor = dist / lastDist.current;

        zoomTo((a.x + b.x) / 2, (a.y + b.y) / 2, (s) => s * factor);
      }

      lastDist.current = dist;
      return;
    }

    /* DRAG */
    if (pointers.current.size === 1) {
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;

      setView((v) =>
        v.s > 1
          ? clampView({
              ...v,
              x: v.x + dx,
              y: v.y + dy,
            })
          : v,
      );
    }
  };

  /* POINTER UP */
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const wasSingle = pointers.current.size === 1;

    pointers.current.delete(e.pointerId);
    lastDist.current = 0;

    if (pointers.current.size === 0) {
      setDragging(false);
    }

    /* DOUBLE TAP / DOUBLE CLICK */
    if (wasSingle && e.type === "pointerup") {
      const moved = Math.hypot(
        e.clientX - downPos.current.x,
        e.clientY - downPos.current.y,
      );

      const now = Date.now();
      const tap = lastTap.current;

      if (
        moved < 8 &&
        now - tap.t < 320 &&
        Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 30
      ) {
        zoomTo(e.clientX, e.clientY, (s) => (s > 1.05 ? 1 : 3));

        lastTap.current = { t: 0, x: 0, y: 0 };
      } else {
        lastTap.current = {
          t: now,
          x: e.clientX,
          y: e.clientY,
        };
      }
    }
  };

  /* MOUSE WHEEL */
  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const factor = e.deltaY < 0 ? 1.2 : 1 / 1.2;

    zoomTo(e.clientX, e.clientY, (s) => s * factor);
  };

  const imgStyle: CSSProperties = {
    transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`,
    transition: dragging ? "none" : "transform 0.2s ease",
    cursor: view.s > 1 ? (dragging ? "grabbing" : "grab") : "zoom-in",
  };

  return (
    <div className="aura-zoom-modal">
      <button
        className="aura-zoom-close"
        onClick={onClose}
        aria-label="Close zoom"
      >
        <X size={27} />
      </button>

      <div className="aura-zoom-title">
        {item.label} · {index + 1} / {items.length}
      </div>

      <button
        className="aura-zoom-nav aura-zoom-nav-prev"
        onClick={() => onChange((index - 1 + items.length) % items.length)}
        aria-label="Previous image"
      >
        <ChevronLeft size={26} />
      </button>

      <button
        className="aura-zoom-nav aura-zoom-nav-next"
        onClick={() => onChange((index + 1) % items.length)}
        aria-label="Next image"
      >
        <ChevronRight size={26} />
      </button>

      <div
        className="aura-zoom-stage"
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
      >
        <img
          ref={imgRef}
          src={item.image}
          alt={item.alt}
          draggable={false}
          style={imgStyle}
        />
      </div>

      <div className="aura-zoom-controls">
        <button onClick={() => stepZoom(1 / 1.25)} aria-label="Zoom out">
          <ZoomOut size={20} />
        </button>

        <span>{Math.round(view.s * 100)}%</span>

        <button onClick={() => stepZoom(1.25)} aria-label="Zoom in">
          <ZoomIn size={20} />
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   PRODUCT DETAIL PAGE
========================================================= */

export default function ProductDetail() {
  const [activeIndex, setActiveIndex] = useState(0);

  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const [lensMode, setLensMode] = useState(false);

  const [quantity, setQuantity] = useState(1);

  const [selectedSize, setSelectedSize] = useState("200 × 220 cm");

  const [openInfo, setOpenInfo] = useState<string | null>(null);

  /* COMMERCIAL ENQUIRY */
  const goToEnquiry = () => {
    sessionStorage.setItem(
      "aura-selected-product",
      JSON.stringify({
        name: product.name,
        size: selectedSize,
        quantity,
      }),
    );

    window.location.href = "/commercial-enquiry";
  };

  /* SLIDE NAVIGATION */
  const changeSlide = (direction: number) => {
    setActiveIndex(
      (current) => (current + direction + gallery.length) % gallery.length,
    );
  };

  /* OPEN FULLSCREEN IMAGE */
  const openImage = (index: number) => {
    setViewerIndex(index);
  };
  // ADDITIONAL PRODUCTS — ADD TO CART

  type CartItem = {
    id: string;
    name: string;
    price: number;
  };

  const addToCart = (item: CartItem) => {
    const savedCart = localStorage.getItem("sova-cart");

    const cart: CartItem[] = savedCart ? JSON.parse(savedCart) : [];

    const existingIndex = cart.findIndex((product) => product.id === item.id);

    if (existingIndex >= 0) {
      cart[existingIndex] = {
        ...cart[existingIndex],
      };
    } else {
      cart.push(item);
    }

    localStorage.setItem("sova-cart", JSON.stringify(cart));

    window.dispatchEvent(
      new CustomEvent("sova:add-to-cart", {
        detail: cart,
      }),
    );
  };

  return (
    <div
      className="aura-product-page"
      style={
        {
          "--aura-header-bg": `url(${HEADER_IMAGE})`,
        } as CSSProperties
      }
    >
      {/* HEADER */}
      <div className="aura-product-header">
        <Header />
      </div>

      {/* FULL-SCREEN AURA CAROUSEL */}
      <section className="aura-gallery-section">
        <div className="aura-product-gallery">
          {gallery.map((item, index) => {
            const position = getSlidePosition(
              index,
              activeIndex,
              gallery.length,
            );

            return (
              <div
                key={item.id}
                className="aura-slide"
                data-pos={position}
                aria-hidden={Math.abs(position) > 1}
              >
                <LensPanel
                  src={item.image}
                  alt={item.alt}
                  enabled={lensMode}
                  lensSize={190}
                  magnify={2.5}
                  hint="Move your cursor over the fabric to explore its texture"
                  className="aura-gallery-slide-panel"
                  onClick={() => {
                    if (lensMode) return;

                    if (position === 0) {
                      openImage(index);
                    } else {
                      setActiveIndex(index);
                    }
                  }}
                >
                  {/* ADDITIONAL PRODUCT HOTSPOTS */}

                  {position === 0 && (
                    <>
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

                  {/* PRODUCT HOTSPOTS ON BED IMAGE */}
                  {index === 0 && (
                    <>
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
                  {/* IMAGE LABEL */}
                  <div className="aura-main-overlay">
                    <span className="aura-image-category">AURA COLLECTION</span>

                    <span className="aura-main-label">{item.label}</span>
                  </div>

                  {/* FULLSCREEN ZOOM */}
                  <button
                    className="aura-main-zoom"
                    onClick={(e) => {
                      e.stopPropagation();
                      openImage(index);
                    }}
                    aria-label={`Open ${item.label} fullscreen`}
                  >
                    <Maximize2 size={20} />
                  </button>

                  {/* NAVIGATION */}
                  {position === 0 && (
                    <>
                      <button
                        className="aura-gallery-arrow aura-gallery-prev"
                        onClick={(e) => {
                          e.stopPropagation();
                          changeSlide(-1);
                        }}
                        aria-label="Previous image"
                      >
                        <ChevronLeft size={24} />
                      </button>

                      <button
                        className="aura-gallery-arrow aura-gallery-next"
                        onClick={(e) => {
                          e.stopPropagation();
                          changeSlide(1);
                        }}
                        aria-label="Next image"
                      >
                        <ChevronRight size={24} />
                      </button>
                    </>
                  )}
                </LensPanel>
              </div>
            );
          })}
        </div>

        {/* CAROUSEL FOOTER */}
        <div className="aura-gallery-footer">
          <div className="aura-progress">
            <div
              className="aura-progress-thumb"
              style={{
                left: `${(activeIndex / gallery.length) * 100}%`,
                width: `${100 / gallery.length}%`,
              }}
            />

            {gallery.map((item, index) => (
              <button
                key={item.id}
                className="aura-progress-seg"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${item.label}`}
                aria-current={activeIndex === index ? "true" : undefined}
              />
            ))}
          </div>

          {/* FABRIC MAGNIFIER */}
          <button
            type="button"
            className={`aura-lens-toggle ${lensMode ? "active" : ""}`}
            onClick={() => setLensMode((value) => !value)}
            aria-pressed={lensMode}
          >
            <Search size={18} />

            <span>
              {lensMode
                ? "Turn off fabric magnifier"
                : "Examine the fabric closely"}
            </span>

            <i className="aura-lens-switch" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* PRODUCT INFORMATION */}
      <section className="aura-product-information">
        {/* LEFT COLUMN */}
        <div className="aura-product-description">
          <span className="aura-product-eyebrow">AURA · PREMIUM BEDDING</span>

          <h1>{product.name}</h1>

          <p>{product.description}</p>

          <div className="aura-product-price">{product.price}</div>
        </div>

        {/* CENTER COLUMN */}
        <div className="aura-product-specifications">
          <div>
            <span>Material</span>
            <strong>{product.material}</strong>
          </div>

          <div>
            <span>Weave</span>
            <strong>{product.weave}</strong>
          </div>

          <div>
            <span>Thread count</span>
            <strong>{product.threadCount}</strong>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="aura-product-order">
          {/* SIZE */}
          <div className="aura-size-control">
            <label htmlFor="product-size">Select size</label>

            <select
              id="product-size"
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
            >
              <option>200 × 220 cm</option>
              <option>210 × 240 cm</option>
              <option>240 × 260 cm</option>
              <option>Custom size</option>
            </select>
          </div>

          {/* QUANTITY */}
          <div className="aura-quantity-control">
            <label>Quantity</label>

            <div className="aura-quantity-input">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>

            <small>sets</small>
          </div>

          {/* COMMERCIAL OFFER */}
          <button
            type="button"
            className="aura-enquiry-button"
            onClick={goToEnquiry}
          >
            Request Commercial Offer
            <ArrowRight size={19} />
          </button>

          {/* INFORMATION ACCORDION */}
          <div className="aura-product-accordion">
            {[
              {
                id: "material",
                title: "Material",
                content: (
                  <>
                    <h4>{product.material}</h4>

                    <p>
                      This premium fabric combines exceptional softness with
                      durability and an elegant finish. Its refined texture
                      creates a comfortable sleeping experience.
                    </p>

                    <strong>Key advantages:</strong>

                    <ul>
                      <li>Soft and smooth feel.</li>
                      <li>Premium natural cotton.</li>
                      <li>Excellent durability.</li>
                      <li>Breathable and comfortable.</li>
                      <li>Easy care and long-term use.</li>
                    </ul>
                  </>
                ),
              },
              {
                id: "care",
                title: "Care",
                content: (
                  <>
                    <h4>Washing and maintenance</h4>

                    <p>
                      Follow the recommended washing instructions to preserve
                      the softness, colour and quality of your bedding.
                    </p>

                    <ul>
                      <li>Wash according to fabric instructions.</li>
                      <li>Use a gentle detergent.</li>
                      <li>Avoid aggressive bleaching agents.</li>
                      <li>Iron according to fabric requirements.</li>
                    </ul>
                  </>
                ),
              },
              {
                id: "payment",
                title: "Payment",
                content: (
                  <p>
                    Payment terms and available payment methods are confirmed
                    individually in the commercial offer.
                  </p>
                ),
              },
              {
                id: "delivery",
                title: "Delivery",
                content: (
                  <p>
                    Delivery options, costs and estimated delivery times are
                    confirmed with your order.
                  </p>
                ),
              },
              {
                id: "assistance",
                title: "Need assistance?",
                content: (
                  <div className="aura-assistance-content">
                    <p>Our team will be happy to help you.</p>

                    <a href="tel:+4723456789">+47 23 45 67 89</a>

                    <a href="mailto:info@sova.no">info@sova.no</a>

                    <a href="https://t.me/sova">Telegram</a>
                  </div>
                ),
              },
            ].map((item) => (
              <div className="aura-accordion-item" key={item.id}>
                <button
                  type="button"
                  className="aura-accordion-trigger"
                  onClick={() => {
                    setOpenInfo((current) =>
                      current === item.id ? null : item.id,
                    );
                  }}
                  aria-expanded={openInfo === item.id}
                >
                  <span>{item.title}</span>

                  {openInfo === item.id ? (
                    <Minus size={17} />
                  ) : (
                    <Plus size={17} />
                  )}
                </button>

                {openInfo === item.id && (
                  <div className="aura-accordion-content">{item.content}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* COMPLETE THE LOOK */}
      <CompleteTheLook productImage="/images/products/bed-1.jpg" />

      {/* FULLSCREEN VIEWER */}
      {viewerIndex !== null && (
        <ZoomViewer
          items={gallery}
          index={viewerIndex}
          onChange={setViewerIndex}
          onClose={() => {
            setActiveIndex(viewerIndex);
            setViewerIndex(null);
          }}
        />
      )}

      {/* STICKY PURCHASE BAR */}
      <StickyPurchaseBar />
    </div>
  );
}
