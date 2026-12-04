import { computed, ResourceStatus, Service } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, firstValueFrom } from 'rxjs';
import { Project } from '../../models/project';

@Service()
export class ProjectService {
    private readonly _projectResource = httpResource<Project[]>(() => ({ url: '/data/projects.json' }));
    private readonly _resourceStatus$ = toObservable(this._projectResource.status);

    public readonly projectResource = this._projectResource.asReadonly();

    /** Ongoing projects first, then the most recent start date first. */
    public readonly projects = computed(() => {
        const projects = this._projectResource.hasValue() ? this._projectResource.value() : [];
        // Copy before sorting: sort() mutates, and the resource value must stay untouched.
        return [...projects].sort((a, b) =>
            Number(!b.endDate) - Number(!a.endDate) || b.startDate.localeCompare(a.startDate));
    });

    getProject(slug: string): Project | undefined {
        return this.projects().find(project => project.slug === slug);
    }

    whenLoaded(): Promise<ResourceStatus> {
        return firstValueFrom(
            this._resourceStatus$.pipe(
                filter(status => ['resolved', 'error'].includes(status))
            )
        );
    }

    reload(): void {
        this._projectResource.reload();
    }
}
