# Homepage: notes for agents and humans

Personal homepage for Markus Einan, hosted on GitHub Pages at
https://w0rmus.github.io. Vite + React 18 + TypeScript, plain CSS with
custom properties. No UI kits, no CSS frameworks.

## Rules

- **Colors and sizes only via tokens.** `src/styles/tokens.css` is the only
  file with hex values. Components use `var(--color-…)`, `var(--space-…)`,
  `var(--radius-…)` and `var(--shadow-…)`. To change the palette, edit tokens.
- **Copy lives in `src/content`.** Components never contain page text, except
  fixed UI labels such as "View on GitHub" or form messages.
- Keep contrast at WCAG AA: body text ≥ 4.5:1, large text and UI ≥ 3:1. The
  current palette was checked: text on page 11.8:1, violet accent 5.5:1,
  indigo 5.6:1, muted text (ink at 72%) ≥ 5.1:1, text on dark violet 11.5:1.
  Don't use ink below 72% for text.
- Every animation needs a `prefers-reduced-motion` fallback.
- Components are small, typed, and keep their CSS next to them.

## Structure

```
src/
  styles/tokens.css     design tokens (palette, spacing, radii, shadows, fonts)
  styles/global.css     base styles, scroll snap, focus ring, .washed photo filter
  content/              all copy and lists (profile, skills, projects, career, athletics)
  components/<Name>/    reusable pieces: Button, Tag, Section, Nav, SkillCard,
                        ProjectCard, RoleCard, PowerMarketAnimation,
                        Milestone (+ Timeline), ContactForm, Icon, Footer
  hooks/                useSectionSnap (section snapping), useInView (pause
                        decorative animations while off screen)
  sections/             one file per page section, wiring content to components
  App.tsx               page order
public/                 files served as-is (og-image.jpg, favicon, CV PDF)
```

The original design (source of truth for look and copy) is the
"Software engineer homepage design" artifact on claude.ai, built on the
"Organic" design system.

## Common changes

- **Add a project:** add an entry to `projects` in `src/content/projects.ts`
  (title, body, tags, url, optional image). Put screenshots in `public/` and
  use a path like `./projects/agent-harness.webp`.
- **Add a role:** add an entry to `roles` in `src/content/career.ts`. Only the
  Elhub role shows the power-market animation (see `src/sections/Career.tsx`).
- **Add an athletics milestone:** add to `milestones` in
  `src/content/athletics.ts`. `Medal` and `PB` get the violet marker.
- **Add a skill:** edit `skillGroups` in `src/content/skills.ts`. Tone is
  `violet`, `indigo` or `light`.
- **New page section:** create `src/sections/Name.tsx` using `<Section id=…>`,
  add it to `App.tsx` and a link in `src/content/navigation.ts`.

## Layout behaviour

- One-pager. Each section is at least one screen tall (`Section`) and centers
  its content vertically, so every section sits in the middle of the screen
  after a snap. `align="top"` is available but currently unused.
- Snapping is done by `src/hooks/useSectionSnap.ts`, not CSS scroll snap
  (CSS snaps to the nearest point, which pulls small wheel/trackpad moves back
  and feels laggy). A wheel/trackpad move that crosses a section edge becomes
  one eased animation (own `requestAnimationFrame` loop, tune `duration` and
  `EASE` in the hook) to the next section in that direction; one gesture
  moves one section. Sections taller than the screen scroll natively.
  Athletics opts out (`<Section snap={false}>`): while any of it is on
  screen, scrolling into, through and out of the timeline is plain scrolling.
  Keyboard and scrollbar scrolls snap once they end. Only on
  mouse/trackpad screens ≥ 768×600 without reduced motion; touch scrolls
  natively.
- Type scales with the viewport: all font sizes and `--space-*` are in rem,
  and the root size (`--root-font-size`) grows from 16px to 19px on wide
  screens. Use rem for new font sizes. Page max width is 1440px.
- Sticky nav height is `--nav-height` (64px, set on the nav itself); anchors
  and snaps offset by it via `scroll-padding-top`.
- Below 720px the nav shows only brand and Contact, and the hero puts a small
  portrait and the location in a row above the text.

## Run, check, deploy

```
npm ci
npm run dev          # local dev server
npm run lint         # ESLint + Prettier rules (single quotes, no trailing commas)
npm run type-check
npm run build        # lint, prettier --write, type-check, then vite build to dist/
```

Deploy: pushing to `main` runs `.github/workflows/deploy.yml`, which builds and
publishes `dist/` to GitHub Pages. Commits are authored with the GitHub noreply
address, never a private email.

## Open TODOs

Search for `TODO` in `src/`:

- GitHub links for the three projects, LinkedIn URL, CV PDF (`public/`)
- Project screenshots and athletics photos
- Real athletics milestones (current ones are placeholders)
- Contact form only simulates sending; connect a static form service
