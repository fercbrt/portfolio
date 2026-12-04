import { Component, input } from '@angular/core';
import { Project } from '../../models/project';
import { DatePipe } from '@angular/common';
import { TagList } from '../tag-list/tag-list';
import { ArrowTopRightOnSquareIcon } from '../arrow-top-right-on-square-icon/arrow-top-right-on-square-icon';

@Component({
  imports: [DatePipe, TagList, ArrowTopRightOnSquareIcon],
  selector: 'app-project-card',
  styleUrl: './project-card.css',
  templateUrl: './project-card.html',
  host: {
    class: 'block',
  }
})
export class ProjectCard {
  public readonly project = input.required<Project>();
}
