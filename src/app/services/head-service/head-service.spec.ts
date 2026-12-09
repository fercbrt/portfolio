import { Component, DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { HeadService } from './head-service';

@Component({ template: '' })
class DummyPage {}

describe('HeadService', () => {
  let head: HTMLHeadElement;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'projects', component: DummyPage },
          { path: '**', component: DummyPage },
        ]),
      ],
    });
    head = TestBed.inject(DOCUMENT).head;
    head.querySelectorAll('link[rel="canonical"], link[rel="alternate"]').forEach((link) => link.remove());
    router = TestBed.inject(Router);
    TestBed.inject(HeadService).init();
  });

  const href = (selector: string) => head.querySelector(selector)?.getAttribute('href');

  it('should set the description in the build language', () => {
    expect(head.querySelector('meta[name="description"]')?.getAttribute('content')).toContain('Portfolio with projects');
    expect(head.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe('en_US');
  });

  it('should link the page to its translations', async () => {
    await router.navigateByUrl('/projects');

    expect(href('link[rel="canonical"]')).toBe('https://fercbrt.es/projects');
    expect(href('link[hreflang="en"]')).toBe('https://fercbrt.es/projects');
    expect(href('link[hreflang="es"]')).toBe('https://fercbrt.es/es/projects');
    expect(href('link[hreflang="x-default"]')).toBe('https://fercbrt.es/projects');
    expect(head.querySelectorAll('link[rel="canonical"]').length).toBe(1);
  });

  it('should not link the not-found page to anything', async () => {
    await router.navigateByUrl('/projects');
    await router.navigateByUrl('/missing');

    expect(head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(head.querySelector('link[rel="alternate"][hreflang]')).toBeNull();
  });
});
