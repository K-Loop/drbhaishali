import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FaCalendarCheck,
  FaArrowRight,
  FaChevronDown,
  FaBars,
  FaXmark,
  FaPhone,
  FaLeaf,
} from 'react-icons/fa6';
import gsap from 'gsap';
import logoImg from '../assets/logo/dr-baishali-logo.png';
import { servicesData } from '../data/services';
import { ServiceIcon } from '../utils/serviceIcons';
import { CLINIC_INFO } from '../utils/constants';
import { prefersReducedMotion } from '../hooks/useAnimations';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [inTestimonials, setInTestimonials] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (location.pathname === '/') {
        const el = document.getElementById('testimonials');
        if (el) {
          const rect = el.getBoundingClientRect();
          setInTestimonials(rect.top <= 140 && rect.bottom >= 140);
        } else {
          setInTestimonials(false);
        }
      } else {
        setInTestimonials(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuRef.current || prefersReducedMotion()) return;
    if (mobileOpen) {
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' }
      );
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (!dropdownRef.current || prefersReducedMotion()) return;
    if (servicesOpen) {
      gsap.fromTo(
        dropdownRef.current,
        { opacity: 0, y: 8, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: 'power2.out' }
      );
    }
  }, [servicesOpen]);

  const closeMenus = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  const handleSectionOrRoute = (e, hashId) => {
    if (hashId && location.pathname === '/') {
      e.preventDefault();
      const target = document.getElementById(hashId);
      if (target) {
        if (window.__lenis) {
          window.__lenis.scrollTo(target, { offset: -80 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
      closeMenus();
      return;
    }
    if (hashId) {
      e.preventDefault();
      navigate(`/#${hashId}`);
      closeMenus();
    }
  };

  const isHomeActive = location.pathname === '/' && !inTestimonials;
  const isAboutActive = location.pathname === '/about';
  const isServicesActive = location.pathname.startsWith('/services');
  const isConsultationActive = location.pathname === '/consultation';
  const isTestimonialsActive = location.pathname === '/' && inTestimonials;
  const isContactActive = location.pathname === '/contact';

  const navLinkClass = (isActive) =>
    `relative px-3.5 py-1.5 rounded-full text-sm transition-all duration-200 group inline-flex items-center gap-1.5 ${
      isActive
        ? 'bg-forest text-white font-semibold shadow-sm'
        : 'text-ink hover:text-forest hover:bg-sage/60 font-medium'
    }`;

  const mobileLinkClass = (isActive) =>
    `px-3.5 py-2.5 rounded-xl text-base transition-colors ${
      isActive
        ? 'bg-forest text-white font-semibold'
        : 'text-ink font-medium hover:bg-cream hover:text-forest'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ivory/95 backdrop-blur-md shadow-sm border-b border-sage/80'
          : 'bg-ivory/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenus}
            className="flex items-center gap-3 shrink-0 group focus:outline-none"
            aria-label={CLINIC_INFO.brandName}
          >
            <img
              src={logoImg}
              alt="Dr. Baishali's Homoeopathy Corner Logo"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-contain shadow-sm ring-1 ring-forest/20 bg-white transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden xl:block">
              <p className="font-serif text-base font-bold text-deep leading-tight">
                Dr. Baishali&apos;s
              </p>
              <p className="text-xs text-leaf font-medium tracking-wide">
                Homoeopathy Corner
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Primary Navigation">
            <Link to="/" className={navLinkClass(isHomeActive)}>
              Home
            </Link>

            <Link to="/about" className={navLinkClass(isAboutActive)}>
              About
            </Link>

            {/* Enhanced Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => navigate('/services')}
                className={`${navLinkClass(isServicesActive)} cursor-pointer`}
                aria-expanded={servicesOpen}
              >
                <span>Services</span>
                <FaChevronDown
                  className={`w-3 h-3 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div ref={dropdownRef} className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[520px] z-50">
                  <div
                    className="bg-white rounded-3xl shadow-2xl border border-sage overflow-hidden"
                    onClick={closeMenus}
                  >
                    {/* Dropdown Header */}
                    <div className="bg-gradient-to-r from-sage/75 to-cream px-5 py-3.5 border-b border-sage flex items-center justify-between">
                      <div className="flex items-center gap-2 text-deep">
                        <FaLeaf className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                        <span className="text-xs font-bold uppercase tracking-wider">
                          Homoeopathic Care Services
                        </span>
                      </div>
                      <Link
                        to="/services"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-deep transition-colors"
                      >
                        <span>View All</span>
                        <FaArrowRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    </div>

                    {/* Two-Column Service Grid */}
                    <div className="p-3 grid grid-cols-2 gap-2">
                      {servicesData.map((service) => {
                        const isItemActive = location.pathname === `/services/${service.slug}`;
                        return (
                          <Link
                            key={service.id}
                            to={`/services/${service.slug}`}
                            className={`group flex items-start gap-3 p-3 rounded-2xl transition-all duration-200 ${
                              isItemActive
                                ? 'bg-sage/80 ring-1 ring-forest/30'
                                : 'hover:bg-cream/90'
                            }`}
                          >
                            <span
                              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                isItemActive
                                  ? 'bg-forest text-white'
                                  : 'bg-sage text-forest group-hover:bg-forest group-hover:text-white'
                              }`}
                            >
                              <ServiceIcon iconKey={service.iconKey} className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p
                                className={`text-sm font-semibold leading-snug ${
                                  isItemActive ? 'text-deep' : 'text-ink group-hover:text-forest'
                                }`}
                              >
                                {service.title}
                              </p>
                              <p className="text-[11px] text-ink/65 line-clamp-1 mt-0.5">
                                {service.shortDesc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Dropdown Footer CTA */}
                    <div className="bg-deep text-white px-5 py-3 flex items-center justify-between">
                      <span className="text-xs text-sage/90">
                        Not sure which consultation fits best?
                      </span>
                      <Link
                        to="/consultation"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold bg-sage text-deep hover:bg-white px-3.5 py-1.5 rounded-full transition-colors"
                      >
                        <span>Book Consultation</span>
                        <FaArrowRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/consultation" className={navLinkClass(isConsultationActive)}>
              Consultation
            </Link>

            <a
              href="/#testimonials"
              onClick={(e) => handleSectionOrRoute(e, 'testimonials')}
              className={navLinkClass(isTestimonialsActive)}
            >
              Testimonials
            </a>

            <Link to="/contact" className={navLinkClass(isContactActive)}>
              Contact
            </Link>
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="/#appointment"
              onClick={(e) => handleSectionOrRoute(e, 'appointment')}
              className="inline-flex items-center gap-2.5 bg-forest hover:bg-deep text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all duration-200"
            >
              <FaCalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>Book Appointment</span>
              <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-cream text-deep hover:bg-sage transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FaXmark className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          className="lg:hidden bg-ivory border-t border-sage shadow-lg px-4 pt-3 pb-6"
        >
          <nav
            className="flex flex-col gap-1"
            aria-label="Mobile Navigation"
            onClick={(e) => {
              if (e.target.closest('a')) closeMenus();
            }}
          >
            <Link to="/" className={mobileLinkClass(isHomeActive)}>
              Home
            </Link>
            <Link to="/about" className={mobileLinkClass(isAboutActive)}>
              About
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between cursor-pointer ${mobileLinkClass(
                  isServicesActive
                )}`}
              >
                <span>Services</span>
                <FaChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pl-3 mt-1.5 flex flex-col gap-1 border-l-2 border-sage ml-3">
                  <Link
                    to="/services"
                    className={`px-3 py-2 rounded-lg text-sm font-semibold ${
                      location.pathname === '/services'
                        ? 'bg-sage text-deep'
                        : 'text-forest hover:bg-cream'
                    }`}
                  >
                    All Services
                  </Link>
                  {servicesData.map((s) => (
                    <Link
                      key={s.id}
                      to={`/services/${s.slug}`}
                      className={`px-3 py-2 rounded-lg text-sm flex items-center gap-2.5 ${
                        location.pathname === `/services/${s.slug}`
                          ? 'bg-sage text-deep font-semibold'
                          : 'text-ink/90 hover:bg-cream'
                      }`}
                    >
                      <ServiceIcon iconKey={s.iconKey} className="w-3.5 h-3.5 text-forest" />
                      <span>{s.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/consultation" className={mobileLinkClass(isConsultationActive)}>
              Consultation
            </Link>
            <a
              href="/#testimonials"
              onClick={(e) => handleSectionOrRoute(e, 'testimonials')}
              className={mobileLinkClass(isTestimonialsActive)}
            >
              Testimonials
            </a>
            <Link to="/contact" className={mobileLinkClass(isContactActive)}>
              Contact
            </Link>

            <div className="mt-4 pt-4 border-t border-sage flex flex-col gap-2.5">
              <a
                href="/#appointment"
                onClick={(e) => handleSectionOrRoute(e, 'appointment')}
                className="w-full inline-flex items-center justify-center gap-2 bg-forest hover:bg-deep text-white font-semibold py-3 rounded-full transition-colors"
              >
                <FaCalendarCheck className="w-4 h-4" />
                <span>Book Appointment</span>
              </a>
              <a
                href={CLINIC_INFO.telHref}
                className="w-full inline-flex items-center justify-center gap-2 border border-forest text-forest font-semibold py-2.5 rounded-full hover:bg-sage/50 transition-colors"
              >
                <FaPhone className="w-3.5 h-3.5" />
                <span>Call {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
