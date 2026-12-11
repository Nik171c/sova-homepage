import "./footer.css";

const footerColumns = [
  {
    title: "Collections",
    links: ["Bed Linen", "Duvet Covers", "Pillowcases", "Sheets"],
  },
  {
    title: "Materials",
    links: [
      "SUPIMA® Cotton",
      "Egyptian Cotton",
      "Premium Cotton",
      "Linen & More",
    ],
  },
  {
    title: "Hospitality",
    links: ["For Hotels", "Custom Solutions", "Project Enquiry"],
  },
  {
    title: "Our Story",
    links: ["About AURA", "Sustainability", "Journal"],
  },
  {
    title: "Contact",
    links: ["Get in Touch", "Request Samples", "Press"],
  },
];

export default function Footer() {
  return (
    <footer className="aura-footer">
      <div className="aura-footer-main">
        {/* BRAND */}
        <div className="aura-footer-brand">
          <a href="/" className="aura-footer-logo">
            AURA
          </a>

          <span className="aura-footer-brand-subtitle">
            NORWEGIAN LUXURY BEDDING
          </span>
        </div>

        {/* NAVIGATION */}
        <div className="aura-footer-navigation">
          {footerColumns.map((column) => (
            <div className="aura-footer-column" key={column.title}>
              <h4>{column.title}</h4>

              {column.links.map((link) => (
                <a href="#" key={link} className="aura-footer-link">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* NEWSLETTER */}
        <div className="aura-footer-newsletter">
          <h4>Join AURA</h4>

          <form className="aura-footer-form">
            <input
              type="email"
              placeholder="Your e-mail"
              aria-label="Your e-mail"
            />

            <button type="submit" aria-label="Subscribe">
              →
            </button>
          </form>

          <div className="aura-footer-socials">
            <a href="#" aria-label="Instagram">
              ◎
            </a>
            <a href="#" aria-label="Facebook">
              f
            </a>
            <a href="#" aria-label="LinkedIn">
              in
            </a>
            <a href="#" aria-label="Pinterest">
              p
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="aura-footer-bottom">
        <span className="aura-footer-copyright">
          © 2026 AURA. All rights reserved.
        </span>

        <div className="aura-footer-legal">
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Cookies</a>
          <a href="#">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}
