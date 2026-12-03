import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CONTENT } from '../data/siteData';
import { I18nContext } from './context';
import { DEFAULT_LANG, LANGS, type Lang } from './types';
import { UI } from './ui';

const STORAGE_KEY = 'site-lang';

function isLang(value: unknown): value is Lang {
  return LANGS.some((l) => l.code === value);
}

/** Язык: ?lang=kk в адресе → сохранённый выбор → язык браузера → русский. */
function detectInitialLang(): Lang {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (isLang(fromUrl)) return fromUrl;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* localStorage может быть недоступен — просто идём дальше */
  }
  const browser = (navigator.language || '').toLowerCase();
  if (browser.startsWith('kk') || browser.startsWith('kz')) return 'kk';
  return DEFAULT_LANG;
}

function setMeta(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute('content', content);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, t: UI[lang], c: CONTENT[lang] }),
    [lang, setLang]
  );

  // Язык документа, заголовок вкладки и описание для поисковиков
  useEffect(() => {
    const t = UI[lang];
    document.documentElement.lang = LANGS.find((l) => l.code === lang)!.htmlLang;
    document.title = t.meta.title;
    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.title);
    setMeta('meta[property="og:description"]', t.meta.description);
    setMeta('meta[property="og:locale"]', lang === 'kk' ? 'kk_KZ' : 'ru_RU');
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
