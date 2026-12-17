import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import SafeImage from './SafeImage';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppUrl } from '../config/siteConfig';

export default function ServiceModal({ service, onClose, onRequestQuote }) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-100"
          >
            {/* Header Image */}
            <div className="relative h-52 sm:h-60 w-full bg-[#0B2D4D]">
              <SafeImage
                src={service.image}
                alt={service.alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2D4D]/90 via-[#0B2D4D]/30 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0B2D4D] flex items-center justify-center shadow transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider bg-[#F59E0B] text-white px-2.5 py-0.5 rounded-full mb-1.5">
                  {service.category}
                </span>
                <h3
                  id="service-modal-title"
                  className="font-heading text-xl sm:text-2xl font-bold text-white"
                >
                  {service.title}
                </h3>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6">
              <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                {service.fullDesc}
              </p>

              <div className="mt-5">
                <h4 className="font-heading text-sm font-bold text-[#0B2D4D] uppercase tracking-wide mb-3">
                  Key Deliverables
                </h4>
                <ul className="space-y-2">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                <a
                  href={getWhatsAppUrl(
                    `Hello Shivalingam Plumbing Solutions, I would like to enquire about your ${service.title} service.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#16C45B] hover:bg-[#13ae50] text-white font-semibold text-sm px-5 py-3 rounded-full shadow-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestQuote(service.title);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0B2D4D] hover:bg-[#123E63] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors cursor-pointer"
                >
                  <span>Request Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
