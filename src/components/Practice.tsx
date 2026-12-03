import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { PracticeCase } from '../data/siteData';
import { useI18n } from '../i18n/context';
import { FadeIn, SectionLabel } from './ui/SectionPrimitives';

interface PracticeProps {
  onSelectCase: (practiceCase: PracticeCase) => void;
  onOpenConsultation: () => void;
}

export function Practice({ onSelectCase, onOpenConsultation }: PracticeProps) {
  const { t, c } = useI18n();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, []);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="practice" className="py-16 sm:py-20 lg:py-24 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          {/* Left: Section Heading & CTA */}
          <FadeIn className="lg:col-span-4">
            <SectionLabel>{t.practice.label}</SectionLabel>

            <h2 className="text-[30px] sm:text-[36px] lg:text-[40px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-4">
              {t.practice.title}
            </h2>

            <p className="text-[15px] leading-[1.6] text-[#5E5C57] mb-3 max-w-[340px]">
              {t.practice.text}
            </p>
            <p className="text-[12px] text-[#777570] mb-7 max-w-[340px]">
              {t.practice.note}
            </p>

            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#D8D4CC] hover:border-[#171717] bg-transparent hover:bg-white text-[13px] font-medium text-[#171717] transition-all duration-200 cursor-pointer group"
            >
              <span>{t.practice.more}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </FadeIn>

          {/* Right: Horizontal Case Slider */}
          <FadeIn delay={0.08} className="lg:col-span-8 min-w-0">
            <div
              ref={scrollRef}
              onScroll={updateScrollButtons}
              className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {c.practiceCases.map((item) => (
                <article
                  key={item.id}
                  className="snap-start shrink-0 w-[82%] sm:w-[46%] md:w-[38%] lg:w-[47%] xl:w-[32%] min-w-[230px]"
                >
                  <button
                    type="button"
                    onClick={() => onSelectCase(item)}
                    className="w-full h-full text-left rounded-[18px] overflow-hidden bg-white border border-[#E6E3DE] hover:border-[#B8A18A] transition-all duration-300 group cursor-pointer flex flex-col shadow-[0_2px_12px_rgba(23,23,23,0.02)] hover:shadow-[0_12px_28px_rgba(23,23,23,0.06)]"
                  >
                    <div className="relative w-full h-44 sm:h-48 shrink-0 overflow-hidden bg-[#EFEEEA]">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={item.image}
                        alt={item.imageAlt}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 sepia-[10%] contrast-[0.98]"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#171716]/75 text-[10px] font-medium text-[#F7F6F3] tracking-wide">
                        {t.practice.badge} {item.number}
                      </span>
                    </div>

                    <div className="p-5 flex items-start justify-between gap-3 flex-1 w-full">
                      <div>
                        <span className="block text-[12px] font-medium text-[#777570] mb-1.5">
                          {item.category}
                        </span>
                        <h3 className="text-[15px] font-semibold leading-[1.35] text-[#171717]">
                          {item.title}
                        </h3>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#777570] group-hover:text-[#171717] shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </button>
                </article>
              ))}
            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-end gap-2.5 mt-4">
              <button
                type="button"
                onClick={() => scrollByCard('prev')}
                disabled={!canScrollPrev}
                aria-label={t.practice.prev}
                className="w-10 h-10 rounded-full border border-[#E6E3DE] bg-white hover:border-[#171717] disabled:opacity-40 disabled:hover:border-[#E6E3DE] flex items-center justify-center text-[#171717] transition-all cursor-pointer disabled:cursor-default"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard('next')}
                disabled={!canScrollNext}
                aria-label={t.practice.next}
                className="w-10 h-10 rounded-full border border-[#E6E3DE] bg-white hover:border-[#171717] disabled:opacity-40 disabled:hover:border-[#E6E3DE] flex items-center justify-center text-[#171717] transition-all cursor-pointer disabled:cursor-default"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
