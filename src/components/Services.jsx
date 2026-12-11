import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaLeaf } from 'react-icons/fa6';
import { servicesData } from '../data/services';
import { ServiceIcon } from '../utils/serviceIcons';
import { useGsapContext } from '../hooks/useAnimations';

export default function Services() {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    (gsap) => {
      gsap.from('.services-heading', {
        scrollTrigger: {
          trigger: '.services-heading',
          start: 'top 85%',
          once: true,
        },
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.service-card', {
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 82%',
          once: true,
        },
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    },
    []
  );

  return (
    <section ref={sectionRef} id="services" className="py-16 lg:py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="services-heading text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-px w-12 bg-leaf/40" aria-hidden="true" />
            <FaLeaf className="w-4 h-4 text-leaf" aria-hidden="true" />
            <span className="h-px w-12 bg-leaf/40" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deep">
            Our Services
          </h2>
          <p className="mt-2 text-ink/80 text-base sm:text-lg">
            Gentle, Individualised &amp; Holistic Care
          </p>
        </div>

        {/* 6 Service Cards */}
        <div className="services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.slug}`}
              className="service-card group bg-cream/90 hover:bg-white rounded-2xl p-6 sm:p-7 border border-sage/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-sage/75 group-hover:bg-forest text-forest group-hover:text-white flex items-center justify-center transition-colors duration-300 mb-5">
                  <ServiceIcon iconKey={service.iconKey} className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-deep mb-2.5 group-hover:text-forest transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-ink/80 leading-relaxed">
                  {service.shortDesc}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between pt-4 border-t border-sage/60">
                <span className="text-xs font-semibold uppercase tracking-wider text-forest">
                  View Details
                </span>
                <span className="w-8 h-8 rounded-full bg-forest text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                  <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
