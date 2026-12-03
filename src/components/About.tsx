import { ArrowRight, GraduationCap, Handshake, Scale } from 'lucide-react';
import { useI18n } from '../i18n/context';
import { FadeIn, SectionLabel } from './ui/SectionPrimitives';

interface AboutProps {
  onOpenWorkModal: () => void;
}

const iconMap = {
  'graduation-cap': GraduationCap,
  scale: Scale,
  handshake: Handshake,
};

export function About({ onOpenWorkModal }: AboutProps) {
  const { t, c } = useI18n();
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 xl:gap-10 items-center">
          {/* Left: Rounded Monochromatic / Warm Beige Justice Photograph */}
          <FadeIn className="md:col-span-5 xl:col-span-4">
            <div className="relative w-full aspect-square max-w-[420px] rounded-[20px] overflow-hidden bg-[#E5E1D9] border border-[#E6E3DE]">
              <img
                loading="lazy"
                decoding="async"
                src="/images/scales-1.webp"
                alt={t.about.imageAlt}
                className="absolute inset-0 w-full h-full object-cover object-[50%_12%] grayscale-[42%] sepia-[16%] contrast-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#171716]/10 to-transparent pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </FadeIn>

          {/* Middle: Editorial Bio */}
          <FadeIn delay={0.08} className="md:col-span-7 xl:col-span-5">
            <SectionLabel>{t.about.label}</SectionLabel>

            <h2 className="text-[28px] sm:text-[32px] lg:text-[36px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#171717] mb-5">
              {t.about.title}
            </h2>

            <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#5E5C57] mb-7 max-w-[460px]">
              {t.about.text(c.lawyerName)}
            </p>

            <button
              type="button"
              onClick={onOpenWorkModal}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#D8D4CC] hover:border-[#171717] bg-transparent hover:bg-white text-[13px] font-medium text-[#171717] transition-all duration-200 cursor-pointer group"
            >
              <span>{t.about.more}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </FadeIn>

          {/* Right: 3 Compact Trust Indicators */}
          <FadeIn
            delay={0.14}
            className="md:col-span-12 xl:col-span-3 pt-6 xl:pt-0 border-t border-[#E6E3DE] xl:border-t-0 xl:border-l xl:pl-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-1 gap-5 xl:gap-6">
              {c.aboutHighlights.map((item) => {
                const Icon = iconMap[item.icon];
                return (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-white border border-[#E6E3DE] flex items-center justify-center shrink-0 text-[#5E5A53] shadow-[0_2px_8px_rgba(23,23,23,0.02)]">
                      <Icon className="w-[18px] h-[18px]" strokeWidth={1.6} />
                    </div>
                    <span className="text-[14px] font-medium leading-[1.4] text-[#171717]">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
