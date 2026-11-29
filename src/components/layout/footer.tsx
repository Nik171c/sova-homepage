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
    links: ["About SOVA", "Sustainability", "Journal"],
  },
  {
    title: "Contact",
    links: ["Get in Touch", "Request Samples", "Press"],
  },
];

export default function Footer() {
  return (
    <footer className="sova-footer">
      <div className="sova-footer-main">
        {/* BRAND */}
        <div className="sova-footer-brand">
          <a href="/" className="sova-footer-logo">
            SOVA
          </a>

          <span className="sova-footer-brand-subtitle">
            NORWEGIAN LUXURY BEDDING
          </span>
        </div>

        {/* NAVIGATION */}
        <div className="sova-footer-navigation">
          {footerColumns.map((column) => (
            <div className="sova-footer-column" key={column.title}>
              <h4>{column.title}</h4>

              {column.links.map((link) => (
                <a href="#" key={link} className="sova-footer-link">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* NEWSLETTER */}
        <div className="sova-footer-newsletter">
          <h4>Join SOVA</h4>

          <form className="sova-footer-form">
            <input
              type="email"
              placeholder="Your e-mail"
              aria-label="Your e-mail"
            />

            <button type="submit" aria-label="Subscribe">
              →
            </button>
          </form>

          <div className="sova-footer-socials">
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
      <div className="sova-footer-bottom">
        <span className="sova-footer-copyright">
          © 2026 SOVA. All rights reserved.
        </span>

        <div className="sova-footer-legal">
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Cookies</a>
          <a href="#">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}
