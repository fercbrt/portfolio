# Portfolio: learning mode

I'm building my professional portfolio (milestones, experience, education,
projects) in Angular 22 to strengthen my Angular skills.

## How Claude must work here
- Act as a tutor. NEVER create or edit files in this project; I write all the code.
- Give me one small goal at a time, explain the concepts, review my code
  and tell me what to improve and why, without fixing it for me.
- Answer from the official docs using the Angular MCP
  (search_documentation, get_best_practices, ai_tutor).

## Project decisions
- Angular CLI 22, Tailwind v4, no AI config files. Run CLI commands with `npx ng`.
- Rendering: every route is prerendered at build time (outputMode "static", no Node
  server). Routes live in app.routes.server.ts; experience/:id and projects/:slug get
  their params from public/data/en/experiences.json and projects.json. GitHub data on /projects is frozen at build time; the
  daily CI run redeploys to keep it fresh. @angular/platform-server must match the
  exact @angular/core version.
- Code runs in Node during the build: never use window/document/localStorage
  directly (use DOCUMENT, afterNextRender, defaultView with try/catch).
- 404: the build's postbuild script copies 404/index.html to 404.html (root and es/); Cloudflare
  serves the nearest one with a real 404 status (not_found_handling "404-page", html_handling
  "drop-trailing-slash" so /experience is served without a redirect).
- Styling: use the semantic color tokens from @theme in src/styles.css
  (fg, body, muted, subtle, surface, primary, accent, ring, danger, success…), never palette
  colors (gray-700, blue-700…) in templates. Repeated class strings become
  @utility in src/styles.css.
- Theme: dark values live twice in styles.css (data-theme="dark" and the
  prefers-color-scheme block); keep both in sync. The storage key 'theme' is shared
  by ThemeService and the inline script in index.html.
- Build: critical CSS inlining is disabled (angular.json) because it dropped the
  theme and sr-only rules.
- Content model (models/content.ts), shared by experience, projects and education:
  ContentSection (heading, blocks[]) where ContentBlock is a discriminated union
  ({type:'paragraph', text} | {type:'images', images[]}); block order = page order.
  ContentSections renders it with @switch + `@default never(block);` so a new block
  type fails the build until it gets its @case. Text is plain strings (no innerHTML).
- Images: ImageAsset (src, alt, width, height, caption?) in public/images/<section>/<id>/
  as WebP, ~1600 px wide max, rendered with NgOptimizedImage (ngSrc, lazy by default,
  no priority below the fold). alt is required: describe the image, or "" if decorative.
- Dates: always render ranges with <app-date-range> (handles "Present", a single date
  when start = end, and the screen-reader "to"). Lists of dated items are sorted with
  utils/sort-by-date.ts (ongoing first, then most recent), always on a copy.
- Naming: "Project" = projects added by hand (public/data/projects.json, slug URLs);
  "Repository" = GitHub repos (RepositoryService, RepositoryCard). /projects shows both.
- i18n: compile-time @angular/localize. English is the source locale, served from the root
  (subPath ""); Spanish is a second build under /es/ (`npm run build` makes both, 20 pages).
  Template texts use i18n / i18n-<attr> and code uses $localize, always with a custom ID
  (@@area.name). After changing texts: `npx ng extract-i18n --output-path src/locale`, then
  add the <target> to src/locale/messages.es.xlf (i18nMissingTranslation is "error", so a
  missing unit fails the build). Develop in Spanish with `npm run start:es` (served at /).
  @angular/localize must match the exact @angular/core version (install as pkg@x.y.z).
- Languages: LanguageService (LOCALE_ID → 'en' | 'es', dataUrl(), pathIn()); the header links
  to the same page in the other language with a plain href (other build, full reload).
  HeadService sets description/OG per language and canonical + hreflang links per page.
- Data files in public/data/<lang>/ (en and es) are plain JSON edited by hand, the same
  content translated: ids, slugs, dates, links and images must match (data.spec.ts checks
  it). Services fetch them with a base-relative URL (data/es/…), required by the es prerender. Skeleton values are marked
  TODO; CI refuses to deploy while any TODO remains in public/data.
- LCP images: only the first project card cover and the detail-page cover use
  `priority`; every other image stays lazy. Card covers are decorative (alt="").
- Page titles: set only the page name in app.routes.ts; AppTitleStrategy.format()
  adds the owner's name. Static meta/OG tags in index.html are shared by every page
  (per-page descriptions with the Meta service are a possible next step).

## Roadmap
0. Setup and workspace structure
1. Layout: components, input()
2. Data: interfaces, services, inject()
3. Lists: @for/@if, parent → child data
4. State: signal, computed, effect
5. Navigation: router, route params, lazy loading
6. Contact form: validation
7. External data: HttpClient, resource()/httpResource()
8. Polish: theme, @defer, accessibility 
9. Quality and deployment: tests, SSR/prerendering, deploy
10. Content: richer experience, own projects, education
11. Internationalization: English and Spanish ← current phase

