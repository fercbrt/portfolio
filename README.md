# Portfolio

My personal portfolio, live at **[fercbrt.es](https://fercbrt.es)**.

Built with Angular 22 as a hands-on project to learn modern Angular step by step:
signals, Signal Forms, `httpResource`, standalone components and zoneless change detection.

## Features

- **Experience**: list with technology filters and a detail page per role
  (async route guard waits for the data before matching).
- **Projects**: my public GitHub repositories, loaded live from the GitHub API
  with `httpResource`, forks filtered out and server-side sorting.
- **Contact form**: Signal Forms validation, honeypot field and Cloudflare Turnstile.
  Messages go to [contact-bot](https://github.com/fercbrt/contact-bot), my own
  Cloudflare Worker that rate-limits submissions and forwards them to Telegram.
- **Accessible UI**: semantic headings, live regions for loading and errors,
  `aria-pressed` toggle chips, visible focus styles and screen-reader-only text.
- **Resilient data loading**: loading, error and retry states with a shared
  `ErrorMessage` component.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Angular 22 (standalone components, signals, zoneless) |
| Forms | Signal Forms (`form()`, `FormRoot`, submission errors) |
| Data | `HttpClient`, `httpResource` |
| Styling | Tailwind CSS v4 |
| Testing | Vitest, `HttpTestingController` |
| Hosting | Cloudflare Workers (static assets) |
| Anti-spam | Cloudflare Turnstile + honeypot |

## Project structure

```
src/app/
├── components/   Reusable UI: cards, tag list, error message, Turnstile widget…
├── directives/   ToggleChip (accessible toggle buttons)
├── guards/       experienceExistsGuard (async canMatch)
├── models/       Interfaces: Experience, Project, Contact
├── pages/        Routed pages (lazy loaded)
└── services/     Experience, Project (GitHub API), Contact (POST to contact-bot)
```

## Getting started

Requirements: Node.js and npm.

```bash
npm install
npm start          # http://localhost:4200
```

In development, the contact form posts to `http://localhost:8787/contact`.
To try it end to end, run [contact-bot](https://github.com/fercbrt/contact-bot)
locally with `npx wrangler dev`.

## Scripts

| Command | Description |
|---|---|
| `npm start` | Development server |
| `npm run build` | Production build in `dist/portfolio/browser` |
| `npm test` | Unit tests with Vitest (no real network calls) |
| `npm run deploy` | Build and deploy to Cloudflare Workers |

## Roadmap

- [x] Layout, data services, lists and state with signals
- [x] Routing with lazy loading and guards
- [x] Contact form with Signal Forms
- [x] External data with `HttpClient` and `httpResource`
- [x] Deploy on Cloudflare Workers
- [ ] Polish: light/dark theme, `@defer`, accessibility review
- [ ] Prerendering and CI with GitHub Actions

## Related

- [contact-bot](https://github.com/fercbrt/contact-bot): backend for the contact form
  (Cloudflare Worker + D1 + Telegram bot).
