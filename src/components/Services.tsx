import { ArrowRight, FileText, Gavel, ShieldCheck, Users } from 'lucide-react';
import type { ServiceItem } from '../data/siteData';
import { useI18n } from '../i18n/context';
import { FadeIn, SectionLabel } from './ui/SectionPrimitives';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenConsultation: () => void;
}

const serviceIcons = {
  gavel: Gavel,
  'file-text': FileText,
  users: Users,
  'shield-check': ShieldCheck,
};

export function Services({
  onSelectService,
  onOpenConsultation,
}: ServicesProps) {
  const { t, c } = useI18n();
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Section Heading & CTA */}
          <FadeIn className="lg:col-span-4">
            <SectionLabel>{t.services.label}</SectionLabel>

            <h2 className="text-[30px] sm:text-[36px] lg:text-[40px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#171717] mb-4">
              {t.services.title}
            </h2>

            <p className="text-[15px] leading-[1.6] text-[#5E5C57] mb-7 max-w-[340px]">
              {t.services.text}
            </p>

            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center bg-[#171717] hover:bg-[#2C2A27] text-white text-[13px] font-medium px-6 py-3 rounded-full transition-colors duration-200 cursor-pointer"
            >
              {t.services.all}
            </button>
          </FadeIn>

          {/* Right: 2x2 Grid of Minimalist Service Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 auto-rows-fr items-stretch gap-4">
            {c.services.map((service, idx) => {
              const Icon = serviceIcons[service.icon];
              return (
                <FadeIn key={service.id} delay={idx * 0.05} className="h-full">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="w-full h-full min-h-[112px] text-left bg-white/95 hover:bg-white border border-[#E6E3DE] hover:border-[#B8A18A] rounded-[16px] px-6 py-7 flex items-center justify-between gap-4 transition-all duration-300 cursor-pointer group shadow-[0_2px_10px_rgba(23,23,23,0.02)] hover:shadow-[0_10px_28px_rgba(23,23,23,0.05)]"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-[12px] bg-[#F7F6F3] group-hover:bg-[#EFEEEA] border border-[#E6E3DE]/80 flex items-center justify-center shrink-0 text-[#5E5A53] transition-colors duration-200">
                        <Icon className="w-5 h-5" strokeWidth={1.6} />
                      </div>
                      <div>
                        <span className="block text-[11px] font-medium text-[#B8A18A] mb-0.5 tabular-nums">
                          {service.number}
                        </span>
                        <h3 className="text-[16px] font-medium text-[#171717] leading-[1.3]">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <ArrowRight className="w-4 h-4 text-[#777570] group-hover:text-[#171717] shrink-0 transition-all duration-200 group-hover:translate-x-1" />
                  </button>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
