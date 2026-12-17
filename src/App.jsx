import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import ServicesSection from './components/ServicesSection';
import ServiceModal from './components/ServiceModal';
import AboutSection from './components/AboutSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import ProjectsGallerySection from './components/ProjectsGallerySection';
import HowWeWorkSection from './components/HowWeWorkSection';
import FooterSection from './components/FooterSection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import MobileActionBar from './components/MobileActionBar';

export default function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [enquiryService, setEnquiryService] = useState('');

  const scrollToEnquiryForm = (serviceTitle = '') => {
    if (serviceTitle) {
      setEnquiryService(serviceTitle);
    }
    const formEl = document.getElementById('enquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => {
        const selectEl = document.getElementById('enquiry-service');
        const nameEl = document.getElementById('enquiry-name');
        if (serviceTitle && nameEl) {
          nameEl.focus({ preventScroll: true });
        } else if (selectEl) {
          selectEl.focus({ preventScroll: true });
        }
      }, 450);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      {/* SECTION 1: Navigation Bar */}
      <Navbar onSelectService={(service) => setSelectedService(service)} />

      <main className="flex-1">
        {/* SECTION 2: Hero Banner */}
        <HeroBanner onSelectService={(service) => setSelectedService(service)} />

        {/* SECTION 3: Our Services */}
        <ServicesSection onKnowMore={(service) => setSelectedService(service)} />

        {/* SECTION 4: About Us */}
        <AboutSection />

        {/* SECTION 5: Why Choose Us */}
        <WhyChooseUsSection />

        {/* SECTION 6: Our Projects Gallery */}
        <ProjectsGallerySection />

        {/* SECTION 7: How We Work */}
        <HowWeWorkSection />
      </main>

      {/* SECTION 8: Multi-Column Footer + Enquiry Form */}
      <FooterSection
        preselectedService={enquiryService}
        onSelectService={(service) => setSelectedService(service)}
      />

      {/* Interactive Service Detail Modal */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuote={(serviceTitle) => scrollToEnquiryForm(serviceTitle)}
      />

      {/* Floating WhatsApp Quick Button (Tablet/Desktop) */}
      <FloatingWhatsApp />

      {/* Sticky Thumb-Friendly Action Bar (Mobile) */}
      <MobileActionBar onGetQuote={() => scrollToEnquiryForm()} />
    </div>
  );
}
