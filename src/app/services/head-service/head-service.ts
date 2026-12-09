import { DestroyRef, DOCUMENT, inject, Service } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { Language, LANGUAGES, LanguageService, SITE_ORIGIN } from '../language-service/language-service';
import { ProfileService } from '../profile-service/profile-service';

/**
 * Keeps the parts of <head> that depend on the language and the page up to date.
 * It runs while every page is prerendered, so crawlers see the result in the HTML:
 * - description and Open Graph tags in the build's language (index.html has the English ones);
 * - <link rel="canonical"> and one <link rel="alternate" hreflang> per language, so search
 *   engines know /projects and /es/projects are the same page in two languages.
 */
@Service()
export class HeadService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly languageService = inject(LanguageService);
  private readonly profile = inject(ProfileService);
  private readonly destroyRef = inject(DestroyRef);

  /** Call once, from the root component. */
  init(): void {
    const description = $localize`:Meta description of every page@@meta.description:${this.profile.name}:name:, ${this.profile.role}:role:. Portfolio with projects in Angular, Spring and Odoo, professional experience and a contact form.`;
    const title = `${this.profile.name} · ${this.profile.role}`;
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:locale', content: this.languageService.language === 'es' ? 'es_ES' : 'en_US' });

    const subscription = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event) => this.updateLinks(event.urlAfterRedirects));
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }

  private updateLinks(routerUrl: string): void {
    if (this.isNotFoundPage()) {
      // A missing page has no canonical URL and no translations.
      this.document.head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]').forEach((link) => link.remove());
      return;
    }
    const urlIn = (code: Language) =>
      SITE_ORIGIN + this.languageService.pathIn(code, routerUrl);

    const current = urlIn(this.languageService.language);
    this.setLink('canonical', current);
    this.meta.updateTag({ property: 'og:url', content: current });
    for (const { code } of LANGUAGES) {
      this.setLink('alternate', urlIn(code), code);
    }
    // Visitors whose language is neither get the English (source) version.
    this.setLink('alternate', urlIn('en'), 'x-default');
  }

  private isNotFoundPage(): boolean {
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    return route.routeConfig?.path === '**';
  }

  /** Creates or updates <link rel="..." [hreflang="..."]> in <head>. */
  private setLink(rel: string, href: string, hreflang?: string): void {
    const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
    let link = this.document.head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      if (hreflang) {
        link.setAttribute('hreflang', hreflang);
      }
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }
}
