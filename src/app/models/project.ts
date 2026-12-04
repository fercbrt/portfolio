import { ContentSection, ImageAsset } from './content';

/** An external link of a project: live site, paper, video... */
export interface ProjectLink {
  /** Visible text, e.g. 'Live site'. */
  label: string;
  url: string;
}

/** A project added by hand (not from GitHub), shown in /projects and /projects/:slug. */
export interface Project {
  /** URL id: /projects/<slug>. Lowercase with hyphens, unique, never changed once published. */
  slug: string;
  name: string;
  /** Short summary for the card. */
  description: string;
  startDate: string;
  /** Missing or null = still ongoing. */
  endDate?: string | null;
  technologies: string[];
  /** Optional image for the card, stored in public/images/projects/<slug>/. */
  cover?: ImageAsset;
  links?: ProjectLink[];
  /** Long content for the detail page. */
  sections?: ContentSection[];
}
