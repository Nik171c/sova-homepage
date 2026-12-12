import "./product-hotspot-button.css";

interface ProductHotspotButtonProps {
  name: string;
  price: string;
  onClick: () => void;
  className?: string;
}

export default function ProductHotspotButton({
  name,
  price,
  onClick,
  className = "",
}: ProductHotspotButtonProps) {
  return (
    <button
      type="button"
      className={`product-hotspot-button ${className}`}
      onClick={onClick}
    >
      <span className="product-hotspot-text">
        <span className="product-hotspot-name">{name}</span>

        <span className="product-hotspot-price">{price}</span>

        <span className="product-hotspot-buy">BUY NOW</span>
      </span>

      <span className="product-hotspot-arrow">›</span>
    </button>
  );
}
