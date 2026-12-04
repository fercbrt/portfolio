import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { ProjectService } from '../services/project-service/project-service';

/** /projects/:slug only matches existing projects; anything else falls through to the 404 page. */
export const projectExistsGuard: CanMatchFn = async (route, segments) => {
  const projectService = inject(ProjectService);
  const slug = segments[1]?.path ?? '';
  const status = await projectService.whenLoaded();
  if (status === 'error') {
    // Let the page show the error and its retry button instead of a misleading 404
    return true;
  }
  return projectService.getProject(slug) !== undefined;
};
