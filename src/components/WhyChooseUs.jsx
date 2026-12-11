import { useRef } from 'react';
import {
  FaLeaf,
  FaUserCheck,
  FaHeartCircleCheck,
  FaHandHoldingMedical,
  FaUsers,
  FaLaptopMedical,
} from 'react-icons/fa6';
import { useGsapContext } from '../hooks/useAnimations';

const WHY_ITEMS = [
  {
    title: 'Individualised Consultation',
    desc: 'Every consultation is tailored to your personal health history and concerns.',
    Icon: FaUserCheck,
  },
  {
    title: 'Patient-Centred Care',
    desc: 'Attentive listening in a calm, respectful, and supportive environment.',
    Icon: FaHeartCircleCheck,
  },
  {
    title: 'Personalised Attention',
    desc: 'Unrushed one-on-one time focused on understanding the whole person.',
    Icon: FaHandHoldingMedical,
  },
  {
    title: 'Consultation for All Ages',
    desc: 'Thoughtful homoeopathic consultations for both adults and children.',
    Icon: FaUsers,
  },
  {
    title: 'Convenient Online Appointments',
    desc: 'Easy appointment enquiries via WhatsApp for online or clinic visits.',
    Icon: FaLaptopMedical,
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    (gsap) => {
      gsap.from('.why-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    },
    []
  );

  return (
    <section ref={sectionRef} className="py-14 lg:py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-px w-10 bg-leaf/40" aria-hidden="true" />
            <FaLeaf className="w-4 h-4 text-leaf" aria-hidden="true" />
            <span className="h-px w-10 bg-leaf/40" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deep">
            Why Choose Us?
          </h2>
        </div>

        <div className="bg-sage/65 border border-leaf/20 rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-forest/15">
            {WHY_ITEMS.map(({ title, desc, Icon }) => (
              <div
                key={title}
                className="why-item p-5 sm:p-6 flex flex-col items-center text-center transition-colors duration-200 hover:bg-white/45 rounded-2xl lg:rounded-none"
              >
                <div className="w-12 h-12 rounded-2xl bg-white text-forest flex items-center justify-center shadow-sm mb-4">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-lg font-bold text-deep mb-2 leading-snug">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-ink/80 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
