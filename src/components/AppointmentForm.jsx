import { useState, useRef } from 'react';
import {
  FaCalendarCheck,
  FaWhatsapp,
  FaCircleInfo,
  FaTriangleExclamation,
  FaLeaf,
} from 'react-icons/fa6';
import { buildWhatsAppAppointmentUrl, CLINIC_INFO } from '../utils/constants';
import { useGsapContext } from '../hooks/useAnimations';

const TODAY_STR = new Date().toISOString().split('T')[0];

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  age: '',
  consultationFor: 'Adult',
  preferredDate: '',
  preferredTime: 'Morning (10:00 AM – 1:00 PM)',
  mode: 'Online',
  reason: '',
};

export default function AppointmentForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    (gsap) => {
      gsap.from('.appointment-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    },
    []
  );

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter the patient or guardian full name.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    const ageNum = Number(formData.age);
    if (!formData.age || Number.isNaN(ageNum) || ageNum < 0 || ageNum > 120) {
      nextErrors.age = 'Please enter a valid age (0–120).';
    }
    if (!formData.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred appointment date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const waUrl = buildWhatsAppAppointmentUrl(formData);
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const inputBase =
    'w-full rounded-xl border border-sage bg-ivory/60 px-4 py-3 text-sm text-ink placeholder:text-ink/45 focus:outline-none focus:ring-2 focus:ring-forest/40 focus:border-forest transition-colors';

  return (
    <section ref={sectionRef} id="appointment" className="py-16 lg:py-24 bg-ivory">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-forest text-sm font-semibold mb-2">
            <FaLeaf className="w-4 h-4 text-leaf" aria-hidden="true" />
            <span className="uppercase tracking-wider">Online Appointments</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deep">
            Book Your Consultation
          </h2>
          <p className="mt-2 text-ink/80 text-base">
            Take the first step towards personalised care. Connect with Dr. Baishali for an
            appointment.
          </p>
        </div>

        <div className="appointment-card bg-white rounded-3xl shadow-md border border-sage p-6 sm:p-10">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-semibold text-deep mb-1.5">
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className={inputBase}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-deep mb-1.5">
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className={inputBase}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                )}
              </div>

              {/* Patient Age */}
              <div>
                <label htmlFor="age" className="block text-sm font-semibold text-deep mb-1.5">
                  Patient Age <span className="text-red-600">*</span>
                </label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  min="0"
                  max="120"
                  required
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Age in years"
                  className={inputBase}
                />
                {errors.age && <p className="mt-1 text-xs text-red-600">{errors.age}</p>}
              </div>

              {/* Consultation For */}
              <div>
                <label
                  htmlFor="consultationFor"
                  className="block text-sm font-semibold text-deep mb-1.5"
                >
                  Consultation For <span className="text-red-600">*</span>
                </label>
                <select
                  id="consultationFor"
                  name="consultationFor"
                  value={formData.consultationFor}
                  onChange={handleChange}
                  className={inputBase}
                >
                  <option value="Adult">Adult</option>
                  <option value="Child">Child</option>
                </select>
              </div>

              {/* Preferred Date */}
              <div>
                <label
                  htmlFor="preferredDate"
                  className="block text-sm font-semibold text-deep mb-1.5"
                >
                  Preferred Appointment Date <span className="text-red-600">*</span>
                </label>
                <input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  min={TODAY_STR}
                  required
                  value={formData.preferredDate}
                  onChange={handleChange}
                  className={inputBase}
                />
                {errors.preferredDate && (
                  <p className="mt-1 text-xs text-red-600">{errors.preferredDate}</p>
                )}
              </div>

              {/* Preferred Time */}
              <div>
                <label
                  htmlFor="preferredTime"
                  className="block text-sm font-semibold text-deep mb-1.5"
                >
                  Preferred Time <span className="text-red-600">*</span>
                </label>
                <select
                  id="preferredTime"
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleChange}
                  className={inputBase}
                >
                  <option value="Morning (10:00 AM – 1:00 PM)">Morning (10:00 AM – 1:00 PM)</option>
                  <option value="Afternoon (2:00 PM – 5:00 PM)">Afternoon (2:00 PM – 5:00 PM)</option>
                  <option value="Evening (5:30 PM – 8:00 PM)">Evening (5:30 PM – 8:00 PM)</option>
                </select>
              </div>
            </div>

            {/* Consultation Mode */}
            <div>
              <span className="block text-sm font-semibold text-deep mb-2">
                Consultation Mode <span className="text-red-600">*</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { value: 'Online', label: 'Online Consultation (Video / Phone)' },
                  {
                    value: 'In-Person (Subject to clinic confirmation)',
                    label: 'In-Person (Subject to clinic confirmation)',
                  },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                      formData.mode === option.value
                        ? 'border-forest bg-sage/50 text-deep font-medium'
                        : 'border-sage bg-ivory/40 text-ink/85 hover:bg-cream/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="mode"
                      value={option.value}
                      checked={formData.mode === option.value}
                      onChange={handleChange}
                      className="accent-forest w-4 h-4"
                    />
                    <span className="text-sm">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Reason */}
            <div>
              <label htmlFor="reason" className="block text-sm font-semibold text-deep mb-1.5">
                Brief Reason for Consultation (Optional)
              </label>
              <textarea
                id="reason"
                name="reason"
                rows={3}
                value={formData.reason}
                onChange={handleChange}
                placeholder="Share a brief summary (e.g., general wellness, seasonal concerns). Please do not include sensitive medical reports here."
                className={inputBase}
              />
            </div>

            {/* Privacy & Confirmation Notices */}
            <div className="space-y-3">
              <div className="flex items-start gap-2.5 text-xs text-ink/80 bg-cream/80 border border-sage rounded-xl p-3.5">
                <FaCircleInfo className="w-4 h-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Submitting this form prepares an appointment enquiry on WhatsApp. Your
                  appointment is <strong>not confirmed</strong> until the clinic confirms your
                  requested time slot.
                </p>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-ink/80 bg-amber-50/80 border border-amber-200 rounded-xl p-3.5">
                <FaTriangleExclamation
                  className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>
                  <strong>Medical Emergency Notice:</strong> Emergency symptoms require immediate
                  in-person medical attention and should not be handled through an online
                  appointment enquiry.
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-forest hover:bg-deep text-white font-semibold px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
                <span>Request Appointment via WhatsApp</span>
              </button>

              <p className="text-xs text-ink/70">
                Or call directly:{' '}
                <a href={CLINIC_INFO.telHref} className="font-semibold text-forest hover:underline">
                  {CLINIC_INFO.phoneFull}
                </a>
              </p>
            </div>
          </form>

          {/* Submission Feedback */}
          {submittedUrl && (
            <div
              role="status"
              className="mt-6 p-4 rounded-2xl bg-sage/60 border border-forest/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <FaCalendarCheck className="w-5 h-5 text-forest shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-deep">
                    Appointment Enquiry Prepared (Pending Clinic Confirmation)
                  </p>
                  <p className="text-xs text-ink/80 mt-0.5">
                    If WhatsApp did not open automatically, click the button to send your enquiry.
                  </p>
                </div>
              </div>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 bg-forest text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-deep transition-colors"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>Open WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
