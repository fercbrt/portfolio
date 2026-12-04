import { booleanAttribute, Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Project } from '../../models/project';
import { DateRange } from '../date-range/date-range';
import { TagList } from '../tag-list/tag-list';

@Component({
  imports: [NgOptimizedImage, RouterLink, DateRange, TagList],
  selector: 'app-project-card',
  styleUrl: './project-card.css',
  templateUrl: './project-card.html',
  host: {
    class: 'block',
  },
})
export class ProjectCard {
  readonly project = input.required<Project>();
  /** Load the cover eagerly: set it only on the card that is the page's LCP (the first one). */
  readonly priority = input(false, { transform: booleanAttribute });
}
