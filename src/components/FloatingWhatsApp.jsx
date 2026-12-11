import { FaWhatsapp } from 'react-icons/fa6';
import { CLINIC_INFO } from '../utils/constants';

export default function FloatingWhatsApp() {
  return (
    <a
      href={CLINIC_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Dr. Baishali's Homoeopathy Corner"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-forest hover:bg-deep text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 ring-2 ring-white/80"
    >
      <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold">WhatsApp</span>
    </a>
  );
}
