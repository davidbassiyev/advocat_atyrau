import { useI18n } from '../i18n/context';
import { LANGS } from '../i18n/types';

interface LanguageSwitcherProps {
  className?: string;
  size?: 'sm' | 'md';
}

/** Переключатель языка «РУС / ҚАЗ» в стиле сайта. */
export function LanguageSwitcher({ className = '', size = 'sm' }: LanguageSwitcherProps) {
  const { lang, setLang, t } = useI18n();
  const pad = size === 'md' ? 'px-4 py-2 text-[13px]' : 'px-2.5 py-1.5 text-[11px]';

  return (
    <div
      role="group"
      aria-label={t.langSwitcher}
      className={`inline-flex items-center p-1 rounded-full bg-white border border-[#E6E3DE] ${className}`}
    >
      {LANGS.map((l) => {
        const active = l.code === lang;
        return (
          <button
            key={l.code}
            type="button"
            lang={l.htmlLang}
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            title={l.label}
            className={`${pad} rounded-full font-semibold tracking-[0.06em] leading-none transition-colors duration-200 cursor-pointer ${
              active
                ? 'bg-[#171717] text-white'
                : 'text-[#777570] hover:text-[#171717]'
            }`}
          >
            {l.short}
          </button>
        );
      })}
    </div>
  );
}
