import { useEffect, useState } from 'react';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, m } from 'framer-motion';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteData';
import { useI18n } from '../i18n/context';
import { LanguageSwitcher } from './LanguageSwitcher';
import { LogoMark } from './ui/SectionPrimitives';

interface HeaderProps {
  activeSection: string;
  onOpenConsultation: () => void;
}

export function Header({ activeSection, onOpenConsultation }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t, c } = useI18n();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 18);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#F7F6F3] border-b border-[#E6E3DE]/85 py-3.5'
            : 'bg-[#F7F6F3] py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-6">
          {/* Left: Brand Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-3 group focus:outline-none shrink-0 whitespace-nowrap"
            aria-label={`${SITE_CONFIG.brandName} — ${t.header.toTop}`}
          >
            <LogoMark className="w-7 h-7 text-[#171717] transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="text-[13px] font-semibold tracking-[0.14em] text-[#171717] uppercase">
                {SITE_CONFIG.brandName}
              </span>
              <span className="text-[9px] font-medium tracking-[0.28em] text-[#777570] uppercase mt-1">
                {c.brandSubtitle}
              </span>
            </div>
          </a>

          {/* Center: Navigation */}
          <nav
            className="hidden lg:flex items-center gap-7 xl:gap-9"
            aria-label={t.header.mainNav}
          >
            {c.navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative text-[13px] font-medium transition-colors duration-200 py-1 ${
                    isActive
                      ? 'text-[#171717]'
                      : 'text-[#777570] hover:text-[#171717]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B8A18A] rounded-full origin-center transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: CTA & Mobile Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={onOpenConsultation}
              className="hidden sm:inline-flex items-center gap-2 bg-[#171717] hover:bg-[#2C2A27] text-white text-[13px] font-medium px-5 py-2.5 rounded-full transition-all duration-200 cursor-pointer group"
            >
              <span>{t.header.cta}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 rounded-full border border-[#E6E3DE] bg-white flex items-center justify-center text-[#171717] hover:border-[#B8A18A] transition-colors cursor-pointer"
              aria-label={mobileOpen ? t.header.closeMenu : t.header.openMenu}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-50 bg-[#F7F6F3] flex flex-col justify-between p-6 sm:p-10 lg:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-3">
                <LogoMark className="w-7 h-7 text-[#171717]" />
                <div className="flex flex-col leading-none">
                  <span className="text-[13px] font-semibold tracking-[0.14em] text-[#171717] uppercase">
                    {SITE_CONFIG.brandName}
                  </span>
                  <span className="text-[9px] font-medium tracking-[0.28em] text-[#777570] uppercase mt-1">
                    {c.brandSubtitle}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
              <LanguageSwitcher />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 rounded-full border border-[#E6E3DE] bg-white flex items-center justify-center text-[#171717]"
                aria-label={t.header.closeMenu}
              >
                <X className="w-4 h-4" />
              </button>
              </div>
            </div>

            <nav className="flex flex-col gap-5 my-auto" aria-label={t.header.mobileNav}>
              {c.navLinks.map((link, idx) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className="text-left text-[26px] font-medium text-[#171717] hover:text-[#B8A18A] transition-colors flex items-baseline gap-4 py-1"
                >
                  <span className="text-[12px] font-medium text-[#B8A18A] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{link.label}</span>
                </button>
              ))}
            </nav>

            <div className="space-y-3 pt-6 border-t border-[#E6E3DE]">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full border border-[#E6E3DE] bg-white text-[#171717] text-[14px] font-medium"
              >
                <Phone className="w-4 h-4 text-[#B8A18A]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenConsultation();
                }}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#171717] text-white text-[14px] font-medium"
              >
                <span>{t.header.ctaLong}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={getWhatsAppUrl(c.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center text-[13px] text-[#777570] pt-1"
              >
                {t.header.whatsappDirect}
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
