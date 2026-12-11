export const CLINIC_INFO = {
  brandName: "Dr. Baishali's Homoeopathy Corner",
  doctorName: 'Dr. D. Baishali',
  qualification: 'BHMS',
  tagline: 'Healing Naturally • Living Better',
  phoneDisplay: '82600 26080',
  phoneFull: '+91 82600 26080',
  telHref: 'tel:+918260026080',
  whatsappUrl: 'https://wa.me/918260026080',
  instagramUrl: 'https://www.instagram.com/',
  medicalDisclaimer:
    'Medical Disclaimer: Information on this website is for general educational and appointment enquiry purposes only and does not constitute medical advice or a doctor-patient relationship. Homoeopathic consultations are individualised and do not guarantee specific outcomes or cures. For any medical emergency, please seek immediate in-person emergency care or call local emergency services.',
};

export function buildWhatsAppAppointmentUrl(formData) {
  const lines = [
    "Hello Dr. Baishali's Homoeopathy Corner, I would like to request an appointment:",
    `• Name: ${formData.fullName}`,
    `• Phone: ${formData.phone}`,
    `• Patient Age: ${formData.age}`,
    `• Consultation For: ${formData.consultationFor}`,
    `• Preferred Date: ${formData.preferredDate}`,
    `• Preferred Time: ${formData.preferredTime}`,
    `• Preferred Mode: ${formData.mode}`,
  ];

  if (formData.reason?.trim()) {
    lines.push(`• Brief Reason: ${formData.reason.trim()}`);
  }

  lines.push('(Please confirm availability for this slot.)');

  const encoded = encodeURIComponent(lines.join('\n'));
  return `${CLINIC_INFO.whatsappUrl}?text=${encoded}`;
}
