import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  imports: [DatePipe],
  selector: 'app-date-range',
  styleUrl: './date-range.css',
  templateUrl: './date-range.html',
})
export class DateRange {
  readonly start = input.required<string>();
  readonly end = input<string | null | undefined>(null);
}
