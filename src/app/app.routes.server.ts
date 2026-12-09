import { RenderMode, ServerRoute } from '@angular/ssr';
import experiences from '../../public/data/en/experiences.json';
import projects from '../../public/data/en/projects.json';

/**
 * Every page is prerendered at build time (outputMode "static" in angular.json).
 * GitHub data on /projects is frozen at build time; a scheduled redeploy keeps it fresh.
 */
export const serverRoutes: ServerRoute[] = [
  {
    // One HTML file per experience (and language). Ids are the same in every
    // language (checked by data.spec.ts), so the English file is enough. A new
    // experience gets its page on the next build without touching this file.
    path: 'experience/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => experiences.map(({ id }) => ({ id: String(id) })),
  },
  {
    // One HTML file per project, from the same JSON the app fetches.
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => projects.map(({ slug }) => ({ slug })),
  },
  {
    // The catch-all route only gets one file, 404.html, which Cloudflare serves
    // (with a 404 status) for any path that has no prerendered file.
    path: '**',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => [{ '**': '404' }],
  },
];
