# ATS Projects —  (Proper React)

React rebuild of **atsproject.in** with the **same design and same URLs/slugs**
as the live site (74 sitemap URLs — nothing changed, Search Console
submissions stay valid). 55 ATS Group projects across 12 cities, blogs,
enquiry forms and full SEO plumbing.

> **Disclaimer:** This is a channel-partner website. It is **not** the
> official ATS Group website.

## Run it locally (VS Code)

Open **this folder** in VS Code (the folder that has `package.json` in it),
open the terminal (Terminal → New Terminal) and run:

```bash
npm install      # first time only — downloads React/Vite
npm run dev      # starts the local website
```

Then open **http://localhost:5173** in your browser. Edit any file and the
page updates instantly. Press `Ctrl + C` in the terminal to stop.

> Note: VS Code "Go Live" (Live Server) does **not** work for React code —
> it only opens plain HTML files. Always use `npm run dev` for this project.

## Build for production

```bash
npm run build    # creates the dist/ folder (the deployable website)
npm run preview  # check the built website locally before deploying
```

## Project structure

```
index.html                  Page shell: title/meta, GTM, Google verification
vercel.json                 Redirects (182 legacy URLs), rewrites, security headers
public/
  sitemap.xml               74 URLs — same slugs as live site, do not rename
  robots.txt
  assets/                   Logo, favicons/app icons, OG image
  images/                   All photos (WebP), one folder per project
src/
  config.js                 ★ EDIT HERE: phone, WhatsApp, email, EmailJS keys
  App.jsx                   Routes — every URL of the site is defined here
  main.jsx                  App entry point
  components/               Header, Footer, LeadPopup, EnquiryForm,
                            ProjectCard, Seo, Toast, Icon, PageBits
  pages/                    Home, Projects, ProjectDetail, CityPage, About,
                            Contact, Blogs, BlogPost, Legal, NotFound
  pages/blog-posts/         One file per blog article
  data/projects/            ★ One file per project (55 files) + index.js
  data/blogs/               One file per blog + index.js
  lib/                      Lead sending (EmailJS + WhatsApp), tracking
  styles/                   style.css (base), home.css, pages.css
```

## Common edits

- **Phone / WhatsApp / EmailJS:** only `src/config.js`.
- **One project's price, RERA, details:** `src/data/projects/<project-slug>.js`
  — one file per project, nothing else to touch.
- **Replace a project's photos:** `public/images/projects/<project-slug>/`
  (keep the same file names, or update the paths in that project's data file).
- **Add a project:** copy any file in `src/data/projects/`, rename it to the
  new slug, edit the details, then import it in `src/data/projects/index.js`
  and add it to the `PROJECTS` list. Also add its URL to `public/sitemap.xml`.
- **Never rename an existing slug/URL** — they are submitted in Google
  Search Console.

## Repos (important)

- **Source code repo:** `vaibhav163/atsproject-react` — this is the React
  code you edit and run with `npm run dev`.
- **Live-build repo:** `vaibhav163/ATS` — only the built `dist/` files that
  Vercel serves as atsproject.in. `npm run dev` will NOT work in that repo
  (it has no `package.json`) — that is expected.

## Stack

Vite 5 + React 18 + react-router-dom 6, plain CSS (no Tailwind).
Forms: EmailJS (shared account) with WhatsApp fallback so no lead is lost.
