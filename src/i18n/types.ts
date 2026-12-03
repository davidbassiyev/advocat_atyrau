export type Lang = 'ru' | 'kk';

export const LANGS: { code: Lang; short: string; label: string; htmlLang: string }[] = [
  { code: 'ru', short: 'РУС', label: 'Русский', htmlLang: 'ru' },
  { code: 'kk', short: 'ҚАЗ', label: 'Қазақша', htmlLang: 'kk' },
];

export const DEFAULT_LANG: Lang = 'ru';
