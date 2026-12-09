import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { EducationPage } from './education-page';
import { Education } from '../../models/education';

const degree: Education = {
  kind: 'degree',
  title: 'Bachelor',
  institution: 'UEx',
  startDate: '2019-09-01',
  endDate: '2024-07-01',
};
const certification: Education = { ...degree, kind: 'certification', title: 'Cert', startDate: '2025-01-01', endDate: '2025-01-01' };

describe('EducationPage', () => {
  let fixture: ComponentFixture<EducationPage>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EducationPage],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(EducationPage);
    TestBed.tick();
  });

  afterEach(() => httpTesting.verify());

  function headings(): string[] {
    return [...fixture.nativeElement.querySelectorAll('h2')].map((h: HTMLElement) => h.textContent!.trim());
  }

  it('should show degrees and certifications in separate sections', async () => {
    httpTesting.expectOne('data/en/education.json').flush([certification, degree]);
    await fixture.whenStable();

    expect(headings()).toEqual(['Degrees', 'Certifications and courses']);
    const sections = fixture.nativeElement.querySelectorAll('app-section');
    expect(sections[0].textContent).toContain('Bachelor');
    expect(sections[1].textContent).toContain('Cert');
  });

  it('should hide the certifications section when there are none', async () => {
    httpTesting.expectOne('data/en/education.json').flush([degree]);
    await fixture.whenStable();

    expect(headings()).toEqual(['Degrees']);
  });

  it('should show the error and retry', async () => {
    httpTesting.expectOne('data/en/education.json').error(new ProgressEvent('error'));
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Could not load education.');

    const retry = [...fixture.nativeElement.querySelectorAll('button')].find((b: HTMLButtonElement) =>
      b.textContent?.includes('Try again'),
    ) as HTMLButtonElement;
    retry.click();
    TestBed.tick();
    httpTesting.expectOne('data/en/education.json').flush([degree]);
    await fixture.whenStable();

    expect(headings()).toEqual(['Degrees']);
  });
});
