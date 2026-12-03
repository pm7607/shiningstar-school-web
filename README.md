<div align="center">

<img src="public/images/logo/logo.png" alt="Shining Star School logo" width="160" />

# Shining Star School — Official Website

**Every great journey begins with a dream.**

GSEB-affiliated school · English & Gujarati medium · Standard 1 to 10 · Since 2014
<br />
Sarvaniya, Tal. Kalavad (Shitla), Dist. Jamnagar, Gujarat – 361160

[Website](https://shiningstar.school) · [Call +91 98254 26444](tel:+919825426444) · [ssschool07@gmail.com](mailto:ssschool07@gmail.com)

<br />

<img src="src/app/opengraph-image.jpg" alt="Shining Star School building" width="100%" />

</div>

---

## About this project

This is the source code for the Shining Star School website: a fast, mobile-friendly site for parents and students, built with **Next.js**. Every page is pre-built as static HTML, and there is no database or backend.

The site has **no forms or input fields**. Parents contact the school directly by phone, email or Google Maps.

## Features

- **7 pages**: Home, About, Academics, Facilities, Activities & Events, Gallery and Contact
- **Real school photographs**: an auto-playing photo slideshow on the home page and a filterable gallery with a full-screen viewer
- **One-tap contact**: call buttons, an email link, copy buttons for the email address and school address, and a Google Map with directions
- **Works on every screen**: phone, tablet and desktop
- **Fast**: static pages, WebP images with blur placeholders, and optimised fonts
- **Accessible**: keyboard navigation, a skip link, screen-reader labels, good colour contrast, and support for the "reduce motion" setting
- **SEO-ready**: page titles and descriptions, Open Graph image, `sitemap.xml`, `robots.txt` and School structured data (JSON-LD)

## Tech stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide |
| Image processing | sharp (`npm run assets`) |

## Getting started

**Requirements:** [Node.js](https://nodejs.org) 20.9 or newer.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open <http://localhost:3000> in your browser.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with live reload |
| `npm run build` | Creates the production build |
| `npm start` | Serves the production build (run `npm run build` first) |
| `npm run lint` | Type-checks the project |
| `npm run assets` | Regenerates the web images from the original photos (see [Photos](#photos)) |

## Project structure

```
├── images,videos/            Original school photographs (never modified)
├── logo/                     Original school logo files
├── public/images/            Optimised WebP images used by the website (generated)
├── scripts/
│   └── optimize-assets.mjs   Converts the originals into web images
└── src/
    ├── app/                  Pages (one folder per page), layout, sitemap, robots, icons
    ├── components/
    │   ├── hero/             Home page photo slideshow
    │   ├── home/             Home page sections
    │   ├── gallery/          Gallery grid, filters and full-screen viewer
    │   ├── layout/           Navbar, footer, logo
    │   └── ui/               Shared building blocks (buttons, headings, photos…)
    └── data/
        ├── site.ts           School details: contact, address, registration, about text
        ├── content.ts        Academics, facilities, sports, achievements, events
        ├── assets.ts         Photo list, alt text and gallery categories
        └── images.generated.json   Image sizes and blur placeholders (generated)
```

## Editing content

All text lives in **`src/data/`**, so you don't need to touch the page code to update it:

- **Phone, email, address, timing, registration numbers** → `src/data/site.ts`
- **Academic sections, facilities, sports, achievements, events** → `src/data/content.ts`
- **Gallery photos and their categories** → `src/data/assets.ts`

Save the file and the site updates straight away in development.

## Photos

The original photos in `images,videos/` and `logo/` are never changed. Running

```bash
npm run assets
```

creates optimised copies in `public/images/` (WebP, at most 2000 px), the logo plus a white version for dark backgrounds, the browser icons, and the social-sharing image.

**To add a new photo:**

1. Put the original file in `images,videos/`.
2. Add a line to the `PHOTOS` list in `scripts/optimize-assets.mjs`, for example `["activities/sports-day", "IMG_1234.jpg"]`.
3. Run `npm run assets`.
4. Add a short description (alt text) for it in `src/data/assets.ts`, and add it to the gallery list there if it should appear in the gallery.

## Deployment

The easiest option is **[Vercel](https://vercel.com)** (made by the creators of Next.js):

1. Push this repository to GitHub.
2. On Vercel, choose **Add New → Project** and import the repository.
3. Keep the default settings and click **Deploy**.

Any host that runs Node.js also works: run `npm run build`, then `npm start`.

If the site will use a different domain, update `url` in `src/data/site.ts` so the sitemap and social-sharing links are correct.

## Credits

- Photographs and logo © Shining Star School. Please don't reuse them without the school's permission.
- Fonts: Plus Jakarta Sans, Bricolage Grotesque and Instrument Serif (Google Fonts, Open Font License).
- Icons: [Lucide](https://lucide.dev) (ISC License).

<details>
<summary><strong>Content notes for the school</strong> (please confirm before going live)</summary>

<br />

- **Statistics** such as "1100+ students / 60+ teachers" from the old site are not shown, because they could not be verified.
- **Higher Secondary (Commerce, Std. 11–12)** is listed on the Academics page. Please confirm it is offered.
- **Hostel** and the phone number **94082 98805** appear on some posters but are not used on the site.
- **Building photos** (`file_0000…png`) look digitally edited. Replace them with an original photo if one is available.
- **Map location** uses a Google Maps search for the school's name and address, not saved coordinates.
- **No photos yet** of the computer lab, library or CCTV, so those facilities are shown as illustrated cards.
- **No videos** were found in the folder.
- **Student names** appear on the achievement posters exactly as the school published them.

</details>

## Adding gallery photos (no code changes)

Put photos into a folder inside `public/photos/` and they appear on the Gallery page automatically:

| Folder | Gallery category |
| --- | --- |
| `public/photos/campus/` | Campus |
| `public/photos/classrooms/` | Classrooms |
| `public/photos/sports-activities/` | Sports & Activities |
| `public/photos/achievements/` | Achievements |
| `public/photos/<any-new-folder>/` | New category, e.g. `annual-day-2026` → "Annual Day 2026" |

- Formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`. Size, rotation and blur preview are detected automatically.
- New photos are shown first. A descriptive file name (`annual-day-dance.jpg`) becomes the caption.
- Locally (`npm run dev`) just refresh the page. On the live site, the photos appear after the next deploy (push to GitHub).
