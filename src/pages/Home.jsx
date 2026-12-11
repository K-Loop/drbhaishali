import Hero from '../components/Hero';
import Services from '../components/Services';
import AboutDoctor from '../components/AboutDoctor';
import WhyChooseUs from '../components/WhyChooseUs';
import ConsultationJourney from '../components/ConsultationJourney';
import AppointmentForm from '../components/AppointmentForm';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import AppointmentCTA from '../components/AppointmentCTA';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <AboutDoctor />
      <WhyChooseUs />
      <ConsultationJourney />
      <AppointmentForm />
      <Testimonials />
      <FAQ />
      <AppointmentCTA />
      <Contact />
    </>
  );
}
