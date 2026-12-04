import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProjectCard } from './project-card';
import { Project } from '../../models/project';

const baseProject: Project = {
  slug: 'datisgo',
  name: 'DatisGO',
  description: 'Time-tracking platform',
  startDate: '2023-01-01',
  endDate: null,
  technologies: ['Angular', 'Spring Boot'],
};

const withCover: Project = {
  ...baseProject,
  cover: { src: '/images/projects/datisgo/cover.webp', alt: 'Dashboard', width: 1600, height: 1000 },
};

describe('ProjectCard', () => {
  async function render(project: Project, priority = false): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [ProjectCard],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(ProjectCard);
    fixture.componentRef.setInput('project', project);
    fixture.componentRef.setInput('priority', priority);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('should link the name to the detail page and show dates, summary and technologies', async () => {
    const card = await render(baseProject);

    const link = card.querySelector('h3 a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('/projects/datisgo');
    expect(link.textContent).toContain('DatisGO');
    expect(card.textContent).toContain('Present');
    expect(card.textContent).toContain('Time-tracking platform');
    expect(card.querySelector('app-tag-list')?.textContent).toContain('Spring Boot');
  });

  it('should not render an image or a two-column layout without a cover', async () => {
    const card = await render(baseProject);

    expect(card.querySelector('img')).toBeNull();
    expect(card.querySelector('.grid')?.className).not.toContain('sm:grid-cols');
  });

  it('should show the cover as a decorative, lazy image by default', async () => {
    const card = await render(withCover);
    const img = card.querySelector('img')!;

    expect(img.getAttribute('src')).toBe('/images/projects/datisgo/cover.webp');
    expect(img.getAttribute('alt')).toBe('');
    expect(img.getAttribute('loading')).toBe('lazy');
  });

  it('should load the cover eagerly with high priority when asked to', async () => {
    const img = (await render(withCover, true)).querySelector('img')!;

    expect(img.getAttribute('loading')).toBe('eager');
    expect(img.getAttribute('fetchpriority')).toBe('high');
  });
});
