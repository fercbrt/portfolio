import { Component, input } from '@angular/core';
import { Experience } from '../../models/experience';
import { RouterLink } from '@angular/router';
import { TagList } from '../tag-list/tag-list';
import { DateRange } from '../date-range/date-range';

@Component({
  imports: [RouterLink, TagList, DateRange],
  selector: 'app-experience-card',
  styleUrl: './experience-card.css',
  templateUrl: './experience-card.html',
})
export class ExperienceCard {
  readonly experience = input.required<Experience>();
}
