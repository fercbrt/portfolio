import {
  afterNextRender,
  Component,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  isDevMode,
  output,
  viewChild,
} from '@angular/core';
import { ThemeService } from '../../services/theme-service/theme-service';
import { LanguageService } from '../../services/language-service/language-service';

// Global defined by https://challenges.cloudflare.com/turnstile/v0/api.js (loaded in index.html).
declare const turnstile:
  | {
      render(
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          'expired-callback': () => void;
          'error-callback': () => void;
          theme?: 'light' | 'dark' | 'auto';
          language?: string;
        },
      ): string;
      reset(widgetId: string): void;
      remove(widgetId: string): void;
    }
  | undefined;

// The real site key only works on fercbrt.es; `ng serve` (localhost) uses
// Cloudflare's test key, which pairs with the test secret in contact-bot's .dev.vars.
export const TURNSTILE_SITE_KEY = isDevMode() ? '1x00000000000000000000AA' : '0x4AAAAAAGcYenkoTPRfLz_P';

const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let scriptLoaded: Promise<void> | undefined;

function loadTurnstileScript(document: Document): Promise<void> {
  scriptLoaded ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = TURNSTILE_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Turnstile script failed to load'));
    document.head.appendChild(script);
  });
  return scriptLoaded;
}

@Component({
  selector: 'app-turnstile',
  template: '<div #container></div>',
  host: {
    class: 'block w-75 min-h-16.25'
  }
})
export class Turnstile {
  /** Emits the token when the challenge is solved, and '' when it expires or fails. */
  readonly tokenChange = output<string>();

  private readonly themeService = inject(ThemeService);
  private readonly language = inject(LanguageService).language;
  private readonly document = inject(DOCUMENT);

  private readonly container = viewChild.required<ElementRef<HTMLElement>>('container');
  private widgetId: string | undefined;

  constructor() {
    // Runs only in the browser, so the widget never touches the DOM during SSR.
    afterNextRender(() => {
      loadTurnstileScript(this.document)
        .then(() => {
          if (typeof turnstile === 'undefined') return; // script blocked, or unit tests
          const theme = this.themeService.theme();
          this.widgetId = turnstile.render(this.container().nativeElement, {
            sitekey: TURNSTILE_SITE_KEY,
            theme: theme === 'system' ? 'auto' : theme,
            // Same language as the page, not the browser's.
            language: this.language,
            callback: (token) => this.tokenChange.emit(token),
            'expired-callback': () => this.tokenChange.emit(''),
            'error-callback': () => this.tokenChange.emit(''),
          });
        })
        .catch(() => this.tokenChange.emit(''));
    });

    inject(DestroyRef).onDestroy(() => {
      if (this.widgetId !== undefined && typeof turnstile !== 'undefined') {
        turnstile.remove(this.widgetId);
      }
    });
  }

  /** Tokens are single-use: get a new one after every submission. */
  reset(): void {
    if (this.widgetId === undefined || typeof turnstile === 'undefined') return;
    turnstile.reset(this.widgetId);
    this.tokenChange.emit('');
  }
}