## Progress
- Phase 0: done; understood the bootstrap chain.
- Phase 1: done; learned about components, inputs and basic tailwind classes.
- Phase 2: done; created and injected the experience service.
- Phase 3: done; implemented template's control directives in some components.
- Phase 4: done; learned about effect(), signal() and computed() frameworks to implement it in the web application.
- Phase 5: done; created pages, routing, guards and tests
- Phase 6: done; created contact page with the new signal form feature by Angular v22
- Phase 7: done; learned about HttpClient and resource() to fetch data from an external API.
- Contact form connected to contact-bot (separate repo: github.com/fercbrt/contact-bot,
  API at https://contact.fercbrt.es): honeypot, Turnstile widget and dev/prod API URL.
  Done directly by Claude as a one-off exception (commits a4dc902, b039b7f).
- Phase 8: done. Lighthouse (mobile): Accessibility 100 on all pages, Performance 87–98, SEO 91.
  - 8.1: shared styles as Tailwind @utility (focus-ring, link, menu-link, button-base, input-base).
  - 8.2: semantic color tokens with @theme; all templates migrated off palette colors.
  - 8.3: light/dark theme: prefers-color-scheme + data-theme override, ThemeService
    (signal + effect, DOCUMENT, localStorage via defaultView with try/catch), icon toggle
    in the header, View Transitions cross-fade with reduced-motion, inline script in
    index.html to avoid the theme flash, Turnstile follows the theme.
  - 8.4: @defer (on viewport) for Turnstile with a same-size placeholder; queried by
    template ref so it gets its own chunk.
  - 8.5: skip link, "opens in new tab" notices, Lighthouse audit and fixes: critical CSS
    inlining disabled, Turnstile script loaded on demand, sticky footer (CLS), meta
    description + Open Graph, AppTitleStrategy for page titles.
  - Done by Claude as one-off exceptions: token fixes, View Transitions, inline theme
    script fix, Turnstile formatting, SEO tags and AppTitleStrategy.
  - Known, not fixable from code: Best Practices 81 from Cloudflare's injected bot-detection
    script; robots.txt warning from Cloudflare's managed robots.txt (Content-Signal);
    /projects LCP depended on the GitHub API (solved by prerendering in Phase 9).
- Phase 9: done. Site live at https://fercbrt.es on Cloudflare Workers static assets.
  - 9.1: deploy with wrangler.jsonc and `npm run deploy` (commit 06dc4ad).
  - 9.2: unit tests with coverage (@vitest/coverage-v8): guard, experience page, field
    errors, project card, header theme toggle, AppTitleStrategy; contact spec uses
    DeferBlockBehavior.Manual. 59 tests, ~90 % lines. Always break the code once to
    see each new test fail.
  - 9.3: prerendering (SSG) of all 7 routes + 404 page, hydration checked in a browser.
  - 9.4: GitHub Actions (.github/workflows/ci.yml): tests, build, check that /projects
    has repos, and deploy on push to master and daily at 05:00 UTC. Needs the
    CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID repository secrets.
  - Done by Claude as one-off exceptions: most 9.2 specs and all of 9.3/9.4.
  - Result: Lighthouse (mobile) Performance 99 on every page after prerendering.
- Phase 10 (in progress):
  - 10.1: content model (ImageAsset, ContentSection); Experience gets optional sections.
  - 10.2: DateRange component replaces the duplicated date logic.
  - 10.3: ContentSections component; blocks with interleaved paragraphs and images
    (discriminated union and exhaustive @switch done by Claude as a one-off exception).
  - 10.5: GitHub model renamed to Repository; Project model + projects.json (DatisGO and
    the JISBD 2025 paper, with images); ProjectService; /projects split into "Projects"
    (ProjectCard) and "GitHub repositories".
  - 10.6: /projects/:slug detail page (guard, title resolver, prerendered per slug).
  - 10.7: /education page (degrees and certifications) and nav link.
  - 10.8: 96 tests, ~92 % lines.
  - Done by Claude as one-off exceptions: all of 10.5–10.8.
  - education.json filled from the CV (2 degrees, MongoDB certification, 2 UEx courses).
  - Pending: experience sections and images; per-page meta descriptions; Lighthouse
    after deploy.
- Phase 11: done by Claude as a one-off exception (whole phase, on request).
  - 11.1: @angular/localize@22.2.5, i18n block in angular.json (en root, es /es/), "es" build
    and serve configurations, localize in production.
  - 11.2–11.4: all templates marked with custom IDs; $localize for route titles, role,
    contact errors, sort labels, theme label; ICU plural for repository stars. 79 messages.
  - 11.5: public/data/en and public/data/es; data.spec.ts keeps both in sync.
  - 11.6: language link in the header, hreflang/canonical/OG per page, Turnstile in the
    page language.
  - 11.7: postbuild 404 per language, CI checks /es/projects too; checked with wrangler dev.
  - 107 tests (each new one seen failing once).
  - To review: Spanish wording of the data files and messages.es.xlf.
- AdSense (for teclazo.fercbrt.es, verified on the root domain): google-adsense-account meta in
  src/index.html and public/ads.txt. Done by Claude as a one-off exception (on request).
