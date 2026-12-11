import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  Layers,
  Square,
  BedDouble,
  Package,
  ShoppingBag,
  Info,
  X,
  Minus,
  Plus,
  Check,
} from "lucide-react";
import "./sticky-purchase-bar.css";

type ComponentId = "set" | "duvet" | "sheet" | "pillowcases";

type SizeOption = {
  id: string;
  label: string;
  description?: string;
};

type ProductComponent = {
  id: ComponentId;
  name: string;
  price: number;
  icon: ReactNode;
};

type ComponentData = {
  id: ComponentId;
  title: string;
  sizes: SizeOption[];
  specifications: [string, string][];
  packSize: string;
};

const components: ProductComponent[] = [
  {
    id: "set",
    name: "Set",
    price: 2490,
    icon: <Layers />,
  },
  {
    id: "duvet",
    name: "Duvet Cover",
    price: 1290,
    icon: <Square />,
  },
  {
    id: "sheet",
    name: "Bed Sheet",
    price: 990,
    icon: <BedDouble />,
  },
  {
    id: "pillowcases",
    name: "Pillowcases",
    price: 490,
    icon: <Package />,
  },
];

const componentData: ComponentData[] = [
  {
    id: "set",
    title: "Complete Bedding Set",
    sizes: [
      { id: "single", label: "Single", description: "150 × 220 cm" },
      { id: "double", label: "Double", description: "200 × 220 cm" },
      { id: "euro", label: "Euro", description: "220 × 240 cm" },
    ],
    specifications: [
      ["Material", "Sateen, 100% Egyptian cotton"],
      ["Thread count", "300 TC (≈ 120 g/m²)"],
      ["Weave", "Sateen"],
      ["Finishing", "Double-stitched seams"],
    ],
    packSize: "1 complete set",
  },
  {
    id: "duvet",
    title: "Duvet Cover",
    sizes: [
      { id: "single", label: "Single", description: "150 × 220 cm" },
      { id: "double", label: "Double", description: "200 × 220 cm" },
      { id: "euro", label: "Euro", description: "220 × 240 cm" },
    ],
    specifications: [
      ["Material", "Sateen, 100% Egyptian cotton"],
      ["Thread count", "300 TC (≈ 120 g/m²)"],
      ["Closure", "Envelope / button closure"],
      ["Finishing", "Double-stitched seams"],
    ],
    packSize: "1 pc.",
  },
  {
    id: "sheet",
    title: "Bed Sheet",
    sizes: [
      { id: "single", label: "Single", description: "180 × 260 cm" },
      { id: "double", label: "Double", description: "220 × 260 cm" },
      { id: "euro", label: "Euro", description: "240 × 260 cm" },
    ],
    specifications: [
      ["Material", "Sateen, 100% Egyptian cotton"],
      ["Thread count", "300 TC (≈ 120 g/m²)"],
      ["Type", "Flat sheet"],
      ["Finishing", "Double-stitched seams"],
    ],
    packSize: "1 pc.",
  },
  {
    id: "pillowcases",
    title: "Pillowcases",
    sizes: [
      { id: "standard", label: "50 × 70 cm", description: "Standard" },
      { id: "square", label: "70 × 70 cm", description: "Euro / Square" },
    ],
    specifications: [
      ["Material", "Sateen, 100% Egyptian cotton"],
      ["Thread count", "300 TC (≈ 120 g/m²)"],
      ["Closure", "Envelope flap"],
      ["Finishing", "Double-stitched seams"],
    ],
    packSize: "2 pcs.",
  },
];

const formatPrice = (price: number) =>
  `${new Intl.NumberFormat("en-NO", {
    maximumFractionDigits: 0,
  }).format(price)} kr`;

