import { useRef } from 'react';
import {
  FaUserDoctor,
  FaPhone,
  FaWhatsapp,
  FaInstagram,
  FaCalendarCheck,
  FaLeaf,
} from 'react-icons/fa6';
import { CLINIC_INFO } from '../utils/constants';
import { useGsapContext } from '../hooks/useAnimations';

export default function Contact() {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    (gsap) => {
      gsap.from('.contact-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    },
    []
  );

  const scrollToAppointment = (e) => {
    const el = document.getElementById('appointment');
    if (el) {
      e.preventDefault();
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -80 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="py-16 lg:py-20 bg-cream/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-px w-10 bg-leaf/40" aria-hidden="true" />
            <FaLeaf className="w-4 h-4 text-leaf" aria-hidden="true" />
            <span className="h-px w-10 bg-leaf/40" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deep">Get in Touch</h2>
          <p className="mt-2 text-ink/80 text-base">
            Reach out for appointment enquiries, online consultations, or general clinic
            questions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Doctor Info */}
          <div className="contact-card bg-white rounded-2xl p-7 border border-sage shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sage text-forest flex items-center justify-center mb-4">
                <FaUserDoctor className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-bold text-deep mb-2">Practitioner</h3>
              <p className="font-semibold text-forest text-base">
                {CLINIC_INFO.doctorName}, {CLINIC_INFO.qualification}
              </p>
              <p className="text-sm text-ink/80 mt-2 leading-relaxed">
                Personalised homoeopathic consultations for adults and children.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-sage/60">
              <a
                href="#appointment"
                onClick={scrollToAppointment}
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-deep transition-colors"
              >
                <FaCalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>Request Appointment</span>
              </a>
            </div>
          </div>

          {/* Phone & WhatsApp */}
          <div className="contact-card bg-white rounded-2xl p-7 border border-sage shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sage text-forest flex items-center justify-center mb-4">
                <FaPhone className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-bold text-deep mb-2">Phone &amp; WhatsApp</h3>
              <a
                href={CLINIC_INFO.telHref}
                className="text-lg font-bold text-forest hover:underline block"
              >
                {CLINIC_INFO.phoneFull}
              </a>
              <p className="text-sm text-ink/80 mt-2 leading-relaxed">
                Online appointment enquiries are available through WhatsApp. Slots are confirmed by
                the clinic.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-sage/60 flex flex-wrap gap-3">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-forest hover:bg-deep text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors"
              >
                <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={CLINIC_INFO.telHref}
                className="inline-flex items-center gap-2 border border-forest text-forest hover:bg-sage/40 text-xs font-semibold px-4 py-2 rounded-full transition-colors"
              >
                <FaPhone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Connect Online */}
          <div className="contact-card bg-white rounded-2xl p-7 border border-sage shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sage text-forest flex items-center justify-center mb-4">
                <FaInstagram className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-bold text-deep mb-2">Connect Online</h3>
              <p className="text-sm text-ink/80 leading-relaxed">
                Follow Dr. Baishali&apos;s Homoeopathy Corner on Instagram for wellness updates and
                consultation announcements.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-sage/60">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-deep transition-colors"
              >
                <FaInstagram className="w-4 h-4" aria-hidden="true" />
                <span>Follow on Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
