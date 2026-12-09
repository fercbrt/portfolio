import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { languageFromLocale, LanguageService } from './language-service';

describe('LanguageService', () => {
  function create(locale?: string): LanguageService {
    if (locale) {
      TestBed.configureTestingModule({ providers: [{ provide: LOCALE_ID, useValue: locale }] });
    }
    return TestBed.inject(LanguageService);
  }

  it('should map locales to the site languages, English by default', () => {
    expect(languageFromLocale('es')).toBe('es');
    expect(languageFromLocale('es-ES')).toBe('es');
    expect(languageFromLocale('en-US')).toBe('en');
    expect(languageFromLocale('fr')).toBe('en');
  });

  it('should be English in an unlocalized build (unit tests, ng serve)', () => {
    const service = create();

    expect(service.language).toBe('en');
    expect(service.dataUrl('projects.json')).toBe('data/en/projects.json');
  });

  it('should read the Spanish data in the Spanish build', () => {
    const service = create('es');

    expect(service.language).toBe('es');
    expect(service.dataUrl('projects.json')).toBe('data/es/projects.json');
  });

  it('should build the path of the same page in each language', () => {
    const service = create();

    expect(service.pathIn('es', '/projects/datisgo')).toBe('/es/projects/datisgo');
    expect(service.pathIn('en', '/projects/datisgo')).toBe('/projects/datisgo');
    expect(service.pathIn('es', '/')).toBe('/es');
    expect(service.pathIn('en', '/')).toBe('/');
    expect(service.pathIn('es', '/contact?ref=cv#form')).toBe('/es/contact');
  });
});
