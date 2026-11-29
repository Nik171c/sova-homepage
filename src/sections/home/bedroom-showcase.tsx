export default function BedroomShowcase() {
  return (
    <section
      aria-label="SOVA Luxury Bedroom"
      className="
        relative
        w-full
        overflow-hidden
        bg-[#F7F5F1]
      "
    >
      <img
        src="/images/brand/bedroom.jpg"
        alt="SOVA premium white bedding with elegant embroidered detailing"
        loading="lazy"
        className="
          block
          h-auto
          w-full
          max-w-none
          object-contain
        "
      />
    </section>
  );
}
