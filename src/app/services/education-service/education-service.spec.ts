import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { EducationService } from './education-service';
import { Education } from '../../models/education';

const item = (kind: Education['kind'], title: string, startDate: string, endDate: string | null): Education => ({
  kind,
  title,
  institution: 'UEx',
  startDate,
  endDate,
});

describe('EducationService', () => {
  let service: EducationService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(EducationService);
    httpTesting = TestBed.inject(HttpTestingController);
    TestBed.tick();
  });

  afterEach(() => httpTesting.verify());

  it('should split degrees and certifications, each sorted ongoing first then most recent', async () => {
    const data = [
      item('certification', 'Old cert', '2022-05-01', '2022-05-01'),
      item('degree', 'Bachelor', '2019-09-01', '2024-07-01'),
      item('certification', 'New cert', '2025-03-01', '2025-03-01'),
      item('degree', 'Master', '2025-09-01', null),
    ];
    httpTesting.expectOne('data/en/education.json').flush(data);
    // The resource stores the response asynchronously: wait until the app is stable
    await TestBed.inject(ApplicationRef).whenStable();

    expect(service.degrees().map((d) => d.title)).toEqual(['Master', 'Bachelor']);
    expect(service.certifications().map((c) => c.title)).toEqual(['New cert', 'Old cert']);
    // filter() already returns a new array, so sorting it leaves the loaded data untouched
    expect(service.educationResource.value()?.map((e) => e.title)).toEqual(data.map((e) => e.title));
  });

  it('should be empty while loading or after an error', () => {
    expect(service.degrees()).toEqual([]);

    httpTesting.expectOne('data/en/education.json').error(new ProgressEvent('error'));
    TestBed.tick();

    expect(service.certifications()).toEqual([]);
  });
});
