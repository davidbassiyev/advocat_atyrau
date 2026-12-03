import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Scale,
  Send,
  X,
} from 'lucide-react';
import { AnimatePresence, m } from 'framer-motion';
import {
  SITE_CONFIG,
  getWhatsAppUrl,
  type PracticeCase,
  type ServiceItem,
} from '../data/siteData';
import { useI18n } from '../i18n/context';

export type ActiveModal =
  | { type: 'consultation'; preselectedServiceId?: string }
  | { type: 'work' }
  | { type: 'service'; service: ServiceItem }
  | { type: 'case'; practiceCase: PracticeCase }
  | null;

interface ModalsProps {
  modal: ActiveModal;
  onClose: () => void;
  onSwitchToConsultation: (serviceId?: string) => void;
}

export function Modals({
  modal,
  onClose,
  onSwitchToConsultation,
}: ModalsProps) {
  const { t, c } = useI18n();
  const [selectedServiceId, setSelectedServiceId] = useState<string>('criminal');
  const [clientQuestion, setClientQuestion] = useState<string>('');

  useEffect(() => {
    if (modal?.type === 'consultation' && modal.preselectedServiceId) {
      setSelectedServiceId(modal.preselectedServiceId);
    }
  }, [modal]);

  // Модалка хранит объект услуги/кейса — берём его актуальную языковую версию
  const service =
    modal?.type === 'service'
      ? c.services.find((s) => s.id === modal.service.id) ?? modal.service
      : null;
  const practiceCase =
    modal?.type === 'case'
      ? c.practiceCases.find((p) => p.id === modal.practiceCase.id) ??
        modal.practiceCase
      : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (modal) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [modal, onClose]);

  const buildWhatsAppInquiry = () => {
    const topic =
      c.services.find((s) => s.id === selectedServiceId)?.title ??
      c.services[0].title;
    const base = t.modals.inquiry(topic);
    const extra = clientQuestion.trim()
      ? t.modals.inquiryExtra(clientQuestion.trim())
      : '';
    return getWhatsAppUrl(`${base}${extra}`);
  };

  return (
    <AnimatePresence>
      {modal && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#171716]/55 backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <m.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[560px] max-h-[90vh] overflow-y-auto rounded-[24px] bg-[#F7F6F3] border border-[#E6E3DE] p-6 sm:p-8 shadow-[0_24px_60px_rgba(23,23,23,0.18)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.modals.close}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white border border-[#E6E3DE] hover:border-[#171717] flex items-center justify-center text-[#171717] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {service && (
              <div>
                <span className="inline-block text-[11px] font-semibold tracking-[0.08em] uppercase text-[#B8A18A] mb-2">
                  {t.modals.direction} {service.number}
                </span>
                <h3 className="text-[24px] sm:text-[28px] font-semibold text-[#171717] leading-tight mb-3 pr-10">
                  {service.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#5E5C57] mb-6">
                  {service.shortDescription}
                </p>

                <div className="bg-white rounded-[16px] border border-[#E6E3DE] p-5 mb-6">
                  <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#777570] mb-3.5">
                    {t.modals.howICanHelp}
                  </div>
                  <ul className="space-y-3">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 text-[14px] text-[#171717] leading-[1.5]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#B8A18A] shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSwitchToConsultation(service.id)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#171717] hover:bg-[#2C2A27] text-white text-[14px] font-medium px-6 py-3.5 rounded-full transition-colors cursor-pointer"
                >
                  <span>{t.modals.discuss}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {practiceCase && (
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFEEEA] border border-[#E6E3DE] text-[11px] font-medium text-[#777570] mb-3">
                  <span>{practiceCase.category}</span>
                  <span>·</span>
                  <span>{t.modals.demoTemplate}</span>
                </div>
                <h3 className="text-[24px] sm:text-[26px] font-semibold text-[#171717] leading-tight mb-4 pr-10">
                  {practiceCase.title}
                </h3>

                <div className="rounded-[16px] overflow-hidden border border-[#E6E3DE] h-44 mb-5 bg-[#EFEEEA]">
                  <img
                    src={practiceCase.image}
                    alt={practiceCase.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4 mb-6">
                  <div className="bg-white rounded-[14px] border border-[#E6E3DE] p-4">
                    <div className="text-[12px] font-semibold text-[#777570] mb-1">
                      {t.modals.caseNature}
                    </div>
                    <p className="text-[14px] leading-[1.6] text-[#171717]">
                      {practiceCase.summary}
                    </p>
                  </div>
                  <div className="bg-white rounded-[14px] border border-[#E6E3DE] p-4">
                    <div className="text-[12px] font-semibold text-[#777570] mb-1">
                      {t.modals.legalApproach}
                    </div>
                    <p className="text-[14px] leading-[1.6] text-[#171717]">
                      {practiceCase.approach}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSwitchToConsultation(practiceCase.serviceId)
                  }
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#171717] hover:bg-[#2C2A27] text-white text-[14px] font-medium px-6 py-3.5 rounded-full transition-colors cursor-pointer"
                >
                  <span>{t.modals.bookReview}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {modal.type === 'work' && (
              <div>
                <div className="w-11 h-11 rounded-full bg-white border border-[#E6E3DE] flex items-center justify-center mb-4">
                  <Scale className="w-5 h-5 text-[#B8A18A]" strokeWidth={1.6} />
                </div>
                <h3 className="text-[24px] sm:text-[28px] font-semibold text-[#171717] leading-tight mb-3 pr-10">
                  {t.modals.workTitle}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#5E5C57] mb-6">
                  {t.modals.workText}
                </p>

                <div className="space-y-3 mb-6">
                  {t.modals.principles.map((item) => (
                    <div
                      key={item.title}
                      className="bg-white rounded-[14px] border border-[#E6E3DE] p-4"
                    >
                      <div className="text-[14px] font-semibold text-[#171717] mb-1">
                        {item.title}
                      </div>
                      <p className="text-[13px] leading-[1.55] text-[#5E5C57]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSwitchToConsultation()}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#171717] hover:bg-[#2C2A27] text-white text-[14px] font-medium px-6 py-3.5 rounded-full transition-colors cursor-pointer"
                >
                  <span>{t.modals.getConsultation}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {modal.type === 'consultation' && (
              <div>
                <span className="inline-block text-[11px] font-semibold tracking-[0.08em] uppercase text-[#B8A18A] mb-2">
                  {t.modals.consultLabel}
                </span>
                <h3 className="text-[24px] sm:text-[28px] font-semibold text-[#171717] leading-tight mb-2 pr-10">
                  {t.modals.consultTitle}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#5E5C57] mb-6">
                  {t.modals.consultText}
                </p>

                <div className="mb-4">
                  <label className="block text-[12px] font-semibold text-[#5E5C57] mb-2">
                    {t.modals.topic}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {c.services.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedServiceId(s.id)}
                        className={`px-3.5 py-2 rounded-full text-[13px] font-medium border transition-colors cursor-pointer ${
                          selectedServiceId === s.id
                            ? 'bg-[#171717] text-white border-[#171717]'
                            : 'bg-white text-[#171717] border-[#E6E3DE] hover:border-[#B8A18A]'
                        }`}
                      >
                        {s.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="consultation-note"
                    className="block text-[12px] font-semibold text-[#5E5C57] mb-2"
                  >
                    {t.modals.noteLabel}
                  </label>
                  <textarea
                    id="consultation-note"
                    rows={3}
                    value={clientQuestion}
                    onChange={(e) => setClientQuestion(e.target.value)}
                    placeholder={t.modals.notePlaceholder}
                    className="w-full rounded-[14px] bg-white border border-[#E6E3DE] focus:border-[#B8A18A] focus:outline-none px-4 py-3 text-[14px] text-[#171717] placeholder:text-[#777570]/60 resize-none"
                  />
                </div>

                <div className="space-y-3">
                  <a
                    href={buildWhatsAppInquiry()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-[#C5B19B] hover:bg-[#D8C8B7] text-[#171717] text-[14px] font-semibold px-6 py-3.5 rounded-full transition-colors"
                  >
                    <span>{t.modals.writeWhatsapp}</span>
                    <Send className="w-4 h-4" />
                  </a>

                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-2 bg-white border border-[#E6E3DE] hover:border-[#171717] text-[#171717] text-[14px] font-medium px-6 py-3.5 rounded-full transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#B8A18A]" />
                    <span className="whitespace-nowrap">
                      <span className="max-[420px]:hidden">{t.modals.call}: </span>
                      {SITE_CONFIG.phoneDisplay}
                    </span>
                  </a>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E6E3DE] flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[12px] text-[#777570]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#B8A18A]" />
                    {c.address}
                  </span>
                  <span>{c.workingHours}</span>
                </div>
              </div>
            )}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
