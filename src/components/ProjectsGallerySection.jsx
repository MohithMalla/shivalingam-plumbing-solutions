import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import SafeImage from './SafeImage';
import WhatsAppIcon from './WhatsAppIcon';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projectsData';
import { getWhatsAppUrl } from '../config/siteConfig';

export default function ProjectsGallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const activeProject =
    lightboxIndex !== null ? filteredProjects[lightboxIndex] : null;

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredProjects.length
    );
  }, [filteredProjects.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
  }, [filteredProjects.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section id="projects" className="py-14 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 sm:mb-10"
        >
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1.5px] w-10 sm:w-24 bg-gradient-to-r from-transparent to-[#F59E0B]" />
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0B2D4D]">
              Our Projects Gallery
            </h2>
            <span className="h-[1.5px] w-10 sm:w-24 bg-gradient-to-l from-transparent to-[#F59E0B]" />
          </div>
          <p className="mt-2 text-sm sm:text-base text-slate-500 font-medium">
            A glimpse of our work
          </p>
        </motion.div>

        {/* Category Filter Pills (scrollable horizontal pill bar on mobile, centered wrap on sm+) */}
        <div
          className="flex items-center justify-start sm:justify-center sm:flex-wrap gap-2 sm:gap-2.5 mb-7 sm:mb-10 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar snap-x"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`snap-start shrink-0 px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer min-h-[38px] ${
                  isActive
                    ? 'bg-[#F59E0B] text-white shadow-md shadow-[#F59E0B]/25 sm:scale-[1.02]'
                    : 'bg-[#0B2D4D] hover:bg-[#123E63] text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className={`grid gap-3.5 sm:gap-4 ${
            filteredProjects.length <= 4
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.button
                key={project.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.28 }}
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${project.title}`}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              >
                <SafeImage
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Always visible subtle label on mobile, full reveal on hover for desktop */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2D4D]/90 via-[#0B2D4D]/30 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-2.5 sm:p-3">
                  <div className="flex justify-end">
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F59E0B] text-white flex items-center justify-center shadow">
                      <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                  </div>
                  <div>
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-[#F59E0B]">
                      {project.category}
                    </span>
                    <h3 className="text-[11px] sm:text-xs font-semibold text-white line-clamp-2 leading-snug">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close project preview"
                className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0B2D4D] flex items-center justify-center shadow-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Area */}
              <div className="relative bg-[#0B2D4D] h-[270px] sm:h-[400px]">
                <SafeImage
                  src={activeProject.image}
                  alt={activeProject.title}
                  loading="eager"
                  className="w-full h-full object-cover"
                />

                {filteredProjects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous project"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0B2D4D] flex items-center justify-center shadow-md cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next project"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0B2D4D] flex items-center justify-center shadow-md cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Project Caption & CTA */}
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider bg-[#F59E0B]/15 text-[#b87100] px-2.5 py-0.5 rounded-full">
                      {activeProject.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                      {activeProject.location}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0B2D4D]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <a
                  href={getWhatsAppUrl(
                    `Hello Shivalingam Plumbing Solutions, I saw your "${activeProject.title}" (${activeProject.category}) project and would like to enquire.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#16C45B] hover:bg-[#13ae50] text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enquire Similar</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
