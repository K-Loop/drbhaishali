import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaCircleCheck, FaArrowRight, FaHeartPulse } from 'react-icons/fa6';
import aboutDoctorImg from '../assets/images/about-doctor.webp';
import wellnessImg from '../assets/images/wellness-arrangement.webp';
import { useGsapContext } from '../hooks/useAnimations';

export default function AboutDoctor() {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    (gsap) => {
      gsap.from('.about-left', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
        x: -30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.about-right', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
        x: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    },
    []
  );

  const highlights = [
    'BHMS Qualified',
    'Individualised Consultation',
    'Patient-Centred Approach',
  ];

  return (
    <section ref={sectionRef} id="about" className="py-16 lg:py-24 bg-cream/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-sm border border-sage/80 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Doctor Portrait */}
            <div className="about-left lg:col-span-4">
              <div className="relative overflow-hidden rounded-tl-3xl rounded-tr-[80px] rounded-bl-3xl rounded-br-[80px] border-4 border-sage shadow-md">
                <img
                  src={aboutDoctorImg}
                  alt="Dr. D. Baishali, BHMS in her homoeopathic consultation room"
                  loading="lazy"
                  className="w-full h-72 sm:h-80 object-cover object-top"
                />
              </div>
            </div>

            {/* Middle About Copy */}
            <div className="about-right lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 text-forest font-semibold text-sm">
                <FaLeaf className="w-4 h-4 text-leaf" aria-hidden="true" />
                <span className="uppercase tracking-wider">Meet Your Doctor</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deep">
                About Dr. Baishali
              </h2>

              <p className="text-ink/85 text-sm sm:text-base leading-relaxed">
                Dr. D. Baishali, BHMS, provides personalised homoeopathic consultation with an
                individualised approach to patient care. The focus is on understanding each
                patient&apos;s concerns and providing consultation tailored to their needs.
              </p>

              <ul className="space-y-2.5 pt-1">
                {highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-deep font-medium text-sm sm:text-base">
                    <FaCircleCheck className="w-4 h-4 text-leaf shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="font-script text-2xl sm:text-3xl text-forest pt-1">
                Your Health, Our Priority!
              </p>
            </div>

            {/* Right Botanical Wellness Card */}
            <div className="about-right lg:col-span-3">
              <div className="bg-gradient-to-b from-sage/75 to-sage/40 rounded-2xl p-5 border border-leaf/20 text-center space-y-4">
                <div className="w-11 h-11 rounded-full bg-white text-forest flex items-center justify-center mx-auto shadow-sm">
                  <FaHeartPulse className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="font-serif text-xl font-bold text-deep leading-snug">
                  Natural Healing for a Healthier Tomorrow
                </p>
                <div className="overflow-hidden rounded-xl border border-white/80 shadow-sm">
                  <img
                    src={wellnessImg}
                    alt="Natural herbal mortar, pestle, and homoeopathic glass bottles"
                    loading="lazy"
                    className="w-full h-28 object-cover"
                  />
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 bg-forest hover:bg-deep text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors w-full"
                >
                  <span>Learn More</span>
                  <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
