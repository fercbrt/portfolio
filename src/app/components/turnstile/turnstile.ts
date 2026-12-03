import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  isDevMode,
  output,
  viewChild,
} from '@angular/core';
import { ThemeService } from '../../services/theme-service/theme-service';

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
        },
      ): string;
      reset(widgetId: string): void;
      remove(widgetId: string): void;
    }
  | undefined;

// The real site key only works on fercbrt.es; `ng serve` (localhost) uses
// Cloudflare's test key, which pairs with the test secret in contact-bot's .dev.vars.
export const TURNSTILE_SITE_KEY = isDevMode() ? '1x00000000000000000000AA' : '0x4AAAAAAGcYenkoTPRfLz_P';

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

  private readonly container = viewChild.required<ElementRef<HTMLElement>>('container');
  private widgetId: string | undefined;

  constructor() {
    // Runs only in the browser, so the widget never touches the DOM during SSR.
    afterNextRender(() => {
      if (typeof turnstile === 'undefined') return; // script blocked, or unit tests
      const theme = this.themeService.theme();
      this.widgetId = turnstile.render(this.container().nativeElement, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: theme === 'system' ? 'auto' : theme,
        callback: (token) => this.tokenChange.emit(token),
        'expired-callback': () => this.tokenChange.emit(''),
        'error-callback': () => this.tokenChange.emit(''),
      });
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
