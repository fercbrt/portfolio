import { TestBed } from '@angular/core/testing';
import { CanMatchFn, PartialMatchRouteSnapshot, Route, UrlSegment } from '@angular/router';
import { projectExistsGuard } from './project-exists-guard';
import { ProjectService } from '../services/project-service/project-service';

describe('projectExistsGuard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => projectExistsGuard(...guardParameters));

  const segments = [new UrlSegment('projects', {}), new UrlSegment('datisgo', {})];
  const snapshot = {} as PartialMatchRouteSnapshot;
  let requestedSlug: string | undefined;

  function setup(status: 'resolved' | 'error', project?: object) {
    requestedSlug = undefined;
    TestBed.configureTestingModule({
      providers: [{
        provide: ProjectService,
        useValue: {
          whenLoaded: () => Promise.resolve(status),
          getProject: (slug: string) => {
            requestedSlug = slug;
            return project;
          },
        },
      }],
    });
  }

  it('should match when the project exists, looking it up by the URL slug', async () => {
    setup('resolved', { slug: 'datisgo' });
    expect(await executeGuard({} as Route, segments, snapshot)).toBe(true);
    expect(requestedSlug).toBe('datisgo');
  });

  it('should not match when the project does not exist', async () => {
    setup('resolved', undefined);
    expect(await executeGuard({} as Route, segments, snapshot)).toBe(false);
  });

  it('should match when loading failed, so the page can show the error', async () => {
    setup('error');
    expect(await executeGuard({} as Route, segments, snapshot)).toBe(true);
  });
});
