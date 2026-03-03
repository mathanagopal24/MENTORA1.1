# MENTORA — Online Learning Companion

A premium, highly-animated web platform for learners. Built with **HTML5**, **CSS3**, and **vanilla JavaScript**—no frameworks.

## Design

- **Style:** Premium SaaS, Apple-level minimalism, glassmorphism, neumorphism accents
- **Primary:** `#7A93E6` with soft gradients and elegant grays
- **Dark mode:** Deep navy/charcoal with glowing accents and smooth theme switch

## Project structure

```
/mentora
├── index.html          # Dashboard
├── profile.html
├── courses.html
├── leaderboard.html
├── practice.html
├── battleground.html
├── playground.html
├── settings.html
├── css/
│   ├── variables.css   # Colors, spacing, themes
│   ├── base.css        # Reset + typography
│   ├── layout.css      # Sidebar, navbar, grid
│   ├── components.css  # Cards, buttons, forms
│   ├── animations.css  # All animations
│   ├── darkmode.css
│   └── pages/          # Page-specific CSS
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── darkmode.js
│   ├── animations.js
│   ├── charts.js
│   └── pages/          # Page-specific JS
├── components/         # Reusable HTML fragments
├── assets/
│   ├── icons/
│   ├── images/
│   ├── avatars/
│   ├── illustrations/
└── README.md
```

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```bash
# Python
python3 -m http.server 8080

# Node (npx)
npx serve .

# Then visit http://localhost:8080/mentora/ or http://localhost:8080
```

## Features

- **Dashboard:** Schedule, study streak, performance graph, stats, progress, badges
- **Profile:** Student details, CGPA, skills tags, editable UI
- **Courses:** Course cards grid, video modal
- **Leaderboard:** Ranking with podium animation
- **Practice:** Problem list with filters and search
- **Battleground:** Two-user competition UI, split screen, timer
- **Playground:** Code editor, language selector, run, output console, AI suggestion panel
- **Settings:** Dark mode toggle, account settings

## Animations

- Page transitions (fade + slide)
- Animated gradient background
- Scroll reveal
- Sidebar expand on hover, active glow
- Card hover lift and optional tilt
- Button ripple and glow
- Chart line draw, count-up numbers
- Skeleton/shimmer loaders

## Browser support

Modern browsers with support for CSS custom properties, `backdrop-filter`, and ES5+.
