import { useState, useRef } from 'react';
import {
  FaChevronLeft,
  FaChevronRight,
  FaUserShield,
  FaQuoteLeft,
  FaLeaf,
} from 'react-icons/fa6';
import gsap from 'gsap';
import { testimonialsData } from '../data/testimonials';
import { prefersReducedMotion } from '../hooks/useAnimations';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  const goTo = (nextIdx) => {
    const wrapped = (nextIdx + testimonialsData.length) % testimonialsData.length;
    setActiveIndex(wrapped);

    if (trackRef.current && !prefersReducedMotion()) {
      gsap.fromTo(
        trackRef.current,
        { opacity: 0.4, y: 8 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );
    }
  };

  // Show 3 cards on desktop starting from activeIndex
  const visibleItems = [0, 1, 2].map(
    (offset) => testimonialsData[(activeIndex + offset) % testimonialsData.length]
  );

  return (
    <section id="testimonials" className="py-16 lg:py-20 bg-cream/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-px w-10 bg-leaf/40" aria-hidden="true" />
            <FaLeaf className="w-4 h-4 text-leaf" aria-hidden="true" />
            <span className="h-px w-10 bg-leaf/40" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deep">
            What Our Patients Say
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink/70">
            Development placeholder layout — verified patient testimonials are published only with
            explicit patient authorisation.
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous testimonial"
            className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-sage text-deep hover:bg-forest hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
          >
            <FaChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={trackRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 flex-1"
          >
            {visibleItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className={`bg-white rounded-2xl p-6 border border-sage shadow-sm flex flex-col justify-between ${
                  idx > 0 ? 'hidden md:flex' : 'flex'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-sage text-forest flex items-center justify-center shrink-0">
                        <FaUserShield className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-deep">{item.displayName}</p>
                        <p className="text-xs text-leaf font-medium">{item.category}</p>
                      </div>
                    </div>
                    <FaQuoteLeft className="w-5 h-5 text-sage shrink-0" aria-hidden="true" />
                  </div>

                  <p className="text-sm text-ink/80 italic leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-sage/60">
                  <span className="inline-block text-[11px] font-medium uppercase tracking-wider text-ink/60 bg-cream px-2.5 py-1 rounded-full">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next testimonial"
            className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-sage text-deep hover:bg-forest hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
          >
            <FaChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {testimonialsData.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`View placeholder ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx ? 'w-7 bg-forest' : 'w-2.5 bg-leaf/35 hover:bg-leaf/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
