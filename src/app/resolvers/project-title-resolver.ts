import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ProjectService } from '../services/project-service/project-service';

/** Page title for /projects/:slug: the project's name (AppTitleStrategy adds the owner's name). */
export const projectTitleResolver: ResolveFn<string> = async (route) => {
  // inject() must run before the first await
  const projectService = inject(ProjectService);
  await projectService.whenLoaded();
  return projectService.getProject(route.paramMap.get('slug') ?? '')?.name ?? $localize`:Page title@@title.projects:Projects`;
};
