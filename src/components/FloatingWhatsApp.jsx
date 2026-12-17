import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppUrl } from '../config/siteConfig';

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shivalingam Plumbing Solutions on WhatsApp"
      className="hidden sm:flex fixed bottom-6 right-6 z-40 group items-center gap-2"
    >
      <span className="hidden md:inline-block opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 bg-[#0B2D4D] text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg pointer-events-none">
        Chat on WhatsApp
      </span>
      <span className="w-13 h-13 rounded-full bg-[#16C45B] hover:bg-[#13ae50] text-white flex items-center justify-center shadow-lg shadow-[#16C45B]/35 ring-2 ring-white transition-transform duration-200 group-hover:scale-110">
        <WhatsAppIcon className="w-6 h-6" />
      </span>
    </a>
  );
}
