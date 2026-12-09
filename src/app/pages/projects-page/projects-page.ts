import { Component, inject } from '@angular/core';
import { Section } from '../../components/section/section';
import { RepositoryService } from '../../services/repository-service/repository-service';
import { ProjectService } from '../../services/project-service/project-service';
import { RepositorySort } from '../../models/repository';
import { ToggleChip } from '../../directives/toggle-chip';
import { RepositoryCard } from '../../components/repository-card/repository-card';
import { ProjectCard } from '../../components/project-card/project-card';
import { ErrorMessage } from '../../components/error-message/error-message';

@Component({
  imports: [Section, ToggleChip, RepositoryCard, ProjectCard, ErrorMessage],
  selector: 'app-projects-page',
  templateUrl: './projects-page.html',
})
export class ProjectsPage {
  private readonly projectService = inject(ProjectService);
  private readonly repositoryService = inject(RepositoryService);

  protected readonly projects = this.projectService.projects;
  protected readonly projectResource = this.projectService.projectResource;

  protected readonly repositories = this.repositoryService.repositories;
  protected readonly repositoryResource = this.repositoryService.repositoryResource;

  protected readonly sort = this.repositoryService.sort;
  protected readonly sortOptions: { value: RepositorySort; label: string }[] = [
    { value: 'created', label: $localize`:Repository sort option@@repositories.sort.created:Newest` },
    { value: 'updated', label: $localize`:Repository sort option@@repositories.sort.updated:Recently updated` },
    { value: 'pushed', label: $localize`:Repository sort option@@repositories.sort.pushed:Recently pushed` },
    { value: 'full_name', label: $localize`:Repository sort option@@repositories.sort.name:Name (A-Z)` },
  ];

  protected setSort(sort: RepositorySort): void {
    this.repositoryService.setSort(sort);
  }

  protected reloadProjects(): void {
    this.projectService.reload();
  }

  protected reloadRepositories(): void {
    this.repositoryService.reload();
  }
}
