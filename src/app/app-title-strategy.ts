import { inject, Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { ProfileService } from './services/profile-service/profile-service';

/**
 * Single place that formats document titles:
 * "Projects" → "Projects · <name>", and no title → "<name> · <role>".
 * Provided in root and registered with `useExisting`, so pages that set their
 * own title (e.g. the experience filter) inject this same instance and reuse `format`.
 */
@Injectable({ providedIn: 'root' })
export class AppTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly profile = inject(ProfileService);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.title.setTitle(this.format(this.buildTitle(snapshot)));
  }

  format(pageTitle?: string): string {
    return pageTitle
      ? `${pageTitle} · ${this.profile.name}`
      : `${this.profile.name} · ${this.profile.role}`;
  }
}
