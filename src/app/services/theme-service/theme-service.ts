import { DOCUMENT, effect, inject, Service, signal } from '@angular/core';
import { Theme } from '../../models/theme';

@Service()
export class ThemeService {
    // Also read by the inline script in index.html: keep them in sync.
    private readonly storageKey = 'theme';
    private readonly document = inject(DOCUMENT);
    private readonly _theme = signal<Theme>(this.readStoredTheme());

    readonly theme = this._theme.asReadonly();

    constructor() {
        effect(() => {
            const theme = this._theme();
            const html = this.document.documentElement;

            const apply = () => {
                if (theme === 'system') {
                    html.removeAttribute('data-theme');
                } else {
                    html.setAttribute('data-theme', theme);
                }
            };

            // Cross-fade between themes where the View Transitions API exists;
            // older browsers, tests (jsdom) and the server just apply it.
            if ('startViewTransition' in this.document) {
                this.document.startViewTransition(apply);
            } else {
                apply();
            }
            this.saveTheme(theme);
        });
    }

    private readStoredTheme(): Theme {
        try {
            const stored = this.document.defaultView?.localStorage?.getItem(this.storageKey);
            return stored === 'light' || stored === 'dark' ? stored : 'system';
        } catch {
            return 'system';
        }
    }

    private saveTheme(theme: Theme): void {
        try {
            this.document.defaultView?.localStorage?.setItem(this.storageKey, theme);
        } catch {
            // Do nothing
        }
    }

    setTheme(theme: Theme): void {
        this._theme.set(theme);
    }
}