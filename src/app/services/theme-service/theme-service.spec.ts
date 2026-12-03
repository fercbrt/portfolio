import { TestBed } from '@angular/core/testing';
import { DOCUMENT } from '@angular/core';
import { ThemeService } from './theme-service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    localStorage.clear();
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

  it('should save the chosen theme', () => {
    service.setTheme('dark');
    TestBed.tick();
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('should start with the stored theme', () => {
    localStorage.setItem('theme', 'dark');
    TestBed.resetTestingModule();
    const fresh = TestBed.inject(ThemeService);
    expect(fresh.theme()).toBe('dark');
  });

  it('should ignore an invalid stored value', () => {
    localStorage.setItem('theme', 'azul');
    TestBed.resetTestingModule();
    const fresh = TestBed.inject(ThemeService);
    expect(fresh.theme()).toBe('system');
  });
});