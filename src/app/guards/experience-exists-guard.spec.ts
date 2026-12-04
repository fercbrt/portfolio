import { TestBed } from '@angular/core/testing';
import { CanMatchFn, PartialMatchRouteSnapshot, Route, UrlSegment } from '@angular/router';
import { experienceExistsGuard } from './experience-exists-guard';
import { ExperienceService } from '../services/experience-service/experience-service';

describe('experienceExistsGuard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => experienceExistsGuard(...guardParameters));

  const segments = [new UrlSegment('experience', {}), new UrlSegment('1', {})];
  const snapshot = {} as PartialMatchRouteSnapshot;

  function setup(status: 'resolved' | 'error', experience?: object) {
    TestBed.configureTestingModule({
      providers: [{
        provide: ExperienceService,
        useValue: {
          whenLoaded: () => Promise.resolve(status),
          getExperience: () => experience,
        },
      }],
    });
  }

  it('should match when the experience exists', async () => {
    setup('resolved', { id: 1 });
    expect(await executeGuard({} as Route, segments, snapshot)).toBe(true);
  });

  it('should not match when the experience does not exist', async () => {
    setup('resolved');
    expect(await executeGuard({} as Route, segments, snapshot)).toBe(false);
  });

  it('should match when loading failed, so the page can show the error', async () => {
    setup('error');
    expect(await executeGuard({} as Route, segments, snapshot)).toBe(true);
  });
});
