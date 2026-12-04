import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, convertToParamMap, RouterStateSnapshot } from '@angular/router';
import { projectTitleResolver } from './project-title-resolver';
import { ProjectService } from '../services/project-service/project-service';

describe('projectTitleResolver', () => {
  function resolve(slug: string, project?: { name: string }) {
    TestBed.configureTestingModule({
      providers: [{
        provide: ProjectService,
        useValue: {
          whenLoaded: () => Promise.resolve('resolved'),
          getProject: (requested: string) => (requested === slug ? project : undefined),
        },
      }],
    });
    const route = { paramMap: convertToParamMap({ slug }) } as ActivatedRouteSnapshot;
    return TestBed.runInInjectionContext(() =>
      projectTitleResolver(route, {} as RouterStateSnapshot),
    ) as Promise<string>;
  }

  it('should use the project name as the page title', async () => {
    expect(await resolve('datisgo', { name: 'DatisGO' })).toBe('DatisGO');
  });

  it('should fall back to "Projects" when the project is unknown', async () => {
    expect(await resolve('missing')).toBe('Projects');
  });
});
