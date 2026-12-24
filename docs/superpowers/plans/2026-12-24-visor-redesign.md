# Visor Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Astro site with a statically generated Next.js site led by an interactive visor portrait.

**Architecture:** Markdown in `content/` is read at build time by `lib/content.ts`. The scene is a framework-free WebGL2 module; the page's HTML decides where the name and portrait sit, and the scene measures those elements and draws over them. If the scene can't run, that HTML (an SVG name and a still image) is what people see.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind 4, unified/remark/rehype with Shiki, Vitest. npm.

**Spec:** `docs/superpowers/specs/2026-12-24-visor-redesign-design.md`

## Global Constraints

- Colours: night `#090722`, pale sky `#DCE8FF`, dusk blue `#93A5D8`, indigo line `#2A2A66`, visor red `#FF4664`. Dark only.
- Font: Familjen Grotesk; monospace only in code.
- Site URL: `https://www.yash.wtf`. No reference to `zaggonaut` may remain.
- Post and project body text is unedited, except image paths.
- Every current address works, with its exact capitals.
- Work stays on `redesign/nextjs-visor`. Commit only when Yash asks; nothing is pushed or deployed.

## Review Focus

1. WebGL context lost mid-visit: the still image and SVG name come back (Task 3).
2. Unknown slug or wrong capitals, such as `/blog/openfga`: 404, not a crash (Task 2 test; Task 5 check).
3. Resizing or rotating: name and portrait stay aligned with the page (Task 3).
4. Long post titles and wide code or tables on a phone: no sideways page scroll (Task 5).
5. `&` or `<` in a title: valid RSS (Task 4 test).

## Files

```
content/{blog,projects}/*.md    moved from src/pages, body unedited
lib/site.ts                     name, URLs, social links, nav
lib/content.ts                  read, sort, render Markdown
lib/experience.ts               roles
lib/rss.ts                      feed builder
lib/scene/{glyphs,layout,shader,scene}.ts
components/{VisorScene,PixelName,PixelIcon,Header,Footer,Band,...}.tsx
app/                            routes, sitemap, robots, rss.xml, preview images
public/scene/, public/images/blog/
```

### Task 1: Next.js in place of Astro

- [ ] Remove `astro.config.mjs`, `src/`, template images. `git mv` Markdown to `content/`.
- [ ] Write `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `vercel.json` (`{"framework":"nextjs"}`), `app/layout.tsx`, `app/globals.css`.
- [ ] `npm run build` succeeds.

### Task 2: Content

**Produces:** `getPosts(): Post[]`, `getProjects(): Project[]` (newest first, then by slug), `getPost(slug)`, `getProject(slug)` (`undefined` if there is no exact match), `renderMarkdown(md): Promise<string>`, `roles: Role[]` (newest first).

- [ ] Tests (`tests/content.test.ts`): post slugs are `openFGA, servicesLinux, pointerGo`; there are 8 projects; featured slugs are `bitedecide, collabify, 0yamldb, 2pixit`; `getPost("openfga")` is `undefined`; no body contains a remote image; code is highlighted; roles run Aftershoot, Auraverse, Nikosta; no `GanAI`.
- [ ] Run and see them fail; implement; run and see them pass.
- [ ] Remove `layout` and `filename` from front matter; delete the empty `yamaDB.md`; copy the 6 post images to `public/images/blog/`.

### Task 3: Scene

**Produces:** `nameCells(k): [x,y][]`, `sceneLayout(input): SceneLayout` (pure), `createScene(canvas, opts): Scene | null` with `destroy()`; `<VisorScene mode="hero"|"band"|"off">`.

- [ ] Tests (`tests/scene.test.ts`): the name is 25 by 7 units; cells scale with `k`; layout snaps to the cell grid; the name never exceeds the canvas.
- [ ] Port the visor shader from the mockup, without the summit. Add beam strength and visor power.
- [ ] Load the scene after the page is idle. Draw one frame and stop for reduced motion. Stop drawing off screen. On context loss, show the still image again.
- [ ] Touch: a tap aims the light for 4 seconds, then it drifts. No scroll blocking.
- [ ] Render lit and unlit portrait stills from the real scene.

### Task 4: Pages and search

- [ ] Home, `/blog`, `/blog/[slug]`, `/projects`, `/projects/[slug]`, `/experience`, 404. `dynamicParams = false`.
- [ ] RSS test (`tests/rss.test.ts`): `&` and `<` in titles are escaped; links use the site URL.
- [ ] Canonical address and 1200x630 preview image for each page; `sitemap.xml`, `robots.txt`, `rss.xml`; permanent redirect from `/projects/yamaDB` to `/projects/0yamldb`.

### Task 5: Verify the production build

- [ ] Every current address returns 200 or redirects; `/blog/openfga` returns 404; every internal link and image resolves; no `zaggonaut` in the output.
- [ ] No sideways scroll at 320, 375, 768 and 1440 wide on every page type.
- [ ] Checked by eye: desktop, phone, reduced motion, WebGL off, JavaScript off, context lost.
- [ ] Lighthouse mobile 90+ for performance and accessibility on home and a post.
- [ ] A fresh reviewer reads the whole branch; real problems are fixed.
