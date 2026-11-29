import "./testimonials-section.css";

export default function TestimonialsSection() {
  return (
    <section className="sova-testimonials">
      {/* IMAGE */}
      <div className="sova-testimonials-image">
        <img
          src="/images/hotel/hotel-1.jpg"
          alt="Luxury SOVA bedding in a Norwegian hotel"
        />
      </div>

      {/* QUOTE */}
      <div className="sova-testimonials-content">
        <button
          className="sova-testimonials-arrow sova-testimonials-prev"
          aria-label="Previous testimonial"
        >
          ‹
        </button>

        <div className="sova-testimonials-text">
          <blockquote>
            “Our guests consistently highlight the exceptional comfort and
            quality of SOVA.”
          </blockquote>

          <span className="sova-testimonials-author">
            BRITANNIA HOTEL, TRONDHEIM
          </span>
        </div>

        <div className="sova-testimonials-dots">
          <button
            className="sova-testimonials-dot active"
            aria-label="Slide 1"
          />
          <button className="sova-testimonials-dot" aria-label="Slide 2" />
          <button className="sova-testimonials-dot" aria-label="Slide 3" />
        </div>

        <button
          className="sova-testimonials-arrow sova-testimonials-next"
          aria-label="Next testimonial"
        >
          ›
        </button>
      </div>
    </section>
  );
}
