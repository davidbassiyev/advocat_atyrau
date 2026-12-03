import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, m } from 'framer-motion';
import { useI18n } from '../i18n/context';
import { FadeIn, SectionLabel } from './ui/SectionPrimitives';

export function Testimonials() {
  const { t, c } = useI18n();
  const TESTIMONIALS = c.testimonials;
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  const activeTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-24 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
          {/* Left Heading */}
          <FadeIn className="xl:col-span-4">
            <SectionLabel>{t.testimonials.label}</SectionLabel>
            <h2 className="text-[30px] sm:text-[36px] xl:text-[40px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#171717]">
              {t.testimonials.title}
            </h2>
          </FadeIn>

          {/* Right Split: Testimonial Card + Architecture Photo */}
          <FadeIn
            delay={0.08}
            className="xl:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch"
          >
            {/* Testimonial Slider Card */}
            <div className="md:col-span-7 bg-[#EFEEEA] border border-[#E6E3DE] rounded-[20px] p-7 sm:p-8 flex flex-col justify-between min-h-[250px]">
              <div className="relative">
                <span
                  className="block text-[44px] leading-none font-semibold text-[#C4B19C] select-none -mb-2"
                  aria-hidden="true"
                >
                  “
                </span>

                <AnimatePresence mode="wait">
                  <m.p
                    key={`${activeTestimonial.id}-${activeTestimonial.author}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="text-[15px] sm:text-[16px] leading-[1.6] text-[#171717] pl-4"
                  >
                    {activeTestimonial.text}
                  </m.p>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between gap-4 pt-7 mt-4 border-t border-[#E2DFD7]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#D8C8B7]/60 border border-[#C8B6A2] flex items-center justify-center text-[12px] font-semibold text-[#171717] shrink-0">
                    {activeTestimonial.initials}
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[#171717] leading-tight">
                      {activeTestimonial.author}
                    </div>
                    <div className="text-[11px] text-[#777570] mt-0.5">
                      {activeTestimonial.role}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={t.testimonials.prev}
                    className="w-9 h-9 rounded-full bg-white border border-[#E6E3DE] hover:border-[#171717] flex items-center justify-center text-[#171717] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t.testimonials.next}
                    className="w-9 h-9 rounded-full bg-white border border-[#E6E3DE] hover:border-[#171717] flex items-center justify-center text-[#171717] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Architectural Image (Kazakhstan Skyline) */}
            <div className="relative md:col-span-5 rounded-[20px] overflow-hidden border border-[#E6E3DE] bg-[#E5E1D9] h-[240px] md:h-auto md:min-h-[260px]">
              <img
                loading="lazy"
                decoding="async"
                src="/images/astana-1.webp"
                alt={t.testimonials.imageAlt}
                className="absolute inset-0 w-full h-full object-cover object-center sepia-[16%] saturate-[75%] contrast-[0.98]"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
