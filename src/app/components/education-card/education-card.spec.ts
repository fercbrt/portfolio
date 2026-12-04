import { TestBed } from '@angular/core/testing';
import { EducationCard } from './education-card';
import { Education } from '../../models/education';

const degree: Education = {
  kind: 'degree',
  title: 'Bachelor in Software Engineering',
  institution: 'Universidad de Extremadura',
  startDate: '2019-09-01',
  endDate: '2024-07-01',
};

const certification: Education = {
  kind: 'certification',
  title: 'Cloud Practitioner',
  institution: 'AWS',
  startDate: '2025-03-01',
  endDate: '2025-03-01',
  description: 'Fundamentals of cloud computing.',
  credentialUrl: 'https://example.com/credential',
  skills: ['AWS'],
};

describe('EducationCard', () => {
  async function render(education: Education): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [EducationCard],
    }).compileComponents();

    const fixture = TestBed.createComponent(EducationCard);
    fixture.componentRef.setInput('education', education);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('should show title, institution and study period, without optional parts', async () => {
    const card = await render(degree);

    expect(card.querySelector('h3')?.textContent).toContain('Bachelor in Software Engineering');
    expect(card.textContent).toContain('Universidad de Extremadura');
    expect(card.querySelectorAll('time').length).toBe(2);
    expect(card.querySelector('a')).toBeNull();
    expect(card.querySelector('app-tag-list')).toBeNull();
  });

  it('should show a certification with one date, description, skills and credential link', async () => {
    const card = await render(certification);

    expect(card.querySelectorAll('time').length).toBe(1);
    expect(card.textContent).toContain('Fundamentals of cloud computing.');
    expect(card.querySelector('app-tag-list')?.textContent).toContain('AWS');

    const link = card.querySelector('a')!;
    expect(link.getAttribute('href')).toBe('https://example.com/credential');
    expect(link.target).toBe('_blank');
    expect(link.querySelector('.sr-only')?.textContent).toContain('Cloud Practitioner (opens in new tab)');
  });
});
