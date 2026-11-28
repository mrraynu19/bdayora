# Bdayora implementation plan

## Scope and approach

Deliver a static, responsive website with no account system, server, database, payment, or third-party API. The single-page app at `/` switches between generator and recipient celebration mode from validated URL parameters. Support information pages are standalone crawlable HTML at `/about/`, `/privacy-policy/`, `/terms/`, `/disclaimer/`, `/contact/`, and `/accessibility/`. Browser code will build user-controlled content through safe DOM APIs, with URLSearchParams as the link format and no greeting-content persistence or analytics. The existing single-page route will use an inline, CSP-hashed preflight gate to load the centralized ad module only when no greeting parameter is present; generator ads are created separately from recipient actions.

Core areas: shared identity and responsive styles; centralized locale resources for 15 greeting languages; 18 data-driven template designs with category filters; live preview; link generation/copy/WhatsApp/native share/message copy/card download; celebration confetti and motion preferences; support pages; static metadata and deployment files. Use only HTML, CSS, SVG, vanilla JavaScript, Canvas, and Web APIs. Keep Cloudflare Pages as a static deployment target with no build dependencies.

## Project structure

- `index.html`: content-bearing homepage, generator/celebration shells, metadata and structured data.
- `assets/css/`: design tokens, layout, components, template treatments, reduced-motion/responsive behavior.
- `assets/js/`: locale loading, template definitions, validation, generator, celebration/confetti, sharing, app coordination, and centralized generator-only advertising configuration.
- `locales/*.json`: centralized UI strings and greeting text for each supported language.
- `assets/`: original wordmark, favicon, app/social icons, and the custom hero illustration.
- `about/index.html`, `privacy-policy/index.html`, `terms/index.html`, `disclaimer/index.html`, `contact/index.html`, `accessibility/index.html`: crawlable support pages with consistent navigation and breadcrumbs.
- Root static-hosting and discovery files: `404.html`, `robots.txt`, `sitemap.xml`, `llms.txt`, `manifest.webmanifest`, `_headers`, `_redirects`, `manus-routes.json`.
- `tests/`: lightweight browser-independent checks for URL validation, locale coverage and the template library.
- `README.md`: local preview and Cloudflare Pages launch notes, including domain/legal/translation review prerequisites.

## Design direction

Three low-probability candidates: **Playful birthday editorial** (0.07); **Soft romantic stationery** (0.06); **Modern celebration atelier** (0.05). Choose **Modern celebration atelier**: an editorial, tactile greeting-card experience that feels polished yet cheerful rather than like a generic form.

- **Design Movement:** Modern celebration atelier, borrowing the considered spacing and paper-like tactility of contemporary stationery while keeping interaction crisp and digital.
- **Core Principles:** Pink-first brand identity; celebration expressed through a few crafted details; immediate comprehension and working controls; inclusive, light, responsive accessibility.
- **Color Philosophy:** Primary #EC4899 and deep #DB2777 make the brand unmistakably warm; #FFF5FA and white provide calm, readable space; #29212A/#786A76 maintain legibility; #F5C76A is reserved for celebratory highlights, not a second brand color. Avoid loud multi-stop gradients and heavy shadows.
- **Layout Paradigm:** Editorial split hero and generator/preview pairing on wide screens; compact, single-column flow on phones; theme chooser is the one intentional responsive grid. Content width is constrained for comfortable reading, with modular sections and clear visual transitions.
- **Signature Elements:** A small four-point sparkle in the wordmark; fine confetti/sparkle motifs around the greeting card; a paper-like card edge with a restrained pink highlight.
- **Interaction Philosophy:** Every step gives immediate preview feedback; selections have clear focus/selected states; actions report only outcomes the browser confirms; link creation is local and transparent.
- **Animation:** Short card entrance and gentle float/confetti, started without delaying greeting visibility. Pause effects when the page is hidden, honor `prefers-reduced-motion`, and keep interactions available regardless of canvas support.
- **Typography System:** Poppins for brand/headings and Nunito Sans for interface/body with appropriate system-script fallbacks. Load limited weights with `font-display: swap`; use `dir=rtl` for Arabic.
- **Brand Essence:** A free, no-signup birthday link maker for anyone who wants to send a personal greeting across languages; **warm, thoughtful, effortless**.
- **Brand Voice:** Joyful, concise, reassuring. Examples: “Make someone’s birthday extra special.” “One link. One beautiful surprise.”
- **Wordmark & Logo:** Bespoke SVG wordmark with rounded Bdayora lettering and a small custom sparkle above the final letters; a standalone sparkle glyph remains recognizable at favicon size.
- **Signature Brand Color:** Bdayora Pink `#EC4899`.

## Constraints and launch notes

The requested static architecture cannot create unique social crawler metadata per query-string greeting; use one generic, branded social card and say so clearly. The intended `bdayora.com` origin is named in the PRD but custom-domain purchase/configuration is not confirmed; verify ownership and set the production origin before treating its canonical/sitemap entries as launch-ready. Legal copy and non-English translations are drafts requiring appropriate review before production. No public deployment or domain change is included in this implementation task.
