import { useRef } from 'react';
import {
  FaLeaf,
  FaCalendarCheck,
  FaArrowRight,
  FaPhone,
  FaHandHoldingHeart,
  FaChildReaching,
  FaUserDoctor,
} from 'react-icons/fa6';
import heroImage from '../assets/images/hero-homoeopathy.webp';
import { CLINIC_INFO } from '../utils/constants';
import { useGsapContext } from '../hooks/useAnimations';

export default function Hero() {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    (gsap) => {
      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-image-wrap', {
        scale: 0.96,
        opacity: 0,
        x: 24,
        duration: 0.9,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-float-leaf', {
        y: -8,
        rotation: 4,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.5,
      });
    },
    []
  );

  const scrollToAppointment = (e) => {
    e.preventDefault();
    const el = document.getElementById('appointment');
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -80 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-ivory via-ivory to-sage/45 pt-8 pb-16 lg:pt-12 lg:pb-24"
    >
      {/* Subtle floating botanical accents */}
      <div
        className="hero-float-leaf pointer-events-none hidden md:block absolute top-14 left-6 text-leaf/25"
        aria-hidden="true"
      >
        <FaLeaf className="w-10 h-10 -rotate-45" />
      </div>
      <div
        className="hero-float-leaf pointer-events-none hidden md:block absolute bottom-12 left-1/3 text-leaf/20"
        aria-hidden="true"
      >
        <FaLeaf className="w-8 h-8 rotate-12" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="hero-stagger inline-flex items-center gap-2 bg-sage/85 border border-leaf/25 text-deep px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase">
              <FaLeaf className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
              <span>Healing Naturally • Living Better</span>
            </div>

            <div className="hero-stagger space-y-2">
              <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl font-bold text-deep leading-[1.12] tracking-tight">
                Dr. D. Baishali&apos;s
                <span className="block">Homoeopathy Corner</span>
              </h1>
              <p className="font-script text-2xl sm:text-3xl lg:text-4xl text-forest pt-1">
                Personalised Homoeopathic Care
              </p>
            </div>

            <p className="hero-stagger text-base sm:text-lg text-ink/85 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Individualised consultation for a healthier, happier life — for both adults and
              children.
            </p>

            {/* Three Key Highlights */}
            <div className="hero-stagger flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-1">
              <div className="flex items-center gap-2.5 text-sm font-medium text-deep">
                <span className="w-9 h-9 rounded-full bg-sage flex items-center justify-center text-forest shrink-0">
                  <FaHandHoldingHeart className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>Personalised Care</span>
              </div>

              <div className="flex items-center gap-2.5 text-sm font-medium text-deep">
                <span className="w-9 h-9 rounded-full bg-sage flex items-center justify-center text-forest shrink-0">
                  <FaChildReaching className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>Adults &amp; Children</span>
              </div>

              <div className="flex items-center gap-2.5 text-sm font-medium text-deep">
                <span className="w-9 h-9 rounded-full bg-sage flex items-center justify-center text-forest shrink-0">
                  <FaUserDoctor className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>Individualised Consultation</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="hero-stagger flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#appointment"
                onClick={scrollToAppointment}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-forest hover:bg-deep text-white font-semibold px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200"
              >
                <FaCalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>Book Appointment</span>
                <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={CLINIC_INFO.telHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white/90 hover:bg-cream text-deep border border-forest/30 font-semibold px-7 py-3.5 rounded-full shadow-sm transition-all duration-200"
              >
                <FaPhone className="w-4 h-4 text-forest" aria-hidden="true" />
                <span>Call {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Asymmetric Curved Image */}
          <div className="lg:col-span-6 relative">
            <div className="hero-image-wrap relative mx-auto max-w-xl lg:max-w-none">
              <div className="relative overflow-hidden rounded-tl-[110px] rounded-bl-[140px] rounded-tr-3xl rounded-br-3xl border-4 border-sage shadow-2xl bg-cream">
                <img
                  src={heroImage}
                  alt="Homoeopathy wellness arrangement with amber glass medicine bottle, white globules, ceramic mortar and pestle, chamomile flowers, and homoeopathy books"
                  className="w-full h-[320px] sm:h-[400px] lg:h-[450px] object-cover object-center"
                />
              </div>

              {/* Floating Leaf Decoration on Image Edge */}
              <div
                className="hero-float-leaf absolute -top-4 -right-3 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-md border border-sage text-forest"
                aria-hidden="true"
              >
                <FaLeaf className="w-5 h-5" />
              </div>
              <div
                className="hero-float-leaf absolute -bottom-3 left-8 bg-forest text-white px-4 py-2 rounded-full shadow-md text-xs font-medium tracking-wide"
              >
                Dr. D. Baishali, BHMS
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
