import { useState } from "react";
import { Menu, Search, Globe, ChevronDown } from "lucide-react";
import "./header.css";
import MenuOverlay from "./menu-overlay";
import PrivateEnquiry from "../common/private-enquiry";

type HeaderProps = {
  variant?: "home" | "catalog";
};

export default function Header({ variant = "home" }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        className={`aura-header ${
          variant === "catalog" ? "aura-header--catalog" : ""
        }`}
      >
        {/* LEFT */}
        <div className="aura-header-left">
          <button
            className="aura-menu"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} strokeWidth={1.3} />

            <span className="aura-menu-text">MENU</span>
          </button>
        </div>

        {/* CENTER BRAND */}
        <a href="/" className="aura-header-brand">
          <div className="aura-logo">
            AURA<sup>®</sup>
          </div>

          <div className="aura-brand-subtitle">TEXTILE & MACRAMÉ STUDIO</div>

          <div className="aura-brand-divider">
            <span />
            <span className="aura-brand-symbol">♢</span>
            <span />
          </div>

          <div className="aura-tagline">Feel the cozy atmosphere.</div>
        </a>

        {/* RIGHT */}
        <div className="aura-header-right">
          <button className="aura-icon-button" aria-label="Search">
            <Search size={19} strokeWidth={1.4} />
          </button>

          <button className="aura-language">
            <Globe size={15} strokeWidth={1.4} />
            <span>EN</span>
            <ChevronDown size={12} />
          </button>

          <PrivateEnquiry />
        </div>
      </header>

      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
