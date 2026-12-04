import { Component, input } from '@angular/core';
import { Repository } from '../../models/repository';
import { DatePipe } from '@angular/common';
import { TagList } from '../tag-list/tag-list';
import { ArrowTopRightOnSquareIcon } from '../arrow-top-right-on-square-icon/arrow-top-right-on-square-icon';

@Component({
  imports: [DatePipe, TagList, ArrowTopRightOnSquareIcon],
  selector: 'app-repository-card',
  styleUrl: './repository-card.css',
  templateUrl: './repository-card.html',
  host: {
    class: 'block',
  }
})
export class RepositoryCard {
  public readonly repository = input.required<Repository>();
}
