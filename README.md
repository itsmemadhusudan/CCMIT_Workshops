# CCMIT Workshops

Static web workshop materials for CCMIT students. This repository contains beginner-to-intermediate portfolio examples built with **HTML** and **CSS** (and light JavaScript in Project 1 only).

---

## Prepared by

**Madhusudan** and **Saroj Dhungana**  
Developers of **SmartSarks**

---

## Folder structure

```
CCMIT_Workshops/
├── README.md
├── project 1/                 # Earlier portfolio examples
│   ├── index.html             # Full portfolio (Aashraya Shrestha demo)
│   ├── styles.css             # Styles for index.html
│   ├── script.js              # Small UI helpers (nav, form, year)
│   ├── oasis.html             # Simple beginner portfolio (Oasis Mehta)
│   ├── oasis.css              # Styles for oasis.html
│   └── assets/
│       ├── logo.jpg
│       └── logo.svg
└── project 2/                 # Multi-page Demo Name portfolio
    ├── index.html             # Home / About / Work / Education
    ├── skills.html            # Skills page
    ├── contact.html           # Contact page
    └── styles.css             # Shared styles for all Project 2 pages
```

---

## How to open

These are **static sites** — no install or build step.

1. Open the HTML file you want in a browser (double-click or drag into Chrome/Edge/Firefox).
2. Or use Live Server / “Open with Live Server” in VS Code / Cursor if you prefer.

**Project 1**
- Full example: `project 1/index.html`
- Beginner example: `project 1/oasis.html`

**Project 2**
- Start here: `project 2/index.html`
- Then use the navbar to open Skills and Contact

---

## Project 1 — what it covers

### `index.html` + `styles.css` + `script.js`
A single-page portfolio with:

- Sticky navigation
- Hero, about, education, projects, skills, contact
- Dark theme styling
- Light JavaScript for mobile nav toggle, contact form validation, and footer year

### `oasis.html` + `oasis.css`
A simpler first-year style portfolio:

- Intro, education, skills, contact
- Light theme
- HTML + CSS only (no JavaScript)

---

## Project 2 — what it covers

A **multi-page** professional demo portfolio for **Demo Name** (CS student · CCMIT).

| Page | File | Purpose |
|------|------|---------|
| Home | `index.html` | Hero, about, selected work, education |
| Skills | `skills.html` | Skill groups and learning focus |
| Contact | `contact.html` | Contact details and message form |

All three pages share one stylesheet: `styles.css`.

### Features
- Linked navbar on every page (Home, About, Work, Skills, Contact)
- Unique **meta title** and **meta description** on each page
- Responsive layout for desktop, tablet, and mobile
- Static only — **HTML + CSS**, no JavaScript

---

## HTML used (basic building blocks)

| Concept | Where you see it | Why it matters |
|---------|------------------|----------------|
| Document setup | `<!DOCTYPE html>`, `<html>`, `<head>`, `<body>` | Correct page structure |
| Meta tags | `charset`, `viewport`, `title`, `description` | Mobile scaling + SEO / tab title |
| Semantic sections | `<header>`, `<main>`, `<section>`, `<nav>`, `<footer>` | Clear page meaning and accessibility |
| Links | `<a href="...">` | Move between pages and sections |
| Lists | `<ul>` / `<li>` | Projects, skills, contact details |
| Forms | `<form>`, `<label>`, `<input>`, `<textarea>`, `<button>` | Contact page message fields |
| Images (Project 1) | `<img>` | Logo / brand mark |

### Example — page head (Project 2)

```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Demo Name | Computer Science Student Portfolio — CCMIT</title>
<meta name="description" content="Official portfolio of Demo Name...">
<link rel="stylesheet" href="styles.css">
```

- **`title`** → text shown in the browser tab  
- **`description`** → short summary used by search engines and previews  
- **`viewport`** → makes the page scale correctly on phones  

---

## CSS used (basic building blocks)

| Concept | Purpose |
|---------|---------|
| Selectors | Style tags, classes (`.hero`), and IDs |
| CSS variables (`:root`) | Shared colors, fonts, and max width |
| Flexbox | Navbar, buttons, footer alignment |
| CSS Grid | Skills cards, contact layout, work rows |
| Typography | Google Fonts + font sizes with `clamp()` |
| Spacing | Padding/margin for clear section rhythm |
| Colors & borders | Dark ink background, teal accent, soft lines |
| Hover / focus | Interactive feedback on links and buttons |
| Media queries | Responsive rules for tablet and mobile |
| Simple animation | Hero / page fade-in with `@keyframes` |

### Example — responsive idea

```css
@media (max-width: 720px) {
  .site-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .skills-grid {
    grid-template-columns: 1fr;
  }
}
```

This stacks the header and skills list so the site stays readable on small screens.

---

## Learning goals

By studying these folders, students can practice:

1. Writing clean, semantic HTML  
2. Styling with modern basic CSS (flex, grid, variables)  
3. Building a single-page portfolio (Project 1)  
4. Splitting a site into multiple linked pages (Project 2)  
5. Adding meta title/description and responsive layouts  
6. Keeping Project 2 fully static with HTML + CSS only  

---

## Notes

- Project 2 demo name/email (`Demo Name`, `hello@demoname.dev`) are placeholders for teaching.
- Project 1 contact/form behavior uses a small `script.js` file; Project 2 does not.
- Replace demo text with your own name, bio, projects, and contact details when you customize.

---

## Credits

Prepared by **Madhusudan** and **Saroj Dhungana**  
Developers of **SmartSarks**

Workshop materials for **CCMIT** (Caspian College for Management & Information Technology).
