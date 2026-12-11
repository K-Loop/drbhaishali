import { useParams, Link } from 'react-router-dom';
import {
  FaLeaf,
  FaCircleCheck,
  FaArrowLeft,
  FaArrowRight,
  FaTriangleExclamation,
  FaCalendarCheck,
} from 'react-icons/fa6';
import { servicesData } from '../data/services';
import { ServiceIcon } from '../utils/serviceIcons';
import Services from '../components/Services';
import AppointmentForm from '../components/AppointmentForm';

export default function ServicesPage() {
  const { slug } = useParams();
  const selectedService = slug ? servicesData.find((s) => s.slug === slug) : null;

  if (slug && !selectedService) {
    return (
      <section className="py-20 bg-ivory text-center px-4">
        <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 border border-sage shadow-sm space-y-4">
          <h1 className="font-serif text-3xl font-bold text-deep">Service Not Found</h1>
          <p className="text-ink/80 text-sm">
            The service you are looking for could not be found. Please explore our available
            services below.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-forest text-white font-semibold px-6 py-3 rounded-full hover:bg-deep transition-colors"
          >
            <FaArrowLeft className="w-3.5 h-3.5" />
            <span>View All Services</span>
          </Link>
        </div>
      </section>
    );
  }

  if (selectedService) {
    const otherServices = servicesData.filter((s) => s.slug !== selectedService.slug);

    return (
      <>
        <section className="py-12 lg:py-20 bg-gradient-to-b from-sage/40 to-ivory">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-deep mb-6"
            >
              <FaArrowLeft className="w-3.5 h-3.5" />
              <span>All Services</span>
            </Link>

            <div className="bg-white rounded-3xl border border-sage p-6 sm:p-10 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-sage text-forest flex items-center justify-center shrink-0">
                  <ServiceIcon iconKey={selectedService.iconKey} className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-leaf">
                    Homoeopathic Consultation Service
                  </span>
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold text-deep mt-0.5">
                    {selectedService.title}
                  </h1>
                </div>
              </div>

              <p className="text-base sm:text-lg text-ink/85 leading-relaxed">
                {selectedService.overview}
              </p>

              <div className="bg-cream/70 rounded-2xl p-5 sm:p-6 border border-sage/80">
                <h2 className="font-serif text-xl font-bold text-deep mb-3">What to Expect</h2>
                <ul className="space-y-2.5">
                  {selectedService.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-deep font-medium">
                      <FaCircleCheck className="w-4 h-4 text-leaf shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/80 bg-amber-50/80 border border-amber-200 rounded-xl p-4">
                <FaTriangleExclamation
                  className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>{selectedService.note}</p>
              </div>

              <div className="pt-2">
                <a
                  href="#appointment"
                  className="inline-flex items-center gap-2 bg-forest hover:bg-deep text-white font-semibold px-7 py-3.5 rounded-full transition-colors shadow-sm"
                >
                  <FaCalendarCheck className="w-4 h-4" />
                  <span>Book Consultation for {selectedService.title}</span>
                </a>
              </div>
            </div>

            {/* Other Services */}
            <div className="mt-12">
              <h2 className="font-serif text-2xl font-bold text-deep mb-5">Other Services</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {otherServices.map((s) => (
                  <Link
                    key={s.id}
                    to={`/services/${s.slug}`}
                    className="group bg-white hover:bg-cream rounded-2xl p-5 border border-sage transition-colors flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-sage text-forest flex items-center justify-center shrink-0">
                        <ServiceIcon iconKey={s.iconKey} className="w-5 h-5" />
                      </span>
                      <span className="font-serif text-lg font-bold text-deep group-hover:text-forest">
                        {s.title}
                      </span>
                    </div>
                    <FaArrowRight className="w-3.5 h-3.5 text-forest shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <AppointmentForm />
      </>
    );
  }

  return (
    <>
      <section className="pt-12 pb-4 bg-gradient-to-b from-sage/40 to-ivory text-center px-4">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-sage text-deep px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <FaLeaf className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
            <span>Personalised Homoeopathic Care</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-deep">
            Homoeopathic Consultation Services
          </h1>
          <p className="mt-3 text-ink/80 text-base sm:text-lg">
            Select any service below to read more about the consultation process and book an
            appointment with Dr. D. Baishali, BHMS.
          </p>
        </div>
      </section>
      <Services />
      <AppointmentForm />
    </>
  );
}
