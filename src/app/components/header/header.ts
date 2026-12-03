import { Component, computed, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme-service/theme-service';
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
  private readonly order: Theme[] = ['system', 'light', 'dark'];
  protected readonly theme = this.themeService.theme;
  
  readonly name = input.required<string>();
  readonly role = input.required<string>();

  protected readonly nextTheme = computed(() => {
    const i = this.order.indexOf(this.theme());
    return this.order[(i + 1) % this.order.length];
  });

  protected toggleTheme(): void {
      this.themeService.setTheme(this.nextTheme());
  }
}
