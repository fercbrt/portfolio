import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ProjectDetailPage } from './project-detail-page';
import { Project } from '../../models/project';

const project: Project = {
  slug: 'datisgo',
  name: 'DatisGO',
  description: 'Time-tracking platform',
  startDate: '2023-01-01',
  endDate: null,
  technologies: ['Angular'],
  links: [{ label: 'Live site', url: 'https://www.datisgo.com' }],
  cover: { src: '/images/cover.webp', alt: 'Admin dashboard', width: 1600, height: 1000, caption: 'Dashboard' },
  sections: [{ heading: 'Features', blocks: [{ type: 'paragraph', text: 'Clock-ins' }] }],
};

describe('ProjectDetailPage', () => {
  let fixture: ComponentFixture<ProjectDetailPage>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectDetailPage],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProjectDetailPage);
    fixture.componentRef.setInput('slug', 'datisgo');
    TestBed.tick();
  });

  afterEach(() => httpTesting.verify());

  function host(): HTMLElement {
    return fixture.nativeElement as HTMLElement;
  }

  async function load(projects: Project[]): Promise<void> {
    httpTesting.expectOne('data/en/projects.json').flush(projects);
    await fixture.whenStable();
  }

  it('should show the project with its dates, summary, technologies and sections', async () => {
    await load([project]);

    expect(host().querySelector('h2')?.textContent).toContain('DatisGO');
    expect(host().textContent).toContain('Present');
    expect(host().textContent).toContain('Time-tracking platform');
    expect(host().querySelector('app-tag-list')?.textContent).toContain('Angular');
    expect(host().querySelector('app-content-sections h3')?.textContent).toContain('Features');
  });

  it('should open external links in a new tab and announce it', async () => {
    await load([project]);

    const link = [...host().querySelectorAll('a')].find((a) => a.textContent?.includes('Live site'))!;
    expect(link.getAttribute('href')).toBe('https://www.datisgo.com');
    expect(link.target).toBe('_blank');
    expect(link.rel).toContain('noopener');
    expect(link.querySelector('.sr-only')?.textContent).toContain('opens in new tab');
  });

  it('should show the cover with its alt and caption, loaded with high priority', async () => {
    await load([project]);

    const img = host().querySelector('figure img')!;
    expect(img.getAttribute('alt')).toBe('Admin dashboard');
    expect(img.getAttribute('fetchpriority')).toBe('high');
    expect(host().querySelector('figcaption')?.textContent).toContain('Dashboard');
  });

  it('should render without the optional parts', async () => {
    await load([{ ...project, links: undefined, cover: undefined, sections: undefined }]);

    expect(host().querySelector('img')).toBeNull();
    expect(host().querySelector('app-content-sections')).toBeNull();
    expect(host().textContent).not.toContain('Live site');
  });

  it('should show the error and retry when loading fails', async () => {
    httpTesting.expectOne('data/en/projects.json').error(new ProgressEvent('error'));
    await fixture.whenStable();

    expect(host().textContent).toContain('Could not load the project.');

    const retry = [...host().querySelectorAll('button')].find((b) => b.textContent?.includes('Try again'))!;
    retry.click();
    TestBed.tick();
    await load([project]);

    expect(host().querySelector('h2')?.textContent).toContain('DatisGO');
  });
});
