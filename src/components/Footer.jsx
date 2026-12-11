import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaInstagram, FaWhatsapp, FaLeaf } from 'react-icons/fa6';
import logoImg from '../assets/logo/dr-baishali-logo.png';
import { CLINIC_INFO } from '../utils/constants';
import { servicesData } from '../data/services';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-deep text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={logoImg}
                alt="Dr. Baishali's Homoeopathy Corner Logo"
                className="w-16 h-16 rounded-full object-contain bg-white p-0.5 shadow-md"
              />
            </Link>
            <p className="font-script text-2xl text-sage">{CLINIC_INFO.tagline}</p>
            <p className="text-xs text-white/75 leading-relaxed">
              {CLINIC_INFO.doctorName}, {CLINIC_INFO.qualification} — Personalised homoeopathic
              consultations for adults and children.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/" className="hover:text-sage transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-sage transition-colors">
                  About Dr. Baishali
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-sage transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/consultation" className="hover:text-sage transition-colors">
                  Online Consultation
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-sage transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-4">Our Services</h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {servicesData.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-sage transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li>
                <a
                  href={CLINIC_INFO.telHref}
                  className="inline-flex items-center gap-2.5 hover:text-sage transition-colors"
                >
                  <FaPhone className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                  <span>{CLINIC_INFO.phoneFull}</span>
                </a>
              </li>
              <li>
                <Link
                  to="/consultation"
                  className="inline-flex items-center gap-2.5 hover:text-sage transition-colors"
                >
                  <FaEnvelope className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                  <span>Book Online</span>
                </Link>
              </li>
            </ul>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-wider text-white/60 mb-2.5">Follow Us</p>
              <div className="flex items-center gap-3">
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-leaf flex items-center justify-center transition-colors"
                >
                  <FaInstagram className="w-4 h-4" />
                </a>
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-leaf flex items-center justify-center transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="py-5 border-b border-white/15">
          <p className="text-xs text-white/70 leading-relaxed">
            {CLINIC_INFO.medicalDisclaimer}
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <p>&copy; {CURRENT_YEAR} {CLINIC_INFO.brandName}. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5 text-sage/90">
            <span>Natural Healing. Lasting Wellness.</span>
            <FaLeaf className="w-3.5 h-3.5" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
}
