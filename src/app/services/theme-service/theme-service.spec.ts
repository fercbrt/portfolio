import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme-service';
import { DOCUMENT } from '@angular/core';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set and remove data-theme on <html>', () => {
    const html = TestBed.inject(DOCUMENT).documentElement;

    service.setTheme('dark');
    TestBed.tick();
    expect(html.getAttribute('data-theme')).toBe('dark');

    service.setTheme('system');
    TestBed.tick();
    expect(html.getAttribute('data-theme')).toBeNull();
  });
});
