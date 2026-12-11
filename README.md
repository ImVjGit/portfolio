# Vijay Girange — Portfolio Website

Live: **https://imvjgit.github.io/portfolio/**

Single-page freelance portfolio for Vijay Girange (Pune), built to convert non-technical Indian SMB owners into WhatsApp conversations.

## Stack

- Static site: `index.html` + `styles.css` + `script.js` (no build step)
- Plus Jakarta Sans (Google Fonts)
- Formspree form: `https://formspree.io/f/mlgvlrpn`
- Hosted on GitHub Pages (`ImVjGit/portfolio`, branch `main`)

## Files

| File | Purpose |
|------|---------|
| `index.html` | All page sections + technical-background modal |
| `styles.css` | Full light theme, carousel, modal, responsive |
| `script.js` | `CONFIG` (edit-me block), work/pricing/testimonials render, carousel, modal, form |
| `favicon.ico` / `favicon.svg` | Green “V” tab logo |
| `screenshots/*.jpg` | Live-site captures used in Work section |
| `photos/…jpeg` | About photo |
| `resumev2.pdf` | On disk only — **not linked** on the site |

## Edit-me block (`script.js` top → `CONFIG`)

```js
const CONFIG = {
  whatsapp: '919309921199',
  whatsappMessage: 'Hi Vijay! I would like to schedule a free call / demo for my website project.',
  payLink: '#',                 // Razorpay / payment link ('#' → falls back to WhatsApp)
  showPrices: false,            // false → cards show "Fixed quote"; true → shows packages[].p
  packages: [ Starter / Business / Premium ],  // features only while showPrices is false
  testimonials: [ 10 × { q, n: 'Client review', biz } ]
};
```

`WORK` array (below CONFIG) drives the Selected-work cards:

```js
// [title, category, url, screenshotFile, blurb, tag?]
// tag: 'Sample' → black SAMPLE badge
// tag: 'Delivering 31 Dec' → amber badge (matches /deliver|dec|progress|soon/i)
```

## Design (current)

- Light Apple-style theme: bg `#f5f5f7`, cards white, accent `#0b6b4f`, text `#1d1d1f`
- Sticky blurred nav: Work · Services · Pricing · About + “Get started” (WhatsApp)
- Hero: gradient “effortless.” headline, scroll-scaled showcase image
- Sections: Work → Services → Pricing → Process → Testimonials → About (+ modal) → FAQ → CTA form → footer
- Floating green **CHAT** WhatsApp bubble
- Scroll-reveal (`.rv` / `.in`), reduced-motion safe

## Content rules (as of last update)

- **No prices shown** — pricing cards read “Fixed quote”; features only; no timelines (“About 1 week” removed)
- Under pricing: **“Need something different? → Make your own custom website”** (WhatsApp)
- **No Call button / phone number** — contact is WhatsApp + email only
- WhatsApp CTA message schedules a **free call/demo**
- **No WordPress** messaging (hero sub + FAQ)
- Experience: 8+ years; roles in Technical-background modal **without company names**
- Testimonials: all named **“Client review”** + business type (no real names)
- Work badges:
  - Iron Theory Gym → amber **DELIVERING 31 DEC** + “delivering by 31 Dec 2026”
  - Pen & Page, Document Talk → black **SAMPLE**
- “…and many more projects…” line under work grid
- **Resume link removed** from modal (GitHub · LinkedIn only)

## Key interactions

- **Testimonials:** infinite horizontal focus carousel — active card centered (0px drift), sides dimmed/scaled; auto-play 4.2s; arrows, dots, swipe; clone snap-back loop
- **Technical background:** opens fullscreen modal with blurred backdrop, white sheet, Escape/backdrop close, body scroll lock
- **Mobile:** burger nav, stacked grids, bottom-sheet modal
- **Form:** AJAX to Formspree with success/error note

## Deploy

```bash
git add index.html styles.css script.js favicon.ico favicon.svg screenshots/ api/ .gitignore
git commit -m "…"
git push origin main   # PAT with repo scope (or classic token)
```

GitHub Pages serves `main` at https://imvjgit.github.io/portfolio/ (browser cache up to 10 min — hard-refresh after push).

## Recent commits

- `fe596f5` Remove resume link from technical background
- `46bc7b7` Redesign portfolio: light theme, focus testimonial carousel, premium modal, fixed favicon, sample badges, no prices
