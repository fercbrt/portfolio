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
- Angular CLI 22, Tailwind v4, no SSR (prerendering planned for Phase 9),
  no AI config files. Run CLI commands with `npx ng`.
- Avoid using window/document/localStorage directly, so SSR is easy later.
- Styling: use the semantic color tokens from @theme in src/styles.css
  (fg, body, muted, subtle, surface, primary, accent, ring, danger, success…), never palette
  colors (gray-700, blue-700…) in templates. Repeated class strings become
  @utility in src/styles.css.
- Theme: dark values live twice in styles.css (data-theme="dark" and the
  prefers-color-scheme block); keep both in sync. The storage key 'theme' is shared
  by ThemeService and the inline script in index.html.
- Build: critical CSS inlining is disabled (angular.json) because it dropped the
  theme and sr-only rules.
- Page titles: set only the page name in app.routes.ts; AppTitleStrategy.format()
  adds the owner's name. Static meta/OG tags in index.html repeat the name until
  prerendering.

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
9. Quality and deployment: tests, SSR/prerendering, deploy ← current phase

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
- Phase 9 (partial): deploy done; site live at https://fercbrt.es on Cloudflare Workers
  static assets (wrangler.jsonc, `npm run deploy`, commit 06dc4ad). Pending: tests and
  prerendering/SSR (update assets.directory in wrangler.jsonc if the build output changes).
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
    /projects LCP depends on the GitHub API (candidate for prerendering).