import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectCard } from './project-card';
import { Project } from '../../models/project';

const minimalProject: Project = {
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

const fullProject: Project = {
  ...minimalProject,
  description: 'A mock description',
  homepage: 'https://example.com',
  language: 'TypeScript',
  topics: ['angular', 'tailwind'],
  stargazers_count: 3,
};

describe('ProjectCard', () => {
  let fixture: ComponentFixture<ProjectCard>;

  async function render(project: Project): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [ProjectCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectCard);
    fixture.componentRef.setInput('project', project);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('should link the name to the repository and announce the new tab', async () => {
    const card = await render(minimalProject);
    const link = card.querySelector('h3 a') as HTMLAnchorElement;

    expect(link.href).toBe(minimalProject.html_url);
    expect(link.target).toBe('_blank');
    expect(link.rel).toContain('noopener');
    expect(link.textContent).toContain('Project Mock');
    expect(link.querySelector('.sr-only')?.textContent).toContain('opens in new tab');
  });

  it('should hide the optional parts when the project has no data for them', async () => {
    const card = await render(minimalProject);

    expect(card.textContent).not.toContain('Live demo');
    expect(card.textContent).not.toContain('Language:');
    expect(card.textContent).not.toContain('★');
    expect(card.querySelector('app-tag-list')).toBeNull();
  });

  it('should show description, demo link, language, stars and topics when present', async () => {
    const card = await render(fullProject);

    expect(card.textContent).toContain('A mock description');
    const demo = [...card.querySelectorAll('a')].find((a) => a.textContent?.includes('Live demo'));
    expect(demo?.getAttribute('href')).toBe('https://example.com');
    expect(card.textContent).toContain('Language: TypeScript');
    expect(card.textContent).toContain('3 stars');
    expect(card.querySelector('app-tag-list')?.textContent).toContain('angular');
  });

  it('should use the singular "star" for exactly one star', async () => {
    const card = await render({ ...fullProject, stargazers_count: 1 });

    expect(card.textContent).toContain('1 star');
    expect(card.textContent).not.toContain('1 stars');
  });

  it('should show the last update as a machine-readable date', async () => {
    const card = await render(minimalProject);
    const time = card.querySelector('time');

    expect(time?.getAttribute('datetime')).toBe('2000-01-01');
    expect(time?.textContent).toContain('Jan 2000');
  });
});
