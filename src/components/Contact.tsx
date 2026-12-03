import { MapPin, Phone, Send } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteData';
import { useI18n } from '../i18n/context';
import { FadeIn } from './ui/SectionPrimitives';

export function Contact() {
  const { t, c } = useI18n();
  return (
    <section id="contact" className="py-12 sm:py-16 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <FadeIn>
          <div className="relative rounded-[24px] overflow-hidden bg-[#171716] text-white border border-[#252422]">
            {/* Background Architectural Image */}
            <img
              loading="lazy"
              decoding="async"
              src="/images/contact-bg.webp"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-35 sepia-[22%] contrast-[1.08] pointer-events-none select-none"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#171716]/94 via-[#171716]/80 to-[#252422]/78"
              aria-hidden="true"
            />

            <div className="relative z-10 px-6 py-10 sm:px-12 sm:py-14 xl:px-14 xl:py-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Left: Heading & Description */}
              <div className="md:col-span-12 xl:col-span-5">
                <h2 className="text-[28px] sm:text-[34px] xl:text-[38px] font-semibold leading-[1.12] tracking-[-0.02em] text-white mb-3.5">
                  {t.contact.title}
                </h2>
                <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#D8C8B7]/85 max-w-[390px]">
                  {t.contact.text}
                </p>
              </div>

              {/* Center: Phone & Office Address */}
              <div className="md:col-span-7 xl:col-span-4 flex flex-col sm:flex-row sm:flex-wrap md:flex-col lg:flex-row xl:flex-col 2xl:flex-row sm:items-start lg:items-center xl:items-start 2xl:items-center gap-4 sm:gap-x-7 sm:gap-y-3 xl:gap-3.5 2xl:gap-6">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 text-[15px] font-medium text-white hover:text-[#D8C8B7] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#B8A18A] shrink-0" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>

                <div className="inline-flex items-center gap-2.5 text-[14px] text-[#E6E3DE]/90">
                  <MapPin className="w-4 h-4 text-[#B8A18A] shrink-0" />
                  <span>{c.address}</span>
                </div>
              </div>

              {/* Right: WhatsApp CTA */}
              <div className="md:col-span-5 xl:col-span-3 flex md:justify-end">
                <a
                  href={getWhatsAppUrl(c.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#C5B19B] hover:bg-[#D8C8B7] text-[#171717] text-[14px] font-semibold px-7 py-4 rounded-full transition-all duration-200 w-full sm:w-auto whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.22)] group"
                >
                  <span>{t.contact.whatsapp}</span>
                  <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
