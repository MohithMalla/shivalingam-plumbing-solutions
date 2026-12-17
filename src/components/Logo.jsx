import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Logo({ compact = false }) {
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-2.5 group focus:outline-none"
      aria-label={`${SITE_CONFIG.companyName} - Home`}
    >
      {/* Bespoke geometric construction + plumbing emblem */}
      <svg
        viewBox="0 0 64 64"
        className={`${compact ? 'w-10 h-10' : 'w-11 h-11 sm:w-12 sm:h-12'} shrink-0 transition-transform duration-300 group-hover:scale-105`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer circular water wave & shield arc */}
        <path
          d="M32 6C17.64 6 6 17.64 6 32c0 14.36 11.64 26 26 26 11.53 0 21.32-7.5 24.72-17.88"
          stroke="#0B2D4D"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M57.6 28.5C56.1 17.1 46.8 8 35.3 6.3"
          stroke="#123E63"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Architectural roof peak */}
        <path
          d="M17 29L32 15.5L47 29"
          stroke="#0B2D4D"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Orange architectural chimney/building accent */}
        <path
          d="M40 20.5V16H44.5V24.5"
          stroke="#F59E0B"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Water droplet inside roof */}
        <path
          d="M32 23C32 23 23.5 32.2 23.5 38.2C23.5 42.89 27.31 46.7 32 46.7C36.69 46.7 40.5 42.89 40.5 38.2C40.5 32.2 32 23 32 23Z"
          fill="#123E63"
        />
        {/* Inner droplet highlight & orange pipe curve */}
        <path
          d="M28.5 38.5C28.5 41.2 30.2 42.9 32.5 43.2"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M14 40.5C17.5 48.2 24.4 53 32.5 53C41.2 53 48.8 47.4 51.8 39.2"
          stroke="#F59E0B"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Brand Wordmark */}
      <div className="flex flex-col leading-none">
        <span className="font-heading text-[15px] sm:text-[18px] font-extrabold tracking-tight text-[#0B2D4D]">
          {SITE_CONFIG.shortName}
        </span>
        <span className="font-heading text-[10px] sm:text-[11.5px] font-bold tracking-wider text-[#F59E0B] mt-0.5">
          {SITE_CONFIG.subName}
        </span>
        <div className="flex items-center gap-1.5 mt-1">
          <span className="h-[1px] w-3 bg-[#0B2D4D]/40" />
          <span className="text-[9px] sm:text-[9.5px] font-medium italic tracking-wide text-[#0B2D4D]/80">
            {SITE_CONFIG.tagline}
          </span>
          <span className="h-[1px] w-3 bg-[#0B2D4D]/40" />
        </div>
      </div>
    </a>
  );
}
