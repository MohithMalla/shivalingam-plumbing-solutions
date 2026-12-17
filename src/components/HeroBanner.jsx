import React from 'react';
import { motion } from 'framer-motion';
import { Award, Handshake, HardHat, ArrowRight } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import SafeImage from './SafeImage';
import { SERVICES } from '../data/servicesData';
import { HERO_SLIDES } from '../data/projectsData';
import { getWhatsAppUrl } from '../config/siteConfig';

const TRUST_INDICATORS = [
  {
    icon: Award,
    line1: 'Quality',
    line2: 'Workmanship',
  },
  {
    icon: Handshake,
    line1: 'Reliable',
    line2: 'Service',
  },
  {
    icon: HardHat,
    line1: 'Professional',
    line2: 'Execution',
  },
];

const HERO_SERVICE_LABELS = {
  'plumbing-work': ['Plumbing', 'Work'],
  waterproofing: ['Waterproofing', ''],
  'core-cutting': ['Core', 'Cutting'],
  'slab-cutting': ['Slab', 'Cutting'],
  'builder-constructions': ['Building', 'Construction'],
  'house-plans': ['House', 'Plans'],
  'centring-work': ['Centring', 'Work'],
};

export default function HeroBanner({ onSelectService }) {
  const heroPhoto = HERO_SLIDES[0];

  const handleMiniCardClick = (service) => {
    if (onSelectService) {
      onSelectService(service);
    }
  };

  return (
    <section
      id="home"
      className="relative w-full bg-white lg:bg-[#0B2D4D] overflow-hidden"
    >
      {/* ==================== MOBILE & TABLET IMMERSIVE HERO (<lg) ==================== */}
      <div className="lg:hidden">
        {/* Top House Showcase with Diagonal Orange + Navy Transition */}
        <div className="relative h-[220px] sm:h-[290px] w-full bg-[#0B2D4D] overflow-hidden">
          <SafeImage
            src={heroPhoto.image}
            alt={heroPhoto.alt}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,45,77,0.12) 0%, rgba(11,45,77,0.25) 60%, rgba(11,45,77,0.85) 100%)',
            }}
          />
          {/* Angled Orange Divider Stripe */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[#F59E0B]"
            style={{ clipPath: 'polygon(0 58%, 100% 0, 100% 24%, 0 82%)' }}
            aria-hidden="true"
          />
          {/* Angled Navy Merge */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[#0B2D4D]"
            style={{ clipPath: 'polygon(0 78%, 100% 20%, 100% 100%, 0 100%)' }}
            aria-hidden="true"
          />
        </div>

        {/* Navy Mobile Content Block */}
        <div
          className="relative bg-[#0B2D4D] px-4 sm:px-6 pt-1 pb-11 overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 80% 15%, #123E63 0%, #0B2D4D 65%, #08223A 100%)',
          }}
        >
          {/* Faint Blueprint Line Art */}
          <svg
            viewBox="0 0 360 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute right-0 bottom-4 w-72 h-auto opacity-[0.09] text-sky-200"
            aria-hidden="true"
          >
            <path
              d="M20 130H340M45 130V65L110 35L175 65V130M175 78H285V130"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 max-w-xl mx-auto"
          >
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="w-7 h-[2.5px] bg-[#F59E0B] rounded-full shrink-0" />
              <span className="text-[#F59E0B] text-[11px] sm:text-xs font-bold tracking-[0.12em] uppercase">
                Your Trusted Construction Partner
              </span>
            </div>

            <h1 className="font-heading text-[27px] sm:text-4xl font-extrabold leading-[1.13] tracking-tight text-white">
              Building Your Dreams,
              <span className="block mt-1">
                Creating <span className="text-[#F59E0B]">Lasting</span>
              </span>
              <span className="block text-[#F59E0B]">Foundations.</span>
            </h1>

            <p className="mt-3 text-sm sm:text-[15px] text-slate-200/95 leading-relaxed">
              From expert plumbing and waterproofing to complete construction
              solutions, we bring quality workmanship and reliability to every
              project.
            </p>

            {/* Primary CTA */}
            <div className="mt-5">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-3 rounded-full border-2 border-[#F59E0B] bg-[#0B2D4D]/95 hover:bg-[#123E63] text-white pl-2 pr-5 py-2 shadow-lg shadow-black/25 active:scale-[0.99] transition-all"
              >
                <span className="w-9 h-9 rounded-full bg-[#16C45B] flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-5 h-5 text-white" />
                </span>
                <span className="font-heading font-semibold text-sm">
                  Chat on WhatsApp
                </span>
                <ArrowRight className="w-4 h-4 text-white" />
              </a>
            </div>

            {/* Glassmorphic 3-Badge Trust Strip */}
            <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-[#123E63]/65 border border-white/15 p-3 backdrop-blur-sm">
              {TRUST_INDICATORS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.line1}
                    className="flex flex-col items-center text-center gap-1"
                  >
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#F59E0B]" />
                    <div className="text-[11px] sm:text-xs leading-tight text-white">
                      <div className="font-semibold">{item.line1}</div>
                      <div className="text-slate-200">{item.line2}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Overlapping Floating Quick Service Explorer Sheet */}
        <div className="relative z-20 -mt-6 mx-3 sm:mx-6 mb-2">
          <div className="bg-white rounded-2xl shadow-[0_12px_32px_rgba(11,45,77,0.16)] border border-slate-100 p-2.5 sm:p-3">
            <div className="flex items-center justify-between px-1 pb-2">
              <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-[#0B2D4D]">
                Quick Service Explorer
              </span>
              <span className="text-[11px] font-medium text-[#F59E0B]">
                Swipe &amp; tap →
              </span>
            </div>
            <div className="flex gap-2 overflow-x-auto snap-x snap-mandatory no-scrollbar">
              {SERVICES.map((service) => {
                const [labelLine1, labelLine2] = HERO_SERVICE_LABELS[service.id] || [
                  service.title,
                  '',
                ];
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleMiniCardClick(service)}
                    className="snap-start shrink-0 w-[104px] sm:w-[116px] group flex flex-col items-center text-center rounded-xl bg-[#F5F7FA]/70 hover:bg-[#F5F7FA] p-1.5 transition-colors cursor-pointer"
                  >
                    <div className="w-full h-16 rounded-lg overflow-hidden bg-slate-100">
                      <SafeImage
                        src={service.image}
                        alt={service.alt}
                        loading="eager"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="mt-1.5 font-heading text-[11px] font-bold text-[#0B2D4D] leading-tight">
                      {labelLine1}
                      {labelLine2 && <span className="block">{labelLine2}</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ==================== DESKTOP SPLIT HERO (lg+) ==================== */}
      <div className="hidden lg:flex relative w-full min-h-[600px] xl:min-h-[630px] flex-col justify-between">
        {/* Full-Bleed House Background on Right */}
        <div className="absolute inset-0 z-0">
          <SafeImage
            src={heroPhoto.image}
            alt={heroPhoto.alt}
            loading="eager"
            className="w-full h-full object-cover object-right"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(11,45,77,0.95) 0%, rgba(11,45,77,0.5) 44%, rgba(11,45,77,0) 58%)',
            }}
          />
        </div>

        {/* Orange Diagonal Border Stripe */}
        <div
          className="absolute inset-0 z-10 pointer-events-none bg-[#F59E0B]"
          style={{ clipPath: 'polygon(0 0, 49.4% 0, 41.2% 100%, 0 100%)' }}
          aria-hidden="true"
        />

        {/* Dark Navy Diagonal Left Panel */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            clipPath: 'polygon(0 0, 48.7% 0, 40.5% 100%, 0 100%)',
            background:
              'radial-gradient(circle at 22% 28%, #123E63 0%, #0B2D4D 60%, #08223A 100%)',
          }}
          aria-hidden="true"
        />

        {/* Architectural Blueprint Wireframe */}
        <svg
          viewBox="0 0 520 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute left-0 bottom-0 z-10 w-[440px] xl:w-[500px] h-auto opacity-[0.11] text-sky-200"
          aria-hidden="true"
        >
          <path
            d="M15 190H480M35 190V95L125 52L215 95V190M215 110H365V190M70 190V132H115V190M145 125H185V165H145V125ZM245 130H285V165H245V130ZM305 130H340V165H305V130ZM50 100L125 65L200 100M215 110L290 78L365 110"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path
            d="M125 52V32M108 42H142M290 78V54M272 65H308M10 172H495"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="4 4"
          />
        </svg>

        {/* Left Content Column */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-8 py-14 flex-1 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-[440px] xl:max-w-[475px]"
          >
            <div className="flex items-center gap-3 mb-3.5">
              <span className="w-10 h-[2.5px] bg-[#F59E0B] rounded-full shrink-0" />
              <span className="text-[#F59E0B] text-[13px] font-bold tracking-[0.12em] uppercase">
                Your Trusted Construction Partner
              </span>
            </div>

            <h1 className="font-heading text-4xl xl:text-[44px] font-extrabold leading-[1.12] tracking-tight text-white">
              Building Your Dreams,
              <span className="block mt-1">
                Creating <span className="text-[#F59E0B]">Lasting</span>
              </span>
              <span className="block text-[#F59E0B]">Foundations.</span>
            </h1>

            <p className="mt-4 text-[15.5px] text-slate-200/95 leading-relaxed max-w-md">
              From expert plumbing and waterproofing to complete construction
              solutions, we bring quality workmanship and reliability to every
              project.
            </p>

            <div className="mt-7">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full border-2 border-[#F59E0B] bg-[#0B2D4D]/95 hover:bg-[#123E63] text-white pl-2 pr-5 py-2 shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 group"
              >
                <span className="w-9 h-9 rounded-full bg-[#16C45B] flex items-center justify-center shrink-0 shadow-sm">
                  <WhatsAppIcon className="w-5 h-5 text-white" />
                </span>
                <span className="font-heading font-semibold text-[15px]">
                  Chat on WhatsApp
                </span>
                <ArrowRight className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

            <div className="mt-10 pt-5 flex items-center divide-x divide-white/20">
              {TRUST_INDICATORS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.line1}
                    className={`flex items-center gap-2 xl:gap-2.5 ${
                      idx === 0
                        ? 'pr-3 xl:pr-5'
                        : idx === 1
                        ? 'px-3 xl:px-5'
                        : 'pl-3 xl:pl-5'
                    }`}
                  >
                    <Icon className="w-6 h-6 xl:w-7 xl:h-7 text-[#F59E0B] shrink-0" />
                    <div className="text-xs xl:text-[12.5px] leading-tight text-white">
                      <div className="font-semibold">{item.line1}</div>
                      <div className="text-slate-200 font-medium">{item.line2}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom-Right Floating White 7-Service Strip */}
        <div className="absolute bottom-5 right-5 xl:right-8 left-[43%] z-20">
          <div className="bg-white/98 backdrop-blur-md rounded-2xl shadow-[0_14px_40px_rgba(11,45,77,0.32)] border border-white p-2.5">
            <div className="grid grid-cols-7 gap-2">
              {SERVICES.map((service) => {
                const [labelLine1, labelLine2] = HERO_SERVICE_LABELS[service.id] || [
                  service.title,
                  '',
                ];
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleMiniCardClick(service)}
                    className="group flex flex-col items-center text-center rounded-xl hover:bg-[#F5F7FA] p-1 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  >
                    <div className="w-full h-[64px] xl:h-[72px] rounded-lg overflow-hidden bg-slate-100 shadow-xs">
                      <SafeImage
                        src={service.image}
                        alt={service.alt}
                        loading="eager"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <span className="mt-1.5 font-heading text-[11px] xl:text-[11.5px] font-bold text-[#0B2D4D] leading-tight">
                      {labelLine1}
                      {labelLine2 && <span className="block">{labelLine2}</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
