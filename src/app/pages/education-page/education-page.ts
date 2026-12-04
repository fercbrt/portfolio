import { Component, inject } from '@angular/core';
import { Section } from '../../components/section/section';
import { EducationCard } from '../../components/education-card/education-card';
import { ErrorMessage } from '../../components/error-message/error-message';
import { EducationService } from '../../services/education-service/education-service';

@Component({
  imports: [Section, EducationCard, ErrorMessage],
  selector: 'app-education-page',
  styleUrl: './education-page.css',
  templateUrl: './education-page.html',
})
export class EducationPage {
  private readonly educationService = inject(EducationService);

  protected readonly degrees = this.educationService.degrees;
  protected readonly certifications = this.educationService.certifications;
  protected readonly educationResource = this.educationService.educationResource;

  protected reload(): void {
    this.educationService.reload();
  }
}
