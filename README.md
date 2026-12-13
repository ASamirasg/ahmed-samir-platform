# AHMED SAMIR — Engineering & Professional Development

A static educational platform: courses, articles, Islamic studies and language resources under one brand.

Built with [Astro](https://astro.build) (static output, no server, no database) and deployed to GitHub Pages with GitHub Actions.

- **English interface**, with Arabic content and right-to-left layout for Arabic articles.
- **Content lives in files**, not in page code: articles are Markdown, courses and sections are JSON. Adding a course or an article means adding a file.
- **No prices, no payments, no accounts, no fake forms.** Courses are "available on request"; enquiries open WhatsApp or the visitor's email client.
- **Nothing is invented.** Social accounts that do not exist yet are not rendered anywhere.

---

## 1. What is on the site

| Section | URL | Source of content |
| --- | --- | --- |
| Home | `/` | `src/pages/index.astro` + the data files below |
| Courses (5 tracks) | `/courses/` | `src/data/courses/*.json` |
| Access 360° course page | `/courses/access-360/` | `src/data/courses/access-360.json` |
| Core 360°, Data Analysis, Project Management, Design & Engineering Tools | `/courses/<id>/` | one JSON file each |
| Articles (Knowledge Hub) | `/articles/` | `src/content/articles/**/*.md` |
| Article category | `/articles/category/<category>/` | article frontmatter |
| Islamic Studies | `/islamic-studies/` | `src/data/islamic-studies.json` |
| Languages | `/languages/` | `src/data/languages.json` |
| About | `/about/` | `src/pages/about.astro` + `src/data/site.json` |
| Contact | `/contact/` | `src/data/site.json` + `src/data/social-links.json` |
| Search | `/search/` | generated at build from everything above |
| 404 | `/404.html` | `src/pages/404.astro` |

---

## 2. Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # builds the static site into dist/
npm run preview    # serves the built site
```

---

## 3. Adding an article

Create a Markdown file in `src/content/articles/en/` (English) or `src/content/articles/ar/` (Arabic). The file name becomes the URL.

`src/content/articles/en/my-new-article.md` → `/articles/my-new-article/`

```markdown
---
title: "Reading an OTDR trace without guessing"
description: "One or two sentences that appear on the card and in search results."
category: "telecommunications"
tags: ["OTDR", "testing", "FTTH"]
pubDate: 2026-12-09
lang: "en"
featured: false
---

Your article starts here. Normal Markdown works: headings, lists, tables, quotes, code blocks, images.
```

Frontmatter fields:

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Shown on the card, the page and the browser tab |
| `description` | yes | Card text, meta description, search snippet |
| `category` | yes | One of: `access-360`, `core-360`, `data-analysis`, `design-tools`, `project-management`, `telecommunications`, `engineering-technology` |
| `tags` | no | Used for related articles and search |
| `pubDate` | yes | `YYYY-MM-DD` |
| `updatedDate` | no | Shows as the last update if you set it |
| `lang` | no | `en` (default) or `ar`. `ar` switches the article to RTL and the Arabic font |
| `draft` | no | `true` hides it from the site without deleting it |
| `featured` | no | Reserved for a featured slot on the home page |

**Arabic articles:** write the file in `src/content/articles/ar/` and set `lang: "ar"`. The layout flips to right-to-left automatically; tables, quotes and lists follow.

---

## 4. Adding a course

Create `src/data/courses/<id>.json`. The `id` is the URL: `src/data/courses/plc-basics.json` → `/courses/plc-basics/`. It appears in the menu, on the courses page and on the home page automatically, ordered by `order`.

```json
{
  "id": "plc-basics",
  "title": "PLC Basics",
  "tagline": "Professional Learning Track",
  "subtitle": "One line under the title",
  "summary": "Two sentences. Used on cards and in search.",
  "status": "published",
  "order": 6,
  "icon": "spark",
  "curriculumStatus": "modules",
  "curriculumNote": "Optional note above the curriculum.",
  "overview": ["First paragraph.", "Second paragraph."],
  "audience": ["Who it is for", "Second audience"],
  "outcomes": ["What they can do after it"],
  "prerequisites": ["What they need first"],
  "careers": ["Job title", "Second job title"],
  "certifications": [{ "name": "Certificate name", "note": "Optional note" }],
  "modules": [{ "title": "Module one", "summary": "One line about it" }],
  "curriculum": null,
  "resources": [],
  "relatedArticles": []
}
```

`curriculumStatus` controls what the curriculum block shows:

- `"published"` — the full chapter tree from `curriculum` is displayed (this is what Access 360° uses).
- `"modules"` — a card grid of `modules`, with no chapter tree.
- `"in-preparation"` — a short note saying the outline is sent on request.

Icons available: `access`, `core`, `data`, `pm`, `design`, `book`, `globe`, `spark`.

---

## 5. Adding or editing chapters and topics (Access 360°)

The Access 360° curriculum is in `src/data/courses/access-360.json`, under `curriculum`. It is a tree; every node can have children, and the site renders the depth automatically.

```json
{
  "curriculum": {
    "title": "Access 360",
    "children": [
      {
        "code": "22",
        "title": "Chapter title",
        "children": [
          {
            "code": "22.1",
            "title": "Topic title",
            "description": "Optional sentence shown under the topic.",
            "children": [
              { "code": "22.1.1", "title": "Sub-topic" }
            ]
          }
        ]
      }
    ]
  }
}
```

Rules that keep it consistent:

- `code` is optional, but when it is there it is the number shown in the left column.
- Nest by putting a node inside its parent's `children`. Depth is unlimited.
- Chapter nodes are the direct children of `curriculum.children`. They become the accordions on the course page.
- The counters ("22 chapters", "424 topics", "58 items") are computed from the tree. You never update them by hand.

The current tree is Ahmed's own outline, imported exactly as written, with no added or reworded topics.

---

## 6. Adding Google Drive, PDF, video or external links

Two places, depending on what the link is for.

**a) Course-level resources** — `resources` in the course JSON:

```json
"resources": [
  {
    "label": "Chapter 03 folder",
    "type": "drive-folder",
    "url": "https://drive.google.com/drive/folders/XXXXXXXX",
    "public": true,
    "note": "Slides and scripts"
  }
]
```

`type` is one of `drive-folder`, `pdf`, `video`, `link`, `download`. **A resource only appears on the site when `public` is `true` and `url` is not empty.** Anything marked `public: false` stays in the file but is never rendered — that is how private cohort material is kept out of the public site.

**b) Article-level links** — just write normal Markdown links in the article body.

Never put a private Drive folder, a student folder or a paid-material link in `public: true`.

---

## 7. Contact details and social links

All in `src/data/social-links.json`:

```json
{ "id": "linkedin", "label": "LinkedIn", "url": "", "kind": "professional", "configured": false }
```

- Set `url` to the real profile and `configured` to `true`. It then appears in the footer and on the contact page.
- Leave `url` empty and `configured` false and the link is not rendered anywhere. The site never shows a guessed profile.
- The contact page also lists the channels still waiting, so it is obvious what is missing.

Phone and location are in `src/data/site.json` (`whatsapp`, `location`). The WhatsApp number is used to build the "enquire about this course" message on every course page and on the contact page.

Ahmed's email address is deliberately not on this site: a public address is an account takeover target. There is no `email` field in `site.json` and no email entry in `social-links.json`. Do not add one back, and do not encode or obfuscate an address as a workaround, because an encoded address is still the address. Enquiries go through WhatsApp (direct or the group), Telegram, or the social profiles listed in `social-links.json`.

---

## 8. Changing text, colours and fonts

| What | Where |
| --- | --- |
| Brand name, tagline, intro, bio, focus areas | `src/data/site.json` |
| Colours, spacing, typography | `src/styles/global.css`, the `:root` block at the top |
| Home page sections | `src/pages/index.astro` |
| About page | `src/pages/about.astro` |
| Islamic studies categories and resources | `src/data/islamic-studies.json` |
| Language roadmaps and resources | `src/data/languages.json` |
| "Start here" resource cards on the home page | `src/data/resources.json` |

Palette: navy `#0a1330` / `#04091c`, purple `#7c3aed`, light grey `#f6f7fb`, white content.

---

## 9. Search

`src/pages/search-index.json.ts` builds the search index at build time from courses, chapters, topics, modules, articles, Islamic studies sections, language roadmaps and the main pages. Search runs in the visitor's browser: nothing is sent to a server, and there is nothing to configure.

A new article, course or section appears in search automatically on the next build.

---

## 10. Deploying to GitHub Pages

The repository ships with `.github/workflows/deploy.yml`, which builds the site and publishes it on every push to `main`.

First-time setup (once per repository):

1. Create the repository on GitHub. It must be **public** — GitHub Pages on a free account only publishes from public repositories.
2. Push this project to the `main` branch.
3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**. This one step cannot be done by the workflow itself: GitHub only lets the repository owner create the Pages site.
4. Push again (or run the workflow from the **Actions** tab). The site goes live at:
   - `https://<username>.github.io/<repository>/` for a project repository, or
   - `https://<username>.github.io/` if the repository is named `<username>.github.io`.

The workflow passes the correct base path and site URL to the build, so the same code works for a project page or a user page without edits. Astro writes the custom 404 page to `dist/404.html`, which is the file GitHub Pages serves for unknown paths.

Every later update is just: commit, push, wait about a minute.

---

## 11. What is real and what is a placeholder

**Real and in use:** brand, bio, focus areas, WhatsApp number, email, the Access 360° curriculum (all 22 chapters and every topic, exactly as written), the article library, the Islamic studies and language section structures.

**Waiting for input:**

- Social profiles (LinkedIn, YouTube, Facebook, Instagram, TikTok, Telegram) — add them in `src/data/social-links.json` and they appear.
- Google Drive folders and course files — add them to a course's `resources` with `public: true`.
- Islamic studies and language resources — the sections exist and are empty on purpose; they are filled as material is reviewed.
- Core 360° chapter structure — the page exists with the module framework; the chapters go into its `curriculum` when the outline is ready.

Nothing on the site claims a course has content it does not have, and no price, testimonial, student number or social account has been invented.

---

## 12. Project structure

```
src/
  components/     Header, Footer, cards, curriculum tree, icons, CTA, SEO
  layouts/        BaseLayout (head, nav, footer, reveal animations)
  pages/          one file per route, plus search index and robots.txt
  content/
    articles/
      en/         English Markdown articles
      ar/         Arabic Markdown articles (RTL)
  data/
    site.json             brand, bio, contact details
    social-links.json     every social profile, with a configured flag
    resources.json        "Start here" cards on the home page
    islamic-studies.json  the seven sections
    languages.json        English, Spanish, German roadmaps
    courses/*.json        one file per learning track
  styles/global.css       the whole design system
  lib/                    content helpers, base-path URL helper
public/                   favicon, social share image
.github/workflows/        GitHub Pages deployment
```

---

## 13. Security review (13 December 2026)

What this site is: a static build. There is no server, no database, no login, no payment and no form that submits anywhere. Nothing on it can be "logged into", and nothing it shows is protected content.

Checked at this review:

- **No secrets in the repository.** A scan for tokens, API keys, private keys and `.env` files returns nothing. There is no runtime secret: the site is built from files and deployed by GitHub Actions with its own short-lived token.
- **Repository visibility.** `ASamirasg/ahmed-samir-platform` is public, which GitHub Pages requires on a free account. Only site source is in it: no course files, no student data, no Drive links that are private.
- **Actions permissions.** `.github/workflows/deploy.yml` requests `contents: read`, `pages: write`, `id-token: write` and nothing else, so the workflow can deploy the site and cannot write to the repository.
- **Dependencies.** Everything is build-time. `npm audit` reports advisories in transitive build dependencies (`sharp`, `zod` through Astro); none of them ship to the browser. Fixing them needs a major Astro upgrade, so it is deliberately not done inside a content-and-UX change.
- **External links.** Every link that leaves the site opens with `rel="noopener noreferrer"`, and `Referrer-Policy: strict-origin-when-cross-origin` is set in the document head.
- **Course material.** Chapter files, decks and videos stay in Google Drive and are shared per cohort. The site never links a Drive folder, and the `resources` array in each course file only renders entries marked `"public": true` that also carry a `url`.
- **No false claims.** The site says "available on request", never a price. Certification wording states that completing a course does not grant a vendor certificate.

GitHub Pages cannot set HTTP security headers (CSP, HSTS, X-Frame-Options). That is a platform limit, not an oversight: if those headers are needed, the site has to move behind Cloudflare (free tier) with the same build.

## 14. Backup and recovery

**The backup is the Git history.** Every change is a commit on `main`; the previous version of any file is one command away.

Restore one file to the last commit:

```bash
git checkout origin/main -- src/pages/index.astro
```

Roll the whole site back to a previous deploy:

```bash
git revert <commit-sha>          # makes a new commit that undoes that change
git push origin main             # Actions rebuilds and redeploys
```

Look at what changed before deciding:

```bash
git log --oneline -20
git show <commit-sha> --stat
```

A full local copy, which is also how the site is edited and tested:

```bash
git clone https://github.com/ASamirasg/ahmed-samir-platform.git
cd ahmed-samir-platform
npm ci
npm run dev                      # local preview on http://localhost:4321
npm run build                    # the same build Actions runs
```

If the deploy itself breaks, the previous successful build is still in the Actions run history and can be re-run from the Actions tab: **Deploy to GitHub Pages → the last green run → Re-run all jobs**. GitHub keeps the deployed artefact, so the live site returns without touching the code.

What is **not** in the repository and needs its own backup: the Google Drive course folders (chapter scripts, decks, videos). Those are backed up separately in Drive; the repository only holds the curriculum structure.

## 15. Course page sections and where their content lives

Each course page is driven by one JSON file in `src/data/courses/`. The sections added in the December review read these optional fields, and every one of them degrades to an honest "available on request" state when empty:

| Section | Field in the course JSON | Notes |
| --- | --- | --- |
| Course information | `delivery` | `duration`, `language`, `method`, `practical`, `support`, `prerequisitesNote`, `audienceNote`. An empty string renders "Available on request". Prerequisites: the page shows only `prerequisitesNote` ("No previous experience is required. The course starts from the beginning and assumes no prior knowledge."). The per-track `prerequisites` arrays are kept in the data but deliberately not rendered, because Ahmed confirmed nothing is required of the student. |
| Learning outcomes | `outcomeMap` | One entry per outcome: `{ outcome, chapters: ["19"], detail }`. The chapter chips link to the curriculum anchors. |
| Certification path | `certifications` + `certificationNote` | Panel A lists the vendor exam; panel B explains the professional skills. |
| Sample lesson | `sampleLessons` | `{ code, title, kind: "video" \| "pdf" \| "demo" \| "external", url, description }`. With no `url` the card offers a request instead of a dead link. |
| Practical labs | `labs` | `{ title, description, chapters, tools, objectives, videoUrl }`. |
| Engineering projects | `projects` | `{ title, overview, chapters, scope, tools, deliverables, media }`. |
| Assessments | `assessments` | `{ kind, title, description }`. The chapter-quiz count is computed from the curriculum, not typed in. |
| Per-topic resources | `resources` on any curriculum node | `{ label, type, url }` renders a Drive / PDF / video button beside the topic. |
| Chapter introductions | `intro` on any chapter (or on any module) | `{ "en": ..., "ar": ... }`. Each side is either a plain paragraph string or `{ covers, why, can[], buildsOn, leadsTo }` for the labelled template. Renders inside the chapter in the curriculum, English first and Arabic right to left under it. Either side may be empty; the toolbar reports how many are written. |
