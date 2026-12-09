import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ProjectsPage } from './projects-page';
import { Repository } from '../../models/repository';
import { Project } from '../../models/project';

const ownRepository: Repository = {
  id: 1,
  name: 'Project Mock',
  description: null,
  html_url: 'http://example.com',
  homepage: null,
  language: null,
  topics: [],
  stargazers_count: 0,
  updated_at: '2000-01-01',
  fork: false,
};

const forkedRepository: Repository = { ...ownRepository, id: 2, name: 'Forked', fork: true };

const finishedProject: Project = {
  slug: 'finished',
  name: 'Finished project',
  description: '',
  startDate: '2024-01-01',
  endDate: '2024-06-01',
  technologies: [],
};
const ongoingProject: Project = { ...finishedProject, slug: 'ongoing', name: 'Ongoing project', endDate: null };

const isProjectsJson = (url: string) => url === 'data/en/projects.json';
const isRepos = (url: string) => url.includes('/repos');

describe('ProjectsPage', () => {
  let httpTesting: HttpTestingController;
  let fixture: ComponentFixture<ProjectsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsPage],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProjectsPage);
    TestBed.tick();
  });

  afterEach(() => httpTesting.verify());

  function text(): string {
    return (fixture.nativeElement as HTMLElement).textContent!;
  }

  function headings(): string[] {
    return [...fixture.nativeElement.querySelectorAll('h2')].map((h: HTMLElement) => h.textContent!.trim());
  }

  it('should show own projects and GitHub repositories in separate sections', async () => {
    httpTesting.expectOne((req) => isProjectsJson(req.url)).flush([finishedProject, ongoingProject]);
    httpTesting.expectOne((req) => isRepos(req.url)).flush([ownRepository, forkedRepository]);
    await fixture.whenStable();

    expect(headings()).toEqual(['Projects', 'GitHub repositories']);
    const projectNames = [...fixture.nativeElement.querySelectorAll('app-project-card h3')].map(
      (h: HTMLElement) => h.textContent!.trim(),
    );
    expect(projectNames).toEqual(['Ongoing project', 'Finished project']);
    expect(fixture.nativeElement.querySelectorAll('app-repository-card').length).toBe(1);
  });

  it('should link each project to its detail page', async () => {
    httpTesting.expectOne((req) => isProjectsJson(req.url)).flush([finishedProject]);
    httpTesting.expectOne((req) => isRepos(req.url)).flush([]);
    await fixture.whenStable();

    const link = fixture.nativeElement.querySelector('app-project-card h3 a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('/projects/finished');
  });

  it('should keep showing repositories when the projects fail to load', async () => {
    httpTesting.expectOne((req) => isProjectsJson(req.url)).error(new ProgressEvent('error'));
    httpTesting.expectOne((req) => isRepos(req.url)).flush([ownRepository]);
    await fixture.whenStable();

    expect(text()).toContain('Could not load projects.');
    expect(fixture.nativeElement.querySelectorAll('app-repository-card').length).toBe(1);
  });

  it('should keep showing projects when GitHub fails', async () => {
    httpTesting.expectOne((req) => isProjectsJson(req.url)).flush([finishedProject]);
    httpTesting.expectOne((req) => isRepos(req.url)).error(new ProgressEvent('error'));
    await fixture.whenStable();

    expect(text()).toContain('Could not load repositories.');
    expect(fixture.nativeElement.querySelectorAll('app-project-card').length).toBe(1);
  });
});
