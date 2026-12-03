import { createContext, useContext } from 'react';
import type { Lang } from './types';
import type { UiStrings } from './ui';
import type { SiteContent } from '../data/siteData';

export interface I18nValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Подписи интерфейса */
  t: UiStrings;
  /** Контент сайта (услуги, кейсы, отзывы…) */
  c: SiteContent;
}

export const I18nContext = createContext<I18nValue | null>(null);

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error('useI18n must be used inside <LanguageProvider>');
  return value;
}
