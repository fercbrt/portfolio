import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { ThemeService } from '../../services/theme-service/theme-service';
import { LANGUAGES, LanguageService } from '../../services/language-service/language-service';
import { Theme } from '../../models/theme';
import { MoonIcon } from '../moon-icon/moon-icon';
import { SunIcon } from '../sun-icon/sun-icon';
import { ComputerDesktopIcon } from '../computer-desktop-icon/computer-desktop-icon';

@Component({
  imports: [RouterLink, RouterLinkActive, MoonIcon, SunIcon, ComputerDesktopIcon],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private readonly themeService = inject(ThemeService);
  private readonly languageService = inject(LanguageService);
  private readonly router = inject(Router);
  private readonly order: Theme[] = ['system', 'light', 'dark'];
  private readonly themeNames: Record<Theme, string> = {
    system: $localize`:Theme that follows the operating system@@theme.system:system`,
    light: $localize`:@@theme.light:light`,
    dark: $localize`:@@theme.dark:dark`,
  };
  protected readonly theme = this.themeService.theme;

  readonly name = input.required<string>();
  readonly role = input.required<string>();

  protected readonly nextTheme = computed(() => {
    const i = this.order.indexOf(this.theme());
    return this.order[(i + 1) % this.order.length];
  });

  protected readonly themeLabel = computed(() => {
    const current = this.themeNames[this.theme()];
    const next = this.themeNames[this.nextTheme()];
    return $localize`:Label of the theme button@@theme.toggleLabel:Theme: ${current}:current:. Switch to ${next}:next:`;
  });

  /** Router URL of the current page, e.g. '/projects/datisgo'. */
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  /** The same page in the other languages of the site. */
  protected readonly languageLinks = computed(() =>
    LANGUAGES.filter((option) => option.code !== this.languageService.language).map((option) => ({
      ...option,
      href: this.languageService.pathIn(option.code, this.url()),
    })),
  );

  protected toggleTheme(): void {
    this.themeService.setTheme(this.nextTheme());
  }
}
