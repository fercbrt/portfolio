import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RepositoryCard } from './repository-card';
import { Repository } from '../../models/repository';

const minimalRepository: Repository = {
  id: 1,
  name: 'Project Mock',
  description: null,
  html_url: 'https://github.com/example/project-mock',
  homepage: null,
  language: null,
  topics: [],
  stargazers_count: 0,
  updated_at: '2000-01-01',
  fork: false,
};

const fullRepository: Repository = {
  ...minimalRepository,
  description: 'A mock description',
  homepage: 'https://example.com',
  language: 'TypeScript',
  topics: ['angular', 'tailwind'],
  stargazers_count: 3,
};

describe('RepositoryCard', () => {
  let fixture: ComponentFixture<RepositoryCard>;

  async function render(repository: Repository): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [RepositoryCard],
    }).compileComponents();

    fixture = TestBed.createComponent(RepositoryCard);
    fixture.componentRef.setInput('repository', repository);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('should link the name to the repository and announce the new tab', async () => {
    const card = await render(minimalRepository);
    const link = card.querySelector('h3 a') as HTMLAnchorElement;

    expect(link.href).toBe(minimalRepository.html_url);
    expect(link.target).toBe('_blank');
    expect(link.rel).toContain('noopener');
    expect(link.textContent).toContain('Project Mock');
    expect(link.querySelector('.sr-only')?.textContent).toContain('opens in new tab');
  });

  it('should hide the optional parts when the project has no data for them', async () => {
    const card = await render(minimalRepository);

    expect(card.textContent).not.toContain('Live demo');
    expect(card.textContent).not.toContain('Language:');
    expect(card.textContent).not.toContain('★');
    expect(card.querySelector('app-tag-list')).toBeNull();
  });

  it('should show description, demo link, language, stars and topics when present', async () => {
    const card = await render(fullRepository);

    expect(card.textContent).toContain('A mock description');
    const demo = [...card.querySelectorAll('a')].find((a) => a.textContent?.includes('Live demo'));
    expect(demo?.getAttribute('href')).toBe('https://example.com');
    expect(card.textContent).toContain('Language: TypeScript');
    expect(card.textContent).toContain('3 stars');
    expect(card.querySelector('app-tag-list')?.textContent).toContain('angular');
  });

  it('should use the singular "star" for exactly one star', async () => {
    const card = await render({ ...fullRepository, stargazers_count: 1 });

    expect(card.textContent).toContain('1 star');
    expect(card.textContent).not.toContain('1 stars');
  });

  it('should show the last update as a machine-readable date', async () => {
    const card = await render(minimalRepository);
    const time = card.querySelector('time');

    expect(time?.getAttribute('datetime')).toBe('2000-01-01');
    expect(time?.textContent).toContain('Jan 2000');
  });
});
