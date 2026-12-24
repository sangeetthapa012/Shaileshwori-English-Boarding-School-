# Shaileshwori English Boarding School Website

A static **HTML5, CSS3, and Vanilla JavaScript (ES6+ modules)** website for **Shaileshwori English Boarding School**, Dhangadhi-5, Kailali, Sudurpashchim Province, Nepal.

This project was fully migrated from React, TypeScript, TSX, Vite, and Framer Motion to pure browser-native technologies with **zero npm dependencies and zero build step**. It can be deployed directly to **GitHub Pages** from the `main` branch root.

## Project Structure

```text
.
├── index.html          # Main HTML5 entry point (loads css/ and js/app.js)
├── 404.html            # GitHub Pages fallback redirect preserving hash routes
├── sw.js               # Service Worker for local image caching (relative scope)
├── .nojekyll           # Disables Jekyll processing on GitHub Pages
├── css/
│   ├── styles.css      # Compiled static CSS3 utility and theme stylesheet
│   └── animations.css  # Keyframes, scroll reveals, accordions, deck, transitions
├── js/
│   ├── app.js          # App bootstrap, hash routing, theme/lang subscriptions
│   ├── state.js        # Reactive pub/sub store + localStorage persistence
│   ├── icons.js        # Inline Lucide SVG icon helpers
│   ├── motion.js       # Scroll-reveal observer, counters, parallax, progress rail
│   ├── preloader.js    # Background image warmup and load cache
│   ├── dom.js          # HTML escaping and reduced-motion utilities
│   ├── components/     # 19 modular UI components (Header, Footer, Accordions, etc.)
│   └── pages/          # 8 pages (Home, About, Academics, Teachers, Facilities, Events, Gallery, Contact)
├── data/
│   ├── schoolData.js   # English school information, campus images, staff, events, gallery
│   ├── nepaliData.js   # Nepali (नेपाली) localized school content
│   └── translations.js # Bilingual UI strings (English & Nepali)
└── assets/
    ├── aistudio/       # School crest and campus photographs
    └── images/         # Local gallery and section photographs
```

## Features

- **8 Full Pages via Hash Routing** (`#home`, `#about`, `#academics`, `#teachers`, `#facilities`, `#events`, `#gallery`, `#contact`) — works cleanly on page refresh and GitHub Pages project URLs.
- **English / Nepali Language Switcher** (`localStorage` key: `sebs-language`).
- **Dark / Light Mode Toggle** (`localStorage` key: `sebs-theme`).
- **Premium Scroll & Interactive Animations** — Ken Burns hero background with subtle scroll parallax, staggered word reveals, animated counters, horizontal swipe/drag showcases, expanding horizontal accordions (Facilities and Dedicated Educators & Mentors), layered learning-stage card deck, FAQ accordion, smooth header dropdowns, mobile drawer, and scroll progress rail.
- **Reduced Motion Support** (`prefers-reduced-motion: reduce`).
- **Interactive Lightbox** for gallery and photograph inspection.
- **Embedded Google Map** for Dhangadhi-5, Kailali campus location.
- **Inquiry Form** with client-side validation (supports ASCII and Nepali digits) submitting via `mailto:sebs524215@gmail.com`.
- **Offline Image Caching** via root-level `sw.js`.

## Local Preview

Because ES6 modules (`type="module"`) require HTTP rather than `file://`, serve the root folder with any simple static server:

```bash
# Python 3
python3 -m http.server 8000

# or Node.js
npx serve .
```

Then open `http://localhost:8000`.

## GitHub Pages Deployment

1. Push all files to the `main` branch of your GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. GitHub Pages will serve `index.html` directly using relative paths (`./css/...`, `./js/...`, `./assets/...`, `./sw.js`).

## Notes & Scope

- No React, React DOM, Vite, TypeScript, JSX, or npm installation is required.
- External hosted photographs (such as `https://i.ibb.co/...`) and Google Fonts require an internet connection to load.
- **Features not present in the original React codebase**: There was no Firebase Authentication/Firestore integration, admin dashboard, Digital Library, or image upload backend in the source React application. Only static data modules, `localStorage` preferences (language and theme), Google Maps embed, and the `mailto:` inquiry form existed, and all of those are preserved.
