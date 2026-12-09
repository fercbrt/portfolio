import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { ExperiencePage } from './experience-page';
import { Experience } from '../../models/experience';

const EXPERIENCES_URL = 'data/en/experiences.json';

const angularJob: Experience = {
  id: 1,
  company: 'Company A',
  position: 'Developer',
  description: '',
  startDate: '2024-01-01',
  technologies: ['Angular', 'Docker'],
};
const odooJob: Experience = { ...angularJob, id: 2, company: 'Company B', technologies: ['Odoo'] };

describe('ExperiencePage', () => {
  let fixture: ComponentFixture<ExperiencePage>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExperiencePage],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { snapshot: { title: 'Experience' } } },
      ],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ExperiencePage);
    TestBed.tick();
  });

  afterEach(() => httpTesting.verify());

  /** Answers the pending request and waits for the page to render. */
  async function load(experiences: Experience[]): Promise<void> {
    httpTesting.expectOne(EXPERIENCES_URL).flush(experiences);
    await fixture.whenStable();
  }

  /** Finds a button by its visible text, as a user would. */
  function button(text: string): HTMLButtonElement {
    const buttons = [...fixture.nativeElement.querySelectorAll('button')] as HTMLButtonElement[];
    const found = buttons.find((b) => b.textContent?.trim() === text);
    if (!found) throw new Error(`No button with text "${text}"`);
    return found;
  }

  function cards(): NodeListOf<HTMLElement> {
    return fixture.nativeElement.querySelectorAll('app-experience-card');
  }

  it('should show one card per experience', async () => {
    await load([angularJob, odooJob]);

    expect(cards().length).toBe(2);
  });

  it('should filter by technology and update the title', async () => {
    await load([angularJob, odooJob]);

    button('Angular').click();
    await fixture.whenStable();

    // Check which card stays, not only how many: an inverted filter also leaves one card.
    expect(cards().length).toBe(1);
    expect(cards()[0].textContent).toContain('Company A');
    expect(button('Angular').getAttribute('aria-pressed')).toBe('true');
    expect(button('All').getAttribute('aria-pressed')).toBe('false');
    expect(TestBed.inject(Title).getTitle()).toContain('Angular | Experience');
  });

  it('should show every experience again when "All" is pressed', async () => {
    await load([angularJob, odooJob]);
    button('Odoo').click();
    await fixture.whenStable();

    button('All').click();
    await fixture.whenStable();

    expect(cards().length).toBe(2);
    expect(TestBed.inject(Title).getTitle()).not.toContain('Odoo');
  });

  it('should show the error and request the data again on retry', async () => {
    httpTesting.expectOne(EXPERIENCES_URL).error(new ProgressEvent('error'));
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Could not load experience.');

    button('Try again').click();
    TestBed.tick();

    httpTesting.expectOne(EXPERIENCES_URL).flush([angularJob]);
    await fixture.whenStable();
    expect(cards().length).toBe(1);
  });
});
