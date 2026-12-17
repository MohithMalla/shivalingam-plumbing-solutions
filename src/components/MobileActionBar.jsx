import React from 'react';
import { Phone, ClipboardCheck } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

export default function MobileActionBar({ onGetQuote }) {
  return (
    <div
      className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-[0_-4px_20px_rgba(11,45,77,0.12)]"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:+${SITE_CONFIG.whatsappNumber}`}
          className="inline-flex items-center justify-center gap-1.5 bg-[#0B2D4D] text-white font-semibold text-xs py-2.5 px-2 rounded-xl shadow-xs active:scale-95 transition-transform"
        >
          <Phone className="w-3.5 h-3.5 text-[#F59E0B]" />
          <span>Call Now</span>
        </a>

        <button
          type="button"
          onClick={onGetQuote}
          className="inline-flex items-center justify-center gap-1.5 bg-[#F59E0B] text-white font-semibold text-xs py-2.5 px-2 rounded-xl shadow-xs active:scale-95 transition-transform cursor-pointer"
        >
          <ClipboardCheck className="w-3.5 h-3.5" />
          <span>Free Quote</span>
        </button>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 bg-[#16C45B] text-white font-semibold text-xs py-2.5 px-2 rounded-xl shadow-xs active:scale-95 transition-transform"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
