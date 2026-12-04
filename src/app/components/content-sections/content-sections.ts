import { Component, input } from '@angular/core';
import { ContentSection } from '../../models/content';
import { NgOptimizedImage } from '@angular/common';

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-content-sections',
  styleUrl: './content-sections.css',
  templateUrl: './content-sections.html',
})
export class ContentSections {
  readonly sections = input.required<ContentSection[]>();
}
