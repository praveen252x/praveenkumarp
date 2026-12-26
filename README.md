# Praveen Kumar P — Portfolio

A dark, glassmorphic developer portfolio built with **React + Vite + Tailwind CSS + Framer Motion + Lucide React**.

## Getting started

```bash
npm install
npm run dev       # starts a local dev server (usually http://localhost:5173)
```

## Build for production

```bash
npm run build      # outputs a normal multi-file build to dist/
npm run preview    # preview the production build locally
```

There's also an optional single-file build, useful for quickly sharing a
preview link (everything inlined into one HTML file):

```bash
npm run build -- --config vite.config.singlefile.js
# outputs dist-singlefile/index.html
```

## What to edit

| What | Where |
|---|---|
| Resume link, social links, email, project links | `src/config.js` — one file, everything else reads from here |
| Profile photo | `src/assets/profile.jpg` — replace the file (same name) or update the import in `src/components/Hero.jsx` |
| Project 01 "Codex" details (problem, solution, features, tech, contribution) | `src/components/Projects.jsx` — currently placeholder text, clearly marked |
| Education year / CGPA / percentage | `src/components/Education.jsx` |
| Hackathons, coding events, workshops, paper presentations | `src/components/Activities.jsx` — add objects to the `ACTIVITIES` array |
| Certifications | `src/components/Certifications.jsx` — add objects to the `CERTIFICATES` array |
| Colors, fonts, spacing tokens | `tailwind.config.js` (`ember` = orange accent, `violet` = secondary glow, `ink` = background shades) |

## Project structure

```
src/
  components/
    Navbar.jsx          Sticky nav, scroll-spy active indicator, mobile menu
    Hero.jsx             Split hero, typing animation, floating photo cards
    About.jsx
    Skills.jsx
    Education.jsx        Vertical timeline
    Projects.jsx          Codex + E-Waste Vision AI + Coming Soon cards
    Activities.jsx        Hackathons & activities (empty state until you add entries)
    Certifications.jsx    Certificates (empty state until you add entries)
    Services.jsx          "What I Can Do" — 5 capability cards
    Vision.jsx
    Resume.jsx             View/Download buttons -> config.resumeUrl
    Contact.jsx            Form (mailto fallback) + social cards
    Footer.jsx
    ui/
      Reveal.jsx           Shared scroll-reveal wrapper (Framer Motion)
      SectionHeading.jsx   Shared section title + kicker
      Button.jsx           Shared button (primary / ghost variants)
  config.js               All editable links in one place
  App.jsx                  Composes every section
  main.jsx                 React entry point
  index.css                Tailwind directives + global styles
```

## Notes

- No 3D, Three.js or WebGL — every animation is 2D (Framer Motion fade/slide/typing + CSS transitions).
- Respects `prefers-reduced-motion`.
- Fully responsive (mobile hamburger menu, fluid type scale, stacked grids on small screens).
- Hackathons/Activities and Certifications intentionally start empty with a "Coming soon" state — add your real entries to the arrays in those files rather than inventing placeholder achievements.
