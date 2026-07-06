# Personal Portfolio — React + Vite + Tailwind

A modern, dark-themed personal portfolio with glassmorphism cards, scroll-reveal
animations, an animated hero, and a dark/light mode toggle.

## Getting started

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

## Folder structure

```
src/
├── components/
│   ├── layout/         # Navbar, Footer — shown on every page
│   ├── sections/        # Hero, About, Skills, Projects, Experience, Contact
│   └── ui/              # Small reusable pieces: SectionHeading, SkillCard,
│                         # ProjectCard, Loader
├── context/
│   └── ThemeContext.jsx  # dark/light mode state, shared via React Context
├── hooks/
│   └── useScrollReveal.js  # IntersectionObserver hook for scroll animations
├── data/
│   └── siteData.js      # ALL your content lives here — name, bio, skills,
│                         # projects, experience. Edit this file first.
├── App.jsx              # Assembles all sections into the page
├── main.jsx             # React entry point
└── index.css            # Tailwind layers + global styles + custom utilities
```

## Making it yours

1. **Content** — open `src/data/siteData.js` and replace the placeholder
   name, bio, skills, projects, and experience with your own.
2. **Colors** — open `tailwind.config.js`. The `accent` (indigo-violet)
   and `amber` colors are the two signature accents; tweak the hex values
   under `theme.extend.colors` to restyle the whole site.
3. **Fonts** — fonts are loaded via Google Fonts in `src/index.css`
   (the `@import url(...)` line at the top). Swap the font names there and
   in `tailwind.config.js` under `fontFamily` if you want different type.
4. **Contact form** — `src/components/sections/Contact.jsx` currently only
   logs the submission to the console. Wire it up to a service like
   Formspree, EmailJS, or your own backend to actually receive messages.
5. **Project images** — replace the Unsplash URLs in `siteData.js` with
   your own screenshots (drop them in `src/assets/` and import them).

## Notable features

- **Dark / light mode** — toggled via the sun/moon icon in the navbar,
  persisted in `localStorage` (`ThemeContext.jsx`).
- **Scroll-reveal animations** — any element with the `reveal` class and
  a ref from `useScrollReveal()` fades/slides in once scrolled into view.
- **Glassmorphism** — the `.glass` utility class (in `index.css`) applies
  a frosted, semi-transparent background used by the navbar, cards, and
  the hero's status card.
- **Reduced motion respected** — users with "reduce motion" enabled at
  the OS level skip the reveal transitions (see the media query at the
  bottom of `index.css`).
