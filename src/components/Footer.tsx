import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteData';
import { useI18n } from '../i18n/context';
import { LogoMark } from './ui/SectionPrimitives';

export function Footer() {
  const { t, c } = useI18n();
  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="py-10 sm:py-12 border-t border-[#E6E3DE]/80 mt-6">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
          {/* Left: Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-3 w-fit shrink-0 whitespace-nowrap order-1"
          >
            <LogoMark className="w-7 h-7 text-[#171717]" />
            <div className="flex flex-col leading-none">
              <span className="text-[13px] font-semibold tracking-[0.14em] text-[#171717] uppercase">
                {SITE_CONFIG.brandName}
              </span>
              <span className="text-[9px] font-medium tracking-[0.28em] text-[#777570] uppercase mt-1">
                {c.brandSubtitle}
              </span>
            </div>
          </a>

          {/* Center: Links */}
          <nav
            className="flex flex-wrap items-center gap-x-7 gap-y-3 order-3 w-full lg:order-2 lg:w-auto"
            aria-label={t.footer.nav}
          >
            {c.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="text-[13px] font-medium text-[#5E5C57] hover:text-[#171717] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Socials */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#5E5C57] order-2 lg:order-3">
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#171717] transition-colors"
            >
              Instagram
            </a>
            <a
              href={getWhatsAppUrl(c.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#171717] transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={SITE_CONFIG.socials.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#171717] transition-colors"
            >
              Telegram
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-[#E6E3DE]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#777570]">
          <span>{c.copyright}</span>
          <span>
            {c.city} · {c.workingHours}
          </span>
        </div>
      </div>
    </footer>
  );
}