export default function StickyPurchaseBar() {
  const [activeComponent, setActiveComponent] =
    useState<ComponentId>("pillowcases");
  const [openComponent, setOpenComponent] =
    useState<ComponentId | null>(null);
  const [quantity, setQuantity] = useState(24);
  const [visible, setVisible] = useState(true);

  // Each product component keeps its own selected size.
  const [selectedSizes, setSelectedSizes] = useState<
    Record<ComponentId, string>
  >({
    set: "double",
    duvet: "double",
    sheet: "double",
    pillowcases: "standard",
  });

  const selected = components.find(
    (item) => item.id === activeComponent,
  )!;

  const selectedComponent = openComponent
    ? componentData.find((item) => item.id === openComponent)
    : undefined;

  const totalPrice = useMemo(
    () => selected.price * quantity,
    [selected.price, quantity],
  );

  const handleComponentClick = (id: ComponentId) => {
    setActiveComponent(id);
    setOpenComponent(id);
  };

  const handleSizeChange = (id: ComponentId, sizeId: string) => {
    setSelectedSizes((previous) => ({
      ...previous,
      [id]: sizeId,
    }));
  };

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const increaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

  // Hide the sticky bar when the actual page footer enters the viewport.
  useEffect(() => {
    const footer = document.querySelector<HTMLElement>("#site-footer");

    if (!footer) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.01 },
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  const handleAddToCart = () => {
    console.log("Add to cart:", {
      component: activeComponent,
      size: selectedSizes[activeComponent],
      quantity,
      unitPrice: selected.price,
      totalPrice,
    });
  };

  const handleBuyNow = () => {
    console.log("Buy in 1 Click:", {
      component: activeComponent,
      size: selectedSizes[activeComponent],
      quantity,
      unitPrice: selected.price,
      totalPrice,
    });
  };

  if (!visible) return null;

  return (
    <div className="aura-sticky-wrapper">
      {/* COMPONENT DETAILS POPOVER */}
      {selectedComponent && (
        <div
          className="aura-details-popover"
          role="dialog"
          aria-label={`${selectedComponent.title} specifications`}
        >
          <button
            type="button"
            className="aura-popover-close"
            onClick={() => setOpenComponent(null)}
            aria-label="Close specifications"
          >
            <X size={17} />
          </button>

          <h3>{selectedComponent.title}</h3>
          <p className="aura-popover-subtitle">Botanical Blue</p>

          <div className="aura-popover-divider" />

          <h4>
            {openComponent === "pillowcases"
              ? "Pillowcase size"
              : openComponent === "set"
                ? "Set size"
                : openComponent === "duvet"
                  ? "Duvet cover size"
                  : "Bed sheet size"}
          </h4>

          <div className="aura-size-list">
            {selectedComponent.sizes.map((size) => {
              const isSelected =
                selectedSizes[selectedComponent.id] === size.id;

              return (
                <button
                  type="button"
                  key={size.id}
                  className={`aura-size-option ${
                    isSelected ? "active" : ""
                  }`}
                  onClick={() =>
                    handleSizeChange(selectedComponent.id, size.id)
                  }
                  aria-pressed={isSelected}
                >
                  <span className="aura-size-radio">
                    {isSelected && <Check size={12} />}
                  </span>

                  <span>
                    <strong>{size.label}</strong>
                    {size.description && <small>{size.description}</small>}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="aura-popover-divider" />

          <h4>Specifications</h4>

          <div className="aura-specifications">
            {selectedComponent.specifications.map(([label, value]) => (
              <div className="aura-spec-row" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}

            <div className="aura-spec-row" key="pack-size">
              <span>Pack size</span>
              <strong>{selectedComponent.packSize}</strong>
            </div>
          </div>

          <div className="aura-care-icons">
            <span>40°</span>
            <span>△</span>
            <span>◎</span>
            <span>♨</span>
            <span>P</span>
          </div>

          <div className="aura-popover-pointer" />
        </div>
      )}

      {/* STICKY PURCHASE BAR */}
      <section className="aura-sticky-bar">
        {/* PRODUCT NAME AND PRICE */}
        <div className="aura-product-info">
          <div className="aura-brand">A U R A</div>
          <h2>Bedding Set Botanical Blue</h2>
          <div className="aura-total-price">{formatPrice(totalPrice)}</div>
        </div>

        {/* ORDER COMPONENTS */}
        <div className="aura-components-section">
          <div className="aura-section-heading">
            Order components
            <Info size={15} />
          </div>

          <div className="aura-components">
            {components.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`aura-component ${
                  activeComponent === item.id ? "active" : ""
                }`}
                onClick={() => handleComponentClick(item.id)}
                aria-pressed={activeComponent === item.id}
              >
                <span className="aura-component-icon">
                  {activeComponent === item.id ? (
                    <Check size={15} />
                  ) : (
                    <span className="aura-empty-circle" />
                  )}
                  {item.icon}
                </span>

                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* QUANTITY */}
        <div className="aura-quantity-section">
          <div className="aura-section-heading">Quantity, pcs.</div>

          <div className="aura-quantity-control">
            <button
              type="button"
              onClick={decreaseQuantity}
              aria-label="Decrease quantity"
            >
              <Minus size={16} />
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={increaseQuantity}
              aria-label="Increase quantity"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* PRICE ACTIONS */}
        <div className="aura-price-summary">
          <strong>{formatPrice(totalPrice)}</strong>
          <span>
            for {quantity} {quantity === 1 ? "pc." : "pcs."}
          </span>
        </div>

        <div className="aura-actions">
          <button
            type="button"
            className="aura-buy-button"
            onClick={handleBuyNow}
          >
            <span>Buy in 1 Click</span>
          </button>

          <button
            type="button"
            className="aura-cart-button"
            onClick={handleAddToCart}
          >
            <ShoppingBag size={19} />
            Add to Cart
          </button>
        </div>
      </section>
    </div>
  );
}
