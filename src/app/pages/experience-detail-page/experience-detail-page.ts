import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { ExperienceService } from '../../services/experience-service/experience-service';
import { Section } from '../../components/section/section';
import { RouterLink } from '@angular/router';
import { ArrowLeftCircleIcon } from '../../components/arrow-left-circle-icon/arrow-left-circle-icon';
import { TagList } from '../../components/tag-list/tag-list';
import { ErrorMessage } from '../../components/error-message/error-message';
import { DateRange } from '../../components/date-range/date-range';
import { ContentSections } from '../../components/content-sections/content-sections';
@Component({
  imports: [Section, RouterLink, ArrowLeftCircleIcon, TagList, ErrorMessage, DateRange, ContentSections],
  selector: 'app-experience-detail-page',
  styleUrl: './experience-detail-page.css',
  templateUrl: './experience-detail-page.html',
})
export class ExperienceDetailPage {
  private readonly experienceService = inject(ExperienceService);
  

  readonly id = input.required({ transform: numberAttribute });

  protected readonly experience = computed(
    () => this.experienceService.getExperience(this.id())
  );
  protected readonly experienceResource = this.experienceService.experienceResource;

  protected reload(): void {
    this.experienceService.reload();
  }
}
