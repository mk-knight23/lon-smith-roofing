# Lon Smith Roofing &amp; Construction &mdash; AI + 3D Demo Site

A premium, AI-media-rich demo rebuild of Lon Smith Roofing &amp; Construction, Texas' #1 residential roof replacement company, founded in 1974.

**Live demo:** https://lon-smith-roofing.vercel.app (goes live after deploy)

## What this is

A conceptual, high-polish rebuild of Lon Smith Roofing's web presence: multi-page, fully responsive, and rich with AI-generated and real brand media. It showcases the company's 50-year legacy, 100,000+ roofs replaced, A1 Certified Inspector program, 5-Step Re-Roof Process, and signature Roof for Vets program. This is a demo concept, not the company's live website.

## Features

| Feature | Detail |
|---|---|
| Multi-page site | Home, About, Services, Team, Projects, Videos, Reviews, Areas, Contact |
| Live-look Google Reviews | Real 4.7 / 511 rating and real reviews, linked to the company's live Google profile |
| Certifications marquee | GAF Master Elite, Owens Corning Preferred, CertainTeed SELECT ShingleMaster, A1 Certified, RCAT, NTRCA, NRCA, BBB A+, DaVinci, America's Top 25 |
| AI inspection assistant | Guided roof-triage chat that books a free inspection |
| Instant estimate | Size and material ballpark range calculator |
| 3D roof + damage map | Interactive hotspots and shingle-color preview |
| Before/after slider | Drag-to-compare storm restoration |
| YouTube videos | Four real Lon Smith videos via privacy-friendly click-to-load |
| Roof for Vets | Dedicated section for the company's signature charity |
| SEO + AEO | Per-page metadata, Open Graph, Twitter cards, JSON-LD (RoofingContractor, FAQPage, BreadcrumbList, VideoObject), sitemap, robots |
| Responsive | Mobile, tablet, desktop, with iOS and Android passes |

## Tech

Static HTML, CSS, and vanilla JS. Google Fonts only (Zilla Slab + Hind). No build step, no framework. Opens by double-click and deploys on Vercel as a zero-config static site.

## Project structure

```
.
├── index.html        Home
├── about.html        50-year legacy + founder story + Roof for Vets
├── services.html     Residential, commercial, hail, insurance, 5-step process
├── team.html         Leadership + A1 Certified Inspectors
├── projects.html     Before/after + project gallery
├── videos.html       Real YouTube videos + AI brand reels
├── reviews.html      Live-look Google Reviews widget
├── areas.html        Dallas-Fort Worth service areas + offices
├── contact.html      Contact info, form, FAQ
├── assets/
│   ├── site.css      Shared styles (royal blue + red roofline skin)
│   ├── site.js       Shared interactions
│   └── certs.js      Certifications marquee data
├── media/            Images and videos (real + AI)
├── robots.txt
├── sitemap.xml
├── favicon.png
└── apple-touch-icon.png
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Deploy

Zero-config static deploy on Vercel. The folder root contains `index.html`, so Vercel serves it directly with no build step.

## Brand

- Royal blue `#1D3F8A`, deep navy `#14305F`, roofline red `#D5212C`, deep red `#AE1822`, cool off-white surface `#F1F3F8`
- Display: Zilla Slab. Body: Hind.
- Direction: a 50-year heritage built on Commitment to Excellence.

## Integrity &amp; demo disclaimer

This is a demo concept, not Lon Smith Roofing's live site. Team and people imagery is AI-generated and labeled as such; replace with real staff photos for a live deployment. All reviews shown are real, drawn from the company's public review profiles and linked to Google. Certifications shown are the company's own published credentials.
