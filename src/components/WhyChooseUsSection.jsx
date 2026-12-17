import React from 'react';
import { motion } from 'framer-motion';
import {
  Gem,
  Handshake,
  Building2,
  SmilePlus,
  Headset,
} from 'lucide-react';

const WHY_CHOOSE_FEATURES = [
  {
    icon: Gem,
    title: 'Quality Workmanship',
  },
  {
    icon: Handshake,
    title: 'Reliable Service',
  },
  {
    icon: Building2,
    title: 'Multiple Construction Services',
  },
  {
    icon: SmilePlus,
    title: 'Customer Satisfaction',
  },
  {
    icon: Headset,
    title: 'Dedicated Project Support',
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative bg-[#0B2D4D] py-12 sm:py-14 lg:py-16 overflow-hidden"
    >
      {/* Subtle Architectural Diagonal Gradient Depth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(circle at 18% 50%, #123E63 0%, transparent 55%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle Architectural Building Blueprint Illustration on the Right */}
      <svg
        viewBox="0 0 360 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute right-0 bottom-0 h-full w-auto max-w-[340px] opacity-[0.13] text-sky-200 hidden md:block"
        aria-hidden="true"
      >
        <path
          d="M35 205H340M55 205V110L130 65L205 110V205M205 125H315V205M90 205V145H125V205M150 140H185V175H150V140ZM230 145H260V175H230V145ZM275 145H300V175H275V145ZM75 115L130 82L185 115M205 125L260 95L315 125"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M130 65V45M115 55H145M260 95V72M245 82H275M20 180H350M55 110H205"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="4 4"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10">
          {/* Left: Heading & Subtitle */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:w-[270px] shrink-0 lg:border-r lg:border-white/15 lg:pr-8 text-center lg:text-left"
          >
            <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#F59E0B]">
              Why Choose Us?
            </h2>
            <p className="mt-1.5 text-sm sm:text-[15px] text-white font-medium">
              Your Trusted Construction Partner
            </p>
          </motion.div>

          {/* Right: 5 Feature Items with Orange Circular Icons (glass cards on mobile/tablet) */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
            {WHY_CHOOSE_FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  className="flex flex-col items-center text-center group last:col-span-2 sm:last:col-span-1 bg-[#123E63]/60 lg:bg-transparent border border-white/10 lg:border-0 rounded-2xl p-4 lg:p-0"
                >
                  <div className="w-14 h-14 rounded-full bg-[#F59E0B] group-hover:bg-[#fbbf24] text-white flex items-center justify-center shadow-lg shadow-black/25 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="mt-3 text-xs sm:text-[13.5px] font-semibold text-white leading-snug max-w-[140px]">
                    {feature.title}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
