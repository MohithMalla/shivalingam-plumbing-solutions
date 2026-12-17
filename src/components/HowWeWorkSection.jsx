import React from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquareText,
  Home,
  FileSpreadsheet,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { getWhatsAppUrl } from '../config/siteConfig';

const PROCESS_STEPS = [
  {
    step: 1,
    title: 'Customer Enquiry',
    icon: MessageSquareText,
  },
  {
    step: 2,
    title: 'Site Inspection & Discussion',
    icon: Home,
  },
  {
    step: 3,
    title: 'Planning & Estimation',
    icon: FileSpreadsheet,
  },
  {
    step: 4,
    title: 'Project Execution',
    icon: CheckCircle2,
  },
];

export default function HowWeWorkSection() {
  return (
    <section
      id="how-we-work"
      className="relative py-14 sm:py-16 lg:py-20 bg-[#F5F7FA] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left: Heading + 4-Step Process */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="mb-8 sm:mb-10"
            >
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B2D4D]">
                How We Work
              </h2>
              <p className="mt-1 text-sm sm:text-base text-slate-500 font-medium">
                A Simple &amp; Transparent Process
              </p>
            </motion.div>

            {/* Desktop Horizontal 4-Step Process */}
            <div className="hidden md:flex items-start justify-between gap-2">
              {PROCESS_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <React.Fragment key={item.step}>
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="flex-1 flex flex-col items-center text-center group"
                    >
                      <div className="relative flex items-center justify-center">
                        <span className="w-7 h-7 rounded-full bg-[#F59E0B] text-white font-heading text-xs font-bold flex items-center justify-center shadow-sm -mr-2 z-10">
                          {item.step}
                        </span>
                        <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200/80 shadow-sm group-hover:shadow-md group-hover:border-[#F59E0B]/40 flex items-center justify-center transition-all duration-200">
                          <Icon className="w-6 h-6 text-[#0B2D4D]" />
                        </div>
                      </div>
                      <h3 className="mt-3.5 font-heading text-[13.5px] font-semibold text-[#0B2D4D] leading-snug max-w-[140px]">
                        {item.title}
                      </h3>
                    </motion.div>

                    {idx < PROCESS_STEPS.length - 1 && (
                      <div
                        className="pt-5 text-slate-400 shrink-0"
                        aria-hidden="true"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Mobile Vertical Timeline */}
            <div className="md:hidden relative pl-6 space-y-6 before:content-[''] before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-[2px] before:bg-[#F59E0B]/35">
              {PROCESS_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="relative flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm border border-slate-100"
                  >
                    <span className="absolute -left-6 w-8 h-8 rounded-full bg-[#F59E0B] text-white font-heading text-xs font-bold flex items-center justify-center shadow">
                      {item.step}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-[#F5F7FA] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#0B2D4D]" />
                    </div>
                    <h3 className="font-heading text-sm font-semibold text-[#0B2D4D]">
                      {item.title}
                    </h3>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Orange Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4"
          >
            <div className="relative rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#E58900] text-white p-6 sm:p-7 shadow-xl shadow-[#F59E0B]/20 overflow-hidden">
              {/* Decorative subtle circles */}
              <div
                className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-10 -left-8 w-24 h-24 rounded-full bg-white/10"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#16C45B] border-2 border-white flex items-center justify-center shrink-0 shadow-md">
                  <WhatsAppIcon className="w-6 h-6 text-white" />
                </div>

                <div>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-white leading-snug">
                    Get in Touch Today!
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/95 leading-relaxed">
                    For any enquiry, feel free to contact us on WhatsApp.
                  </p>

                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#0B2D4D] font-semibold text-xs sm:text-sm px-5 py-3 sm:py-2.5 rounded-full shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowRight className="w-4 h-4 text-[#F59E0B]" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
