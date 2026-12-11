import { useState, useRef } from 'react';
import { FaChevronDown, FaLeaf } from 'react-icons/fa6';
import { faqsData } from '../data/faqs';
import { useGsapContext } from '../hooks/useAnimations';

export default function FAQ() {
  const [openId, setOpenId] = useState(faqsData[0].id);
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    (gsap) => {
      gsap.from('.faq-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    },
    []
  );

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section ref={sectionRef} id="faq" className="py-16 lg:py-20 bg-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-px w-10 bg-leaf/40" aria-hidden="true" />
            <FaLeaf className="w-4 h-4 text-leaf" aria-hidden="true" />
            <span className="h-px w-10 bg-leaf/40" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deep">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-ink/80 text-sm sm:text-base">
            Clear answers about individualised homoeopathic consultations and appointment booking.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqsData.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="faq-item bg-white rounded-2xl border border-sage shadow-sm overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer hover:bg-cream/50 transition-colors"
                >
                  <span className="font-serif text-lg sm:text-xl font-semibold text-deep">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen ? 'bg-forest text-white rotate-180' : 'bg-sage text-forest'
                    }`}
                  >
                    <FaChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-ink/80 leading-relaxed border-t border-sage/50">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
