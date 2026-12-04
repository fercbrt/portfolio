import { Component, input } from '@angular/core';
import { Education } from '../../models/education';
import { DateRange } from '../date-range/date-range';
import { TagList } from '../tag-list/tag-list';
import { ArrowTopRightOnSquareIcon } from '../arrow-top-right-on-square-icon/arrow-top-right-on-square-icon';

@Component({
  imports: [DateRange, TagList, ArrowTopRightOnSquareIcon],
  selector: 'app-education-card',
  styleUrl: './education-card.css',
  templateUrl: './education-card.html',
  host: {
    class: 'block',
  },
})
export class EducationCard {
  readonly education = input.required<Education>();
}
