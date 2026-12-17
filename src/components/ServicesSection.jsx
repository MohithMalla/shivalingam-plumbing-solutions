import React from 'react';
import { motion } from 'framer-motion';
import SafeImage from './SafeImage';
import WhatsAppIcon from './WhatsAppIcon';
import { SERVICES } from '../data/servicesData';
import { getWhatsAppUrl } from '../config/siteConfig';

export default function ServicesSection({ onKnowMore }) {
  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-7 sm:mb-12"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-[1.5px] w-10 sm:w-24 bg-gradient-to-r from-transparent to-[#F59E0B]" />
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0B2D4D]">
              Our Services
            </h2>
            <span className="h-[1.5px] w-10 sm:w-24 bg-gradient-to-l from-transparent to-[#F59E0B]" />
          </div>
          <p className="mt-2 text-sm sm:text-base text-slate-500 font-medium">
            Comprehensive Construction &amp; Plumbing Solutions
          </p>
        </motion.div>

        {/* Mobile: Sleek horizontal app-style cards | Tablet: 3-4 cols | Desktop: 7 cards in 1 row */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3.5 sm:gap-4 lg:gap-3.5">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: index * 0.04 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-[0_4px_18px_rgba(11,45,77,0.07)] hover:shadow-[0_10px_28px_rgba(11,45,77,0.13)] transition-all duration-300 md:hover:-translate-y-1 flex flex-row md:flex-col overflow-hidden group p-2.5 md:p-0 gap-3 md:gap-0 items-center md:items-stretch"
            >
              {/* Card Image */}
              <div className="shrink-0 md:p-2 md:pb-0">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-full md:h-32 xl:h-28 rounded-xl overflow-hidden bg-slate-100">
                  <SafeImage
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex-1 min-w-0 py-0.5 pr-1 md:p-3.5 md:pt-3 flex flex-col text-left md:text-center">
                <h3 className="font-heading text-[15px] md:text-[14.5px] xl:text-[13.5px] font-bold text-[#0B2D4D] leading-snug md:min-h-[38px] flex items-center md:justify-center">
                  {service.title}
                </h3>
                <p className="mt-1 md:mt-1.5 text-xs text-slate-500 leading-relaxed line-clamp-2 md:line-clamp-3 mb-2.5 md:mb-4">
                  {service.shortDesc}
                </p>

                {/* Action Buttons: side-by-side on mobile, stacked on tablet/desktop */}
                <div className="mt-auto flex flex-row md:flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => onKnowMore(service)}
                    className="flex-1 md:w-full min-h-[36px] md:min-h-0 bg-[#0B2D4D] hover:bg-[#123E63] text-white text-xs font-semibold py-2 px-3 rounded-lg md:rounded-full transition-colors duration-200 cursor-pointer active:scale-[0.98]"
                  >
                    Know More
                  </button>
                  <a
                    href={getWhatsAppUrl(
                      `Hello Shivalingam Plumbing Solutions, I would like to enquire about your ${service.title} service.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 md:w-full min-h-[36px] md:min-h-0 inline-flex items-center justify-center gap-1.5 bg-[#16C45B] hover:bg-[#13ae50] text-white text-xs font-semibold py-2 px-3 rounded-lg md:rounded-full transition-colors duration-200 shadow-xs active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>Enquire</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
