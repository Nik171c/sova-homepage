import "./materials-section.css";

type MaterialIconType = "cloud" | "leaf";

type Material = {
  name: string;
  icon: MaterialIconType;
};

type MaterialIconProps = {
  type: MaterialIconType;
};

const materials: Material[] = [
  {
    name: "Egyptian Cotton",
    icon: "cloud",
  },
  {
    name: "SUPIMA® Cotton",
    icon: "cloud",
  },
  {
    name: "European Linen",
    icon: "leaf",
  },
  {
    name: "Silk",
    icon: "leaf",
  },
];

function MaterialIcon({ type }: { type: "cloud" | "leaf" }) {
  if (type === "cloud") {
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M5 15a4 4 0 0 1 1-7.8A6 6 0 0 1 17 8a4 4 0 0 1 2 7" />
        <path d="M12 11v8m-3-3 3-3 3 3" />
      </svg>
    );
  }

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M20 4C10 4 5 9 5 16c0 2 1 4 3 4 7 0 12-7 12-16Z" />
      <path d="M4 21c4-7 8-10 14-14" />
    </svg>
  );
}

export default function MaterialsSection() {
  return (
    <section className="sova-materials">
      <div className="sova-materials-image">
        <img
          src="/images/hero/cotton-material.jpg"
          alt="Natural cotton fibers"
        />
      </div>

      <div className="sova-materials-content">
        <div className="sova-materials-text">
          <span className="sova-materials-eyebrow">THE ART OF MATERIALS</span>

          <h2>
            Exceptional
            <br />
            Natural Fibers
          </h2>

          <p>
            Egyptian Cotton, SUPIMA® Extra-Long-Staple Cotton, European Linen.
            Selected for a superior sleep experience.
          </p>

          <a href="/materials" className="sova-materials-link">
            Explore Materials
            <span>→</span>
          </a>
        </div>

        <div className="sova-materials-list">
          {materials.map((material) => (
            <div className="sova-material-item" key={material.name}>
              <MaterialIcon type={material.icon} />
              <span>{material.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
