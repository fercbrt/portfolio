import { inject, LOCALE_ID, Service } from '@angular/core';

/** Languages the site is built in. English is the source language. */
export type Language = 'en' | 'es';

export interface LanguageOption {
  code: Language;
  /** Name of the language in that language, e.g. 'Español'. */
  label: string;
  /** Where that build is served from: '' for the root, '/es' for Spanish (angular.json subPath). */
  basePath: string;
}

export const LANGUAGES: readonly LanguageOption[] = [
  { code: 'en', label: 'English', basePath: '' },
  { code: 'es', label: 'Español', basePath: '/es' },
];

export const SITE_ORIGIN = 'https://fercbrt.es';

/**
 * Translations are compiled in (@angular/localize): every language is a separate build,
 * and LOCALE_ID tells which one is running. Without a localized build (ng serve, unit
 * tests) LOCALE_ID is the default 'en-US', which maps to English.
 */
export function languageFromLocale(locale: string): Language {
  return locale.toLowerCase().startsWith('es') ? 'es' : 'en';
}

@Service()
export class LanguageService {
  readonly language: Language = languageFromLocale(inject(LOCALE_ID));

  /**
   * Data files live in public/data/<language>/, with the same ids and slugs in every language.
   * The URL is relative on purpose: it resolves against <base href> ('/' or '/es/'), and while
   * prerendering, the Spanish build only serves files under /es/.
   */
  dataUrl(file: string): string {
    return `data/${this.language}/${file}`;
  }

  /**
   * Path of the same page in another language. `routerUrl` is the router's URL, which
   * never includes the base href: '/projects' in both builds.
   */
  pathIn(language: Language, routerUrl: string): string {
    const { basePath } = LANGUAGES.find((option) => option.code === language)!;
    const path = routerUrl.split(/[?#]/)[0];
    if (path === '/' || path === '') {
      return basePath || '/';
    }
    return `${basePath}${path}`;
  }
}
