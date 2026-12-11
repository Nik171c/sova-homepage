import { useState } from "react";
import { useEffect } from "react";
import { X, ChevronRight } from "lucide-react";
import "./menu-overlay.css";

const categories = [
  {
    id: "bed-linen",
    title: "BED LINEN",
    icon: "/images/menu/menu-icon/bed-linen.jpg",
    submenu: ["Bed Linen", "Bed Skirts", "Bed Runners"],
    image: "/images/menu/bedroom-linen.jpg",
  },
  {
    id: "hammocks",
    title: "HAMMOCKS",
    icon: "/images/menu/menu-icon/hammock.jpg",
    submenu: ["Handcrafted Hammocks"],
    image: "/images/menu/hammock.jpg",
  },
  {
    id: "hanging-chairs",
    title: "HANGING CHAIRS",
    icon: "/images/menu/menu-icon/hanging-chair.jpg",
    submenu: ["Hanging Chairs", "Natural Materials"],
    image: "/images/menu/hanging-chair.jpg",
  },
  {
    id: "wall-macrame",
    title: "WALL MACRAMÉ",
    icon: "/images/menu/menu-icon/wall-macrame.jpg",
    submenu: ["Wall Macramé", "Handmade Designs"],
    image: "/images/menu/wall-macrame.jpg",
  },
  {
    id: "cushions",
    title: "CUSHIONS",
    icon: "/images/menu/menu-icon/cushions.jpg",
    submenu: ["Decorative Cushions", "Textile Designs"],
    image: "/images/menu/cushions.jpg",
  },
  {
    id: "poufs",
    title: "POUFS",
    icon: "/images/menu/menu-icon/pouf.jpg",
    submenu: ["Handcrafted Poufs"],
    image: "/images/menu/pouf.jpg",
  },
  {
    id: "curtains",
    title: "CURTAINS",
    icon: "/images/menu/menu-icon/curtains.jpg",
    submenu: ["Curtains", "Custom Designs"],
    image: "/images/menu/curtains.jpg",
  },
];

export default function MenuOverlay({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="aura-menu-backdrop" onClick={onClose}>
      <div className="aura-menu-window" onClick={(e) => e.stopPropagation()}>
        {/* LEFT PANEL */}

        <div className="aura-menu-left">
          <div className="aura-menu-top">
            <button
              className="aura-menu-close"
              onClick={onClose}
              aria-label="Close menu"
            >
              <X size={21} strokeWidth={1.4} />
            </button>

            <span className="aura-menu-label">MENU</span>
          </div>

          <nav className="aura-menu-navigation">
            <a href="/new-arrivals" className="aura-menu-item simple-item">
              NEW ARRIVALS
            </a>

            {categories.map((category) => (
              <button
                key={category.id}
                className={`aura-menu-item ${
                  activeCategory.id === category.id ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                <img
                  src={category.icon}
                  alt={category.title}
                  className="menu-category-icon"
                />

                <span className="aura-menu-item-title">{category.title}</span>

                <ChevronRight
                  size={17}
                  strokeWidth={1.3}
                  className="aura-menu-arrow"
                />
              </button>
            ))}
          </nav>

          <div className="aura-menu-bottom-links">
            <a href="/about" className="aura-menu-item simple-item">
              ABOUT AURA
            </a>

            <a href="/contact" className="aura-menu-item simple-item">
              CONTACT
            </a>
          </div>
        </div>

        {/* RIGHT PANEL */}

        <div className="aura-menu-right">
          <div className="aura-menu-submenu-content">
            <div className="aura-menu-subtitle">
              {activeCategory.title} — SUBMENU
            </div>

            <div className="aura-menu-gold-line" />

            <h2 className="aura-menu-heading">
              {activeCategory.title
                .split(" ")
                .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
                .join(" ")}
            </h2>

            <div className="aura-menu-submenu-list">
              {activeCategory.submenu.map((item) => (
                <a
                  key={item}
                  href={
                    item.toLowerCase() === "bed linen"
                      ? "/collections/bedding"
                      : `/collections/${item
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`
                  }
                  className="aura-submenu-link"
                  onClick={(e) => {
                    if (item.toLowerCase() === "bed linen") {
                      e.preventDefault();

                      window.history.pushState({}, "", "/collections/bedding");

                      window.dispatchEvent(new PopStateEvent("popstate"));

                      window.scrollTo(0, 0);
                      onClose();
                    }
                  }}
                >
                  <span>{item}</span>
                  <ChevronRight size={17} strokeWidth={1.3} />
                </a>
              ))}
            </div>
          </div>

          {/* FEATURE IMAGE */}

          <div className="aura-menu-image-wrapper">
            <img
              src={activeCategory.image}
              alt={activeCategory.title}
              className="aura-menu-feature-image"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
