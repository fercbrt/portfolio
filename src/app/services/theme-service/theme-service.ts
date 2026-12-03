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
            if (theme === 'system') {
                html.removeAttribute('data-theme');
            } else {
                html.setAttribute('data-theme', theme);
            }
        });
    }

    setTheme(theme: Theme): void {
        this._theme.set(theme);
    }
}