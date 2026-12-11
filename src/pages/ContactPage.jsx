import { FaLeaf } from 'react-icons/fa6';
import Contact from '../components/Contact';
import AppointmentForm from '../components/AppointmentForm';

export default function ContactPage() {
  return (
    <>
      <section className="pt-12 pb-4 bg-gradient-to-b from-sage/40 to-ivory text-center px-4">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-sage text-deep px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <FaLeaf className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
            <span>Contact Dr. Baishali&apos;s Homoeopathy Corner</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-deep">Contact Us</h1>
          <p className="mt-3 text-ink/80 text-base sm:text-lg">
            Connect with Dr. D. Baishali, BHMS by phone or WhatsApp for consultation enquiries.
          </p>
        </div>
      </section>
      <Contact />
      <AppointmentForm />
    </>
  );
}
