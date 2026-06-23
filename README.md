# Lon Smith Roofing & Construction — premium demo rebuild

A premium, AI-media-rich **demo rebuild** of Lon Smith Roofing & Construction's website. It is a
concept redesign for demonstration, not the company's live site.

**Live demo:** https://lon-smith-roofing.vercel.app

## What this is
A multi-page, conversion-focused static site that reimagines a 50-year North Texas roofing brand
(founded 1974) as a modern, fast, mobile-first experience — with their real services, real
service areas, real Google reviews (linked back to Google), real certifications, and their real
YouTube videos, combined with AI-generated media for hero and supporting imagery.

## Features
| Area | Detail |
|------|--------|
| Pages | Home, About, Services, Team, Projects, Videos, Reviews, Areas, Contact |
| Google Reviews | Live-look widget using real reviews (4.7 / 511), each linking to the live Google profile |
| Certifications | Animated marquee mirroring the badges the real site displays (no fabricated marks) |
| Video | 4 real YouTube embeds (click-to-load) + AI clips; "Roof for Vets" story |
| Lead tools | AI inspection assistant, instant estimate, 3D roof + damage map, before/after slider |
| Responsive | Mobile-first; verified for phone, tablet, desktop; iOS + Android safe-area aware |
| SEO / AEO | Per-page titles + meta, canonical, Open Graph + Twitter, RoofingContractor + FAQPage + BreadcrumbList JSON-LD, sitemap.xml, robots.txt, favicon |

## Tech
Static HTML, CSS, and vanilla JS. Google Fonts only. No build step, no framework. Shared
`assets/site.css` + `assets/site.js`. Deploys on Vercel as a zero-config static site.

## Structure
```
.
├── index.html            # Home
├── about.html            # 50-year story, Roof for Vets, legacy timeline
├── services.html         # services, products, 5-step process, A1 program
├── team.html             # leadership + crew
├── projects.html         # before/after, gallery, 3D roof map
├── videos.html           # real YouTube videos + AI clips
├── reviews.html          # Google reviews wall
├── areas.html            # North Texas service areas + map
├── contact.html          # contact + Roof for Vets nomination
├── assets/               # site.css, site.js
├── media/                # images + videos (real + AI)
├── sitemap.xml · robots.txt · favicon.png
└── README.md
```

## Run locally
Open `index.html` by double-click, or serve the folder: `npx serve .`

## Deploy
Vercel static deploy (zero config) — `vercel --prod` from this folder, or import the repo in the
Vercel dashboard.

## Brand
Royal blue + roofline red. Display **Zilla Slab**, body **Hind**. Radius scale 0 / 8 / 14 / 999.

## Integrity
Demo concept, not the company's live site. AI-generated people/imagery is labeled as such and
should be replaced with real staff photos before any live use. Reviews shown are real and link to
the company's live Google profile. Certifications mirror what the company publicly displays.
Financing and exact warranty term are marked *verify*.
