import { RenderMode, ServerRoute } from '@angular/ssr';
import experiences from '../../public/data/experiences.json';

/**
 * Every page is prerendered at build time (outputMode "static" in angular.json).
 * GitHub data on /projects is frozen at build time; a scheduled redeploy keeps it fresh.
 */
export const serverRoutes: ServerRoute[] = [
  {
    // One HTML file per experience. Read the same JSON the app fetches, so a new
    // experience gets its page on the next build without touching this file.
    path: 'experience/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => experiences.map(({ id }) => ({ id: String(id) })),
  },
  {
    // The catch-all route only gets one file, 404.html, which Cloudflare serves
    // (with a 404 status) for any path that has no prerendered file.
    path: '**',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => [{ '**': '404' }],
  },
];
