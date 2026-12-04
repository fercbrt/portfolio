import { computed, inject, Service, signal } from '@angular/core';
import { ProfileService } from '../profile-service/profile-service';
import { httpResource } from '@angular/common/http';
import { Repository, RepositorySort } from '../../models/repository';

@Service()
export class RepositoryService {
    private readonly profileService = inject(ProfileService);
    private readonly _sort = signal<RepositorySort>('updated');
    private readonly _repositoryResource = httpResource<Repository[]>(() => ({
        url: `https://api.github.com/users/${this.profileService.githubUsername}/repos`,
        params: {
            sort: this._sort(),
            per_page: 100
        }
    }));

    public readonly repositoryResource = this._repositoryResource.asReadonly();
    public readonly sort = this._sort.asReadonly();

    public readonly repositories = computed(() =>
        this._repositoryResource.hasValue()
            ? this._repositoryResource.value().filter(repository => !repository.fork)
            : []
    );

    setSort(sort: RepositorySort): void {
        this._sort.set(sort);
    }

    reload(): void {
        this._repositoryResource.reload();
    }
}
