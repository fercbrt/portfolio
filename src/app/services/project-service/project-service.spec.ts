import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProjectService } from './project-service';
import { Project } from '../../models/project';

const project = (slug: string, startDate: string, endDate: string | null): Project => ({
  slug,
  name: slug,
  description: '',
  startDate,
  endDate,
  technologies: [],
});

describe('ProjectService', () => {
  let service: ProjectService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProjectService);
    httpTesting = TestBed.inject(HttpTestingController);
    TestBed.tick();
  });

  afterEach(() => httpTesting.verify());

  async function load(projects: Project[]): Promise<void> {
    httpTesting.expectOne('data/en/projects.json').flush(projects);
    await service.whenLoaded();
  }

  it('should list ongoing projects first, then by most recent start date', async () => {
    await load([
      project('old-finished', '2020-01-01', '2020-06-01'),
      project('new-finished', '2024-01-01', '2024-06-01'),
      project('old-ongoing', '2021-01-01', null),
      project('new-ongoing', '2025-01-01', null),
    ]);

    expect(service.projects().map((p) => p.slug)).toEqual([
      'new-ongoing',
      'old-ongoing',
      'new-finished',
      'old-finished',
    ]);
  });

  it('should not reorder the loaded data in place', async () => {
    const data = [project('a', '2020-01-01', '2020-02-01'), project('b', '2024-01-01', null)];
    await load(data);

    service.projects();

    expect(service.projectResource.value()?.map((p) => p.slug)).toEqual(['a', 'b']);
  });

  it('should find a project by slug', async () => {
    await load([project('datisgo', '2023-01-01', null)]);

    expect(service.getProject('datisgo')?.slug).toBe('datisgo');
    expect(service.getProject('missing')).toBeUndefined();
  });

  it('should report the error status when loading fails', async () => {
    httpTesting.expectOne('data/en/projects.json').error(new ProgressEvent('error'));

    expect(await service.whenLoaded()).toBe('error');
    expect(service.projects()).toEqual([]);
  });
});
