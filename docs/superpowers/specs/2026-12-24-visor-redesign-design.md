# yash.wtf redesign

Status: waiting for approval

Items marked **(my call)** are choices Yash hasn't confirmed. Everything else was asked for or picked in conversation.

## Why

The current site is old and is mostly the stock Zaggonaut theme. The new one should be a complete visual change, built in Next.js, inspired by eulerbutcooler.xyz without copying it.

**Success:** someone lands, remembers the visor, and reaches Yash's work in one scroll.

**Audience (my call):** recruiters and other engineers.

**It fails if** it looks like a recolour of the reference site, the scene makes the page slow or hard to read, or existing links break.

## Look

Reference: `2026-12-24-visor-redesign-mockup.html`, "Visor portrait" view.

| Colour | Hex | Used for |
|---|---|---|
| Night | `#090722` | page background |
| Pale sky | `#DCE8FF` | main text, name |
| Dusk blue | `#93A5D8` | secondary text |
| Indigo line | `#2A2A66` | dividers |
| Visor red | `#FF3F6E` | visor light, links on hover, project icons |

- Type: Familjen Grotesk for text. The name and short page titles are drawn in pixels. DM Mono for dates, tags and code. VT323 for the home page tagline only.
- Dark only; the light/dark toggle goes away **(my call)**. The visor needs the dark to work.
- The scene is the one loud thing. Everything below it stays quiet.
- Not used, because they are the reference site's signature: orange sunset, landscape scene, dotted dividers, `[BRACKET]` labels, Doto and IBM Plex fonts.

## Pages

```
/                    scene, work, projects, blog, footer
/blog                all posts
/blog/[slug]         post
/projects            all projects
/projects/[slug]     project write-up
/experience          full experience
404                  the visor, switched off
```

**Home**
- Scene: avatar in square pixels, name, tagline, one line on the current role. The visor light follows the cursor, and lights the name when it crosses it.
- Work: all three roles, newest first, linking to `/experience`.
- Projects: BiteDecide, Collabify, yamlDB and pixIT, each with a pixel icon, linking to its write-up. The rest are on `/projects` **(my call: today's home page shows seven)**.
- Blog: the three posts, newest first.
- Footer: GitHub, LinkedIn, X and dev.to. The template's random quotes go away **(my call)**.

**Second revision** (Yash's review of the quieter pages): a floating see-through header with a visor mark; all page content in one centred 60rem column, the home page included; the portrait's lower half breaks into pixels that fall into the next section as you scroll; projects as glass panels with one cut corner and no pixel icons; project names as normal text. Cyberpunk details stay few: corner marks that lock on to the panel under the cursor, names that decode when pointed at, a rare signal glitch and a faint scan line on the portrait. Yash tried neon, yellow and ice palettes and kept indigo, because it matches the avatar used on GitHub and X; the avatar's plum (`#540155`) now glows behind the lower half of the portrait and the red is slightly pinker. Where this differs from the text below, this wins.

**Inner pages** (revised after Yash reviewed the first version and asked for something subtler, closer in mood to the reference): no scene at the top. A narrow column, smaller and softer text, fainter lines, and dates and tags in DM Mono. Titles are in pixel letters and catch the visor's red light near the cursor. Posts and projects have a margin column with date, tags, links and contents. The visor peeks over the footer at the end of the page. Post titles stay in the normal font, because they are too long for pixels.

## Behaviour

- Touch: the light drifts by itself and moves to where you tap. Scrolling is never blocked.
- Reduced motion: a still scene, with no drift or intro.
- No WebGL2, or JavaScript off: a pre-made still image of the portrait. The name and all text are real HTML either way.
- The scene pauses when it is off screen or the tab is hidden.

## Content

- Blog and project text moves over unedited. Only the settings block at the top of each file changes.
- Experience text stays as it is, apart from fixing the "GanAI" typo to "GenAI".
- Images in posts currently load from dev.to and Hashnode. Copy them into the repo so posts don't depend on those sites **(my call)**.
- Every current address keeps working, including capitals (`/blog/openFGA`) and prefixes (`/projects/0yamldb`).
- `/projects/yamaDB` is a live but empty page. It redirects to `/projects/0yamldb`.

## Fixes that come with it

- Live pages tell search engines the original is on `zaggonaut.dev`. Point this at `https://www.yash.wtf`.
- The link preview image address is broken. Each page gets a working preview image in the new style.
- Add a sitemap and an RSS feed; neither exists today **(my call)**.

## Approaches

How to build it in Next.js:

1. **Static Next.js with Markdown files in the repo (recommended).** Same way of writing posts as now, nothing extra to run, fast. Publishing means a git push.
2. **Next.js with a hosted CMS.** Edit in a browser, but adds an account and another service for three posts.
3. **Next.js with MDX.** Allows interactive pieces inside posts. No current post needs it, and it can be added later.

How to draw the scene:

1. **One small WebGL shader, as in the mockup (recommended).** Smooth, and needs no library.
2. **Three.js.** Adds a large download to draw one flat image.
3. **Pre-rendered video.** Simple, but can't follow the cursor.

## Build notes

- Next.js App Router, TypeScript, Tailwind, all pages generated at build time, hosted on Vercel as now.
- Replaces the Astro code in this repo on `redesign/nextjs-visor`. `main` stays live and untouched until launch.
- Set the framework to Next.js in `vercel.json`, in case the Vercel project settings are fixed to Astro (not checked).
- The mockup is throwaway. Rebuild the scene as a proper component.

## Done when

- All current addresses load or redirect.
- Lighthouse mobile: 90+ for performance and accessibility on the home page and a post.
- The scene is smooth on a real phone, and correct with reduced motion and without WebGL.
- Yash has reviewed the Vercel preview. Going live is Yash's step.

## Not included

CMS, comments, analytics, contact form, light theme, the summit scene, rewriting posts.
