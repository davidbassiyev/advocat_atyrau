import { useState } from 'react';
import { useI18n } from '../i18n/context';
import { FadeIn, SectionLabel } from './ui/SectionPrimitives';

export function Process() {
  const { t, c } = useI18n();
  const [activeStep, setActiveStep] = useState<number>(2); // 03 highlighted subtly like reference, updates on hover/click

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
          {/* Left Heading */}
          <FadeIn className="xl:col-span-4">
            <SectionLabel>{t.process.label}</SectionLabel>
            <h2 className="text-[30px] sm:text-[36px] xl:text-[40px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#171717]">
              {t.process.title}
            </h2>
          </FadeIn>

          {/* Right Timeline: Horizontal on Desktop, Vertical on Mobile */}
          <FadeIn delay={0.08} className="xl:col-span-8">
            <div className="relative">
              {/* Desktop horizontal connecting line */}
              <div
                className="hidden md:block absolute top-4 left-4 right-12 h-[1px] bg-[#DEDAD3]"
                aria-hidden="true"
              />

              {/* Mobile vertical connecting line */}
              <div
                className="md:hidden absolute top-4 bottom-8 left-4 w-[1px] bg-[#DEDAD3]"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 md:grid-cols-4 gap-7 md:gap-6 relative z-10">
                {c.processSteps.map((step, index) => {
                  const isHighlighted = activeStep === index;
                  return (
                    <div
                      key={step.number}
                      onMouseEnter={() => setActiveStep(index)}
                      onClick={() => setActiveStep(index)}
                      className="flex md:block items-start gap-4 cursor-pointer group"
                    >
                      {/* Numbered Circle */}
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-semibold shrink-0 transition-all duration-300 md:mb-5 tabular-nums ${
                          isHighlighted
                            ? 'bg-[#171717] text-white shadow-[0_4px_12px_rgba(23,23,23,0.16)]'
                            : index === 0
                              ? 'bg-[#C4B19C] text-white'
                              : 'bg-[#E6E3DC] text-[#5E5C57] group-hover:bg-[#171717] group-hover:text-white'
                        }`}
                      >
                        {step.displayNumber}
                      </div>

                      <div>
                        <h3 className="text-[15px] font-semibold text-[#171717] leading-[1.35] mb-1.5">
                          {step.title}
                        </h3>
                        <p className="text-[13px] leading-[1.55] text-[#5E5C57]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
