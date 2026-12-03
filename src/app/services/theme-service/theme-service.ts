import { DOCUMENT, effect, inject, Service, signal } from '@angular/core';
import { Theme } from '../../models/theme';

@Service()
export class ThemeService {
    private readonly document = inject(DOCUMENT);
    private readonly _theme = signal<Theme>('system');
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
        });
    }

    setTheme(theme: Theme): void {
        this._theme.set(theme);
    }
}