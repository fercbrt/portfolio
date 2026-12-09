import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DOCUMENT } from '@angular/core';
import { provideRouter, Router } from '@angular/router';
import { Header } from './header';

describe('Header', () => {
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    // ThemeService reads the saved theme on creation: start every test from 'system'.
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([{ path: '**', children: [] }])],
    }).compileComponents();
    TestBed.inject(DOCUMENT).documentElement.removeAttribute('data-theme');

    fixture = TestBed.createComponent(Header);
    fixture.componentRef.setInput('name', 'Example name');
    fixture.componentRef.setInput('role', 'Example role');
    await fixture.whenStable();
  });

  function themeButton(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('button[aria-label^="Theme"]');
  }

  async function clickTheme(): Promise<void> {
    themeButton().click();
    await fixture.whenStable();
  }

  it('should show the name, the role and the navigation links', () => {
    const header = fixture.nativeElement as HTMLElement;

    expect(header.querySelector('h1')?.textContent).toContain('Example name');
    expect(header.textContent).toContain('Example role');
    const links = [...header.querySelectorAll('nav a')].map((a) => a.textContent?.trim());
    expect(links).toEqual(['Home', 'Experience', 'Education', 'Projects', 'Contact']);
  });

  it('should describe the current theme and the next one in the button label', () => {
    expect(themeButton().getAttribute('aria-label')).toBe('Theme: system. Switch to light');
  });

  it('should cycle system → light → dark → system and apply it to <html>', async () => {
    const html = TestBed.inject(DOCUMENT).documentElement;

    await clickTheme();
    expect(html.getAttribute('data-theme')).toBe('light');
    expect(themeButton().getAttribute('aria-label')).toBe('Theme: light. Switch to dark');

    await clickTheme();
    expect(html.getAttribute('data-theme')).toBe('dark');

    await clickTheme();
    expect(html.hasAttribute('data-theme')).toBe(false);
    expect(themeButton().getAttribute('aria-label')).toBe('Theme: system. Switch to light');
  });

  it('should link to the same page in Spanish', async () => {
    const link = () => fixture.nativeElement.querySelector('a[hreflang="es"]') as HTMLAnchorElement;
    expect(link().textContent?.trim()).toBe('Español');
    expect(link().getAttribute('lang')).toBe('es');

    await TestBed.inject(Router).navigateByUrl('/projects/datisgo');
    await fixture.whenStable();

    expect(link().getAttribute('href')).toBe('/es/projects/datisgo');
  });
});
