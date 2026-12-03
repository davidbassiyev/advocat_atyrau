import { ArrowRight, Info, MapPin } from 'lucide-react';
import { useI18n } from '../i18n/context';

interface HeroProps {
  onOpenConsultation: () => void;
  onOpenWorkModal: () => void;
}

export function Hero({ onOpenConsultation, onOpenWorkModal }: HeroProps) {
  const { t, c } = useI18n();
  return (
    <section
      id="top"
      className="relative pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pt-10 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 lg:gap-8 items-center">
          {/* Left Content (~45%) */}
          <div className="hero-fade-up md:col-span-6 xl:col-span-5 relative z-10">
            {/* Location Pill */}
            <div className="inline-flex items-center gap-2 bg-white border border-[#E6E3DE] rounded-full px-3.5 py-1.5 mb-6 lg:mb-7 shadow-[0_2px_10px_rgba(23,23,23,0.03)]">
              <MapPin className="w-3.5 h-3.5 text-[#171717] fill-[#171717]" />
              <span className="text-[13px] font-medium text-[#171717]">
                {c.city}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[38px] sm:text-[46px] md:text-[46px] lg:text-[60px] xl:text-[68px] font-semibold leading-[1.04] tracking-[-0.028em] text-[#171717] mb-5 lg:mb-6">
              {t.hero.titleLine1}
              <span className="block text-[#B8A18A]">{t.hero.titleAccent}</span>
            </h1>

            {/* Description */}
            <p className="text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.6] text-[#5E5C57] max-w-[420px] mb-7 lg:mb-9">
              {t.hero.description}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 lg:gap-6">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center gap-2.5 bg-[#171717] hover:bg-[#2C2A27] text-white text-[14px] font-medium px-6 lg:px-7 py-3.5 rounded-full transition-all duration-200 cursor-pointer group w-full sm:w-auto shadow-[0_8px_24px_rgba(23,23,23,0.12)]"
              >
                <span>{t.hero.cta}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onOpenWorkModal}
                className="inline-flex items-center gap-3.5 group cursor-pointer text-left focus:outline-none"
              >
                <span className="w-11 h-11 rounded-full bg-white border border-[#E6E3DE] group-hover:border-[#B8A18A] flex items-center justify-center shadow-[0_2px_10px_rgba(23,23,23,0.04)] transition-all duration-200 shrink-0">
                  <Info
                    className="w-4 h-4 text-[#171717] transition-transform duration-200 group-hover:scale-110"
                    strokeWidth={1.8}
                  />
                </span>
                <span className="text-[13px] font-medium leading-[1.35] text-[#171717] group-hover:text-[#777570] transition-colors">
                  {t.hero.moreLine1}
                  <span className="block">{t.hero.moreLine2}</span>
                </span>
              </button>
            </div>
          </div>

          {/* Right Portrait Composition (~55%) */}
          <div className="hero-fade-scale md:col-span-6 xl:col-span-7 relative">
            <div className="relative w-full">
              {/* Warm-gray rounded architectural backdrop matching the reference composition */}
              <div className="relative h-[380px] sm:h-[440px] md:h-[460px] lg:h-[520px] xl:h-[560px] rounded-tl-[72px] sm:rounded-tl-[100px] lg:rounded-tl-[120px] rounded-tr-[24px] rounded-b-[24px] bg-[#D9D5CE] overflow-hidden border border-[#E6E3DE]/70">
                {/* Subtle atmospheric scales/justice background on the right side */}
                <img
                  src="/images/scales-hero-bg.webp"
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  className="absolute right-[-4%] inset-y-0 h-full w-[58%] object-cover object-center opacity-[0.16] pointer-events-none select-none"
                  style={{
                    maskImage:
                      'radial-gradient(ellipse at 76% 58%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 45%, transparent 76%)',
                    WebkitMaskImage:
                      'radial-gradient(ellipse at 76% 58%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 45%, transparent 76%)',
                  }}
                />

                {/* Soft ambient highlight inside architectural frame */}
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-[#CFCAC2]/60 via-transparent to-[#EAE7E1]/50 pointer-events-none"
                  aria-hidden="true"
                />

                {/* Lawyer Portrait seamlessly blended via multiply onto neutral studio backdrop */}
                <img
                  src="/images/lawyer-2.webp"
                  alt={t.hero.portraitAlt}
                  width={1200}
                  height={1500}
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 z-10 w-full h-full object-cover object-[50%_10%] mix-blend-multiply contrast-[1.03] saturate-[0.92] select-none"
                />

                {/* Soft bottom & left edge fade so portrait integrates naturally */}
                <div
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#CFCBC3]/85 via-[#CFCBC3]/25 to-transparent z-20 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
