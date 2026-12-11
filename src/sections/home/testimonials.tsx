import "./testimonials-section.css";

export default function TestimonialsSection() {
  return (
    <>
      <header className="aura-testimonials-heading">
        <span className="aura-testimonials-eyebrow">AURA IN REAL LIFE</span>
        <h2>Where comfort meets the fjord</h2>
      </header>
      <section className="aura-testimonials">
        {/* IMAGE */}
        <div className="aura-testimonials-image">
          <img
            src="/images/hotel/hotel-1.jpg"
            alt="Luxury aura bedding in a Norwegian hotel"
          />
        </div>

        {/* QUOTE */}
        <div className="aura-testimonials-content">
          <button
            className="aura-testimonials-arrow aura-testimonials-prev"
            aria-label="Previous testimonial"
          >
            ‹
          </button>

          <div className="aura-testimonials-text">
            <blockquote>
              “Our guests consistently highlight the exceptional comfort and
              quality of AURA.”
            </blockquote>

            <span className="aura-testimonials-author">
              BRITANNIA HOTEL, TRONDHEIM
            </span>
          </div>

          <div className="aura-testimonials-dots">
            <button
              className="aura-testimonials-dot active"
              aria-label="Slide 1"
            />
            <button className="aura-testimonials-dot" aria-label="Slide 2" />
            <button className="aura-testimonials-dot" aria-label="Slide 3" />
          </div>

          <button
            className="aura-testimonials-arrow aura-testimonials-next"
            aria-label="Next testimonial"
          >
            ›
          </button>
        </div>
      </section>
    </>
  );
}
