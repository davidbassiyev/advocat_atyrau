import { useI18n } from '../i18n/context';
import { FadeIn, SectionLabel } from './ui/SectionPrimitives';

export function TrustSection() {
  const { t, c } = useI18n();
  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <FadeIn>
          <div className="relative rounded-[24px] bg-[#EFEEEA] border border-[#E6E3DE] overflow-hidden px-6 py-10 sm:px-12 sm:py-14 xl:px-14 xl:py-16">
            {/* Subtle Architectural Columns on Right Side */}
            <div
              className="hidden xl:block absolute right-0 top-0 bottom-0 w-[32%] pointer-events-none select-none"
              aria-hidden="true"
            >
              <img
                loading="lazy"
                decoding="async"
                src="/images/columns-1.webp"
                alt=""
                className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.4] grayscale contrast-[0.95] mix-blend-multiply"
                style={{
                  maskImage:
                    'linear-gradient(to left, rgba(0,0,0,0.9) 10%, rgba(0,0,0,0.35) 45%, transparent 82%)',
                  WebkitMaskImage:
                    'linear-gradient(to left, rgba(0,0,0,0.9) 10%, rgba(0,0,0,0.35) 45%, transparent 82%)',
                }}
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-8 items-center">
              {/* Left Copy */}
              <div className="xl:col-span-5">
                <SectionLabel>{t.trust.label}</SectionLabel>

                <h2 className="text-[28px] sm:text-[34px] xl:text-[36px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#171717] mb-4">
                  {t.trust.title}
                </h2>

                <p className="text-[15px] leading-[1.6] text-[#5E5C57] max-w-[400px]">
                  {t.trust.text}
                </p>
              </div>

              {/* Right Metrics */}
              <div className="xl:col-span-7">
                <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-[620px] xl:max-w-[540px] xl:ml-auto xl:mr-14">
                  {c.trustMetrics.map((metric, index) => (
                    <div
                      key={metric.label}
                      className={
                        index > 0
                          ? 'border-l border-[#D8D4CC] pl-4 sm:pl-7 min-w-0'
                          : ''
                      }
                    >
                      <div className="text-[28px] sm:text-[42px] xl:text-[46px] font-semibold leading-none tracking-[-0.03em] text-[#171717] mb-2 tabular-nums">
                        {metric.value}
                      </div>
                      <div className="text-[12px] sm:text-[13px] leading-[1.35] text-[#5E5C57]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-[11px] text-[#5E5C57]/85 max-w-[460px] xl:ml-auto xl:mr-20">
                  {t.trust.note}
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
