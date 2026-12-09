import enExperiences from '../../public/data/en/experiences.json';
import esExperiences from '../../public/data/es/experiences.json';
import enProjects from '../../public/data/en/projects.json';
import esProjects from '../../public/data/es/projects.json';
import enEducation from '../../public/data/en/education.json';
import esEducation from '../../public/data/es/education.json';
import { Experience } from './models/experience';
import { Project } from './models/project';
import { Education } from './models/education';

/**
 * public/data/<language>/ holds one translation of the same content. Only the text may
 * differ: ids and slugs build the prerendered URLs, and dates, images and links must not
 * drift apart when one language is edited and the other is forgotten.
 */
describe('Translated data', () => {
  it('should have the same experiences in every language', () => {
    const shape = (list: Experience[]) =>
      list.map(({ id, startDate, endDate, technologies }) => ({ id, startDate, endDate, technologies: technologies.length }));
    expect(shape(esExperiences)).toEqual(shape(enExperiences));
  });

  it('should have the same projects, dates, links and images in every language', () => {
    const shape = (list: Project[]) =>
      list.map((project) => ({
        slug: project.slug,
        startDate: project.startDate,
        endDate: project.endDate,
        links: project.links?.map((link) => link.url),
        cover: project.cover?.src,
        sections: project.sections?.map((section) =>
          section.blocks.map((block) => (block.type === 'images' ? block.images.map((image) => image.src) : block.type)),
        ),
      }));
    // JSON imports type `type` as string, not as the 'paragraph' | 'images' union.
    expect(shape(esProjects as Project[])).toEqual(shape(enProjects as Project[]));
  });

  it('should have the same education entries in every language', () => {
    const shape = (list: Education[]) =>
      list.map(({ kind, startDate, endDate, credentialUrl }) => ({ kind, startDate, endDate, credentialUrl }));
    expect(shape(esEducation as Education[])).toEqual(shape(enEducation as Education[]));
  });
});
