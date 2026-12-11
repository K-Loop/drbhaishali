import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarCheck, FaPhone, FaWhatsapp, FaArrowRight, FaLeaf } from 'react-icons/fa6';
import { CLINIC_INFO } from '../utils/constants';
import { useGsapContext } from '../hooks/useAnimations';

export default function AppointmentCTA() {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    (gsap) => {
      gsap.from('.cta-banner', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
        y: 24,
        opacity: 0,
        duration: 0.75,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    },
    []
  );

  return (
    <section ref={sectionRef} className="py-10 lg:py-14 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="cta-banner relative overflow-hidden rounded-3xl bg-gradient-to-r from-deep via-forest to-deep text-white px-6 py-8 sm:px-10 sm:py-10 lg:px-12 shadow-xl">
          {/* Subtle decorative leaves */}
          <FaLeaf
            className="pointer-events-none absolute -top-4 -left-4 w-24 h-24 text-white/5 rotate-45"
            aria-hidden="true"
          />
          <FaLeaf
            className="pointer-events-none absolute -bottom-5 -right-4 w-28 h-28 text-white/5 -rotate-12"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0">
                <FaCalendarCheck className="w-7 h-7 text-sage" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                  Book Your Appointment Today!
                </h2>
                <p className="text-sage/90 text-sm sm:text-base mt-1">
                  Connect with Dr. Baishali for personalised consultation.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 lg:gap-6">
              <a
                href={CLINIC_INFO.telHref}
                className="inline-flex items-center gap-2.5 text-xl sm:text-2xl font-bold tracking-wide text-white hover:text-sage transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-white text-deep flex items-center justify-center">
                  <FaPhone className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/consultation"
                  className="inline-flex items-center gap-2 bg-sage hover:bg-white text-deep font-semibold text-sm px-5 py-3 rounded-full transition-colors shadow-sm"
                >
                  <span>Book Appointment</span>
                  <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-deep hover:bg-cream font-semibold text-sm px-5 py-3 rounded-full transition-colors shadow-sm"
                >
                  <FaWhatsapp className="w-4 h-4 text-forest" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
