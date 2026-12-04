import { Component, inject } from '@angular/core';
import { Section } from '../../components/section/section';
import { RepositoryService } from '../../services/repository-service/repository-service';
import { RepositorySort } from '../../models/repository';
import { ToggleChip } from '../../directives/toggle-chip';
import { RepositoryCard } from '../../components/repository-card/repository-card';
import { ErrorMessage } from '../../components/error-message/error-message';

@Component({
  imports: [Section, ToggleChip, RepositoryCard, ErrorMessage],
  selector: 'app-projects-page',
  templateUrl: './projects-page.html',
})
export class ProjectsPage {
  private readonly repositoryService = inject(RepositoryService);

  protected readonly repositories = this.repositoryService.repositories;
  protected readonly repositoryResource = this.repositoryService.repositoryResource;
  
  protected readonly sort = this.repositoryService.sort;
  protected readonly sortOptions: { value: RepositorySort; label: string }[] = [
    { value: 'created', label: 'Newest' },
    { value: 'updated', label: 'Recently updated' },
    { value: 'pushed', label: 'Recently pushed' },
    { value: 'full_name', label: 'Name (A-Z)' },
  ];

  protected setSort(sort: RepositorySort): void {
    this.repositoryService.setSort(sort);
  }

  protected reload(): void {
    this.repositoryService.reload();
  }
}
