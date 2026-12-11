import { Link } from 'react-router-dom';
import { FaLeaf, FaCircleCheck, FaCalendarCheck, FaArrowRight } from 'react-icons/fa6';
import aboutDoctorImg from '../assets/images/about-doctor.webp';
import wellnessImg from '../assets/images/wellness-arrangement.webp';
import WhyChooseUs from '../components/WhyChooseUs';
import AppointmentCTA from '../components/AppointmentCTA';
import { CLINIC_INFO } from '../utils/constants';

export default function About() {
  return (
    <>
      <section className="py-12 lg:py-20 bg-gradient-to-b from-sage/40 to-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border-4 border-sage shadow-lg bg-white">
                <img
                  src={aboutDoctorImg}
                  alt="Dr. D. Baishali, BHMS in her homoeopathic consultation room"
                  className="w-full h-80 sm:h-96 object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 bg-sage text-deep px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
                <FaLeaf className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                <span>About the Practitioner</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-deep">
                {CLINIC_INFO.doctorName}, {CLINIC_INFO.qualification}
              </h1>

              <p className="font-script text-2xl sm:text-3xl text-forest">
                Your Health, Our Priority!
              </p>

              <p className="text-ink/85 text-base leading-relaxed">
                Dr. D. Baishali, BHMS, provides personalised homoeopathic consultation with an
                individualised approach to patient care. The focus is on understanding each
                patient&apos;s concerns and providing consultation tailored to their needs.
              </p>

              <p className="text-ink/85 text-base leading-relaxed">
                At {CLINIC_INFO.brandName}, consultations are welcoming for both adults and
                children, with convenient online appointment enquiries through WhatsApp as well as
                in-person visits subject to clinic confirmation.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'BHMS Qualified',
                  'Individualised Consultation',
                  'Patient-Centred Approach',
                  'Adults & Children Welcome',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-deep">
                    <FaCircleCheck className="w-4 h-4 text-leaf shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  to="/consultation"
                  className="inline-flex items-center gap-2 bg-forest hover:bg-deep text-white font-semibold px-6 py-3 rounded-full transition-colors shadow-sm"
                >
                  <FaCalendarCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Book Consultation</span>
                  <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 border border-forest/30 bg-white hover:bg-cream text-deep font-semibold px-6 py-3 rounded-full transition-colors"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Philosophy Card */}
          <div className="mt-14 bg-white rounded-3xl border border-sage p-6 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 overflow-hidden rounded-2xl border border-sage">
              <img
                src={wellnessImg}
                alt="Natural herbal mortar, pestle, and homoeopathic remedies"
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="md:col-span-8 space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-deep">
                Natural Healing • Living Better
              </h2>
              <p className="text-sm sm:text-base text-ink/85 leading-relaxed">
                Every consultation is built around attentive listening and respect for the
                patient&apos;s comfort. While homoeopathic consultations support individualised
                care, patients are always encouraged to seek appropriate emergency or specialist
                medical care whenever needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <AppointmentCTA />
    </>
  );
}
