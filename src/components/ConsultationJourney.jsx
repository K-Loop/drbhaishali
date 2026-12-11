import { useRef } from 'react';
import {
  FaCalendarPlus,
  FaClipboardList,
  FaUserDoctor,
  FaCalendarCheck,
  FaLeaf,
} from 'react-icons/fa6';
import { useGsapContext } from '../hooks/useAnimations';

const STEPS = [
  {
    number: '01',
    title: 'Book an Appointment',
    desc: 'Submit your preferred date and time through our enquiry form or message us on WhatsApp.',
    Icon: FaCalendarPlus,
  },
  {
    number: '02',
    title: 'Share Your Health Concerns',
    desc: 'Discuss your symptoms, medical background, and daily routine in a calm, unhurried setting.',
    Icon: FaClipboardList,
  },
  {
    number: '03',
    title: 'Individualised Consultation',
    desc: 'Dr. D. Baishali evaluates your complete profile to create a personalised homoeopathic plan.',
    Icon: FaUserDoctor,
  },
  {
    number: '04',
    title: 'Follow-Up as Advised',
    desc: 'Stay connected for scheduled follow-up reviews to monitor progress and adjust care as needed.',
    Icon: FaCalendarCheck,
  },
];

export default function ConsultationJourney() {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    (gsap) => {
      gsap.from('.journey-step', {
        scrollTrigger: {
          trigger: '.journey-grid',
          start: 'top 82%',
          once: true,
        },
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    },
    []
  );

  return (
    <section ref={sectionRef} className="py-16 lg:py-20 bg-cream/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-px w-10 bg-leaf/40" aria-hidden="true" />
            <FaLeaf className="w-4 h-4 text-leaf" aria-hidden="true" />
            <span className="h-px w-10 bg-leaf/40" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deep">
            Your Consultation Journey
          </h2>
          <p className="mt-2 text-ink/80 text-base">
            A clear, supportive four-step process from enquiry to follow-up.
          </p>
        </div>

        <div className="journey-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map(({ number, title, desc, Icon }) => (
            <div
              key={number}
              className="journey-step relative bg-white rounded-2xl p-6 border border-sage shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-sage text-forest flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-serif text-3xl font-bold text-leaf/40">{number}</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-deep mb-2">{title}</h3>
              <p className="text-sm text-ink/80 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
