import { FaLeaf } from 'react-icons/fa6';
import ConsultationJourney from '../components/ConsultationJourney';
import AppointmentForm from '../components/AppointmentForm';
import FAQ from '../components/FAQ';

export default function Consultation() {
  return (
    <>
      <section className="pt-12 pb-6 bg-gradient-to-b from-sage/40 to-ivory text-center px-4">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-sage text-deep px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <FaLeaf className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
            <span>Individualised Consultation</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-deep">
            Online &amp; Clinic Consultations
          </h1>
          <p className="mt-3 text-ink/80 text-base sm:text-lg">
            Request an appointment for adults or children. All appointment enquiries are confirmed
            directly by the clinic.
          </p>
        </div>
      </section>
      <ConsultationJourney />
      <AppointmentForm />
      <FAQ />
    </>
  );
}
