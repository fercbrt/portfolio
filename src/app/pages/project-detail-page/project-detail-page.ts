import { Component, computed, inject, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../services/project-service/project-service';
import { Section } from '../../components/section/section';
import { ArrowLeftCircleIcon } from '../../components/arrow-left-circle-icon/arrow-left-circle-icon';
import { ArrowTopRightOnSquareIcon } from '../../components/arrow-top-right-on-square-icon/arrow-top-right-on-square-icon';
import { DateRange } from '../../components/date-range/date-range';
import { TagList } from '../../components/tag-list/tag-list';
import { ContentSections } from '../../components/content-sections/content-sections';
import { ErrorMessage } from '../../components/error-message/error-message';

@Component({
  imports: [
    NgOptimizedImage,
    RouterLink,
    Section,
    ArrowLeftCircleIcon,
    ArrowTopRightOnSquareIcon,
    DateRange,
    TagList,
    ContentSections,
    ErrorMessage,
  ],
  selector: 'app-project-detail-page',
  styleUrl: './project-detail-page.css',
  templateUrl: './project-detail-page.html',
})
export class ProjectDetailPage {
  private readonly projectService = inject(ProjectService);

  /** From the :slug route param (withComponentInputBinding). */
  readonly slug = input.required<string>();

  protected readonly project = computed(() => this.projectService.getProject(this.slug()));
  protected readonly projectResource = this.projectService.projectResource;

  protected reload(): void {
    this.projectService.reload();
  }
}
