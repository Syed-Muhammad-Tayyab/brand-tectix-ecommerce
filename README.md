<!-- ═══════════════════════════════════════════════════════════════════════
     Brand Tectix — E-Commerce Growth Sector Page
     Developed by Syed Muhammad Tayyab
     ═══════════════════════════════════════════════════════════════════ -->

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0b0d17,50:4f46e5,100:f2b544&height=140&section=header&text=Developed%20by%20Syed%20Muhammad%20Tayyab&fontSize=26&fontColor=ffffff&fontAlignY=38&animation=fadeIn" width="100%" alt="Developed by Syed Muhammad Tayyab"/>

<img src="docs/assets/banner.svg" width="100%" alt="Brand Tectix — E-Commerce Growth sector page banner"/>

<a href="https://github.com/Syed-Muhammad-Tayyab/brand-tectix-ecommerce">
  <img src="https://readme-typing-svg.demolab.com?font=Space+Grotesk&weight=600&size=24&duration=2800&pause=900&color=F2B544&center=true&vCenter=true&width=760&lines=Make+Every+Moment+Count.+Get+Tectixed.;High-conversion+ecommerce+sector+page;Three.js+hero+%C2%B7+GSAP+motion+%C2%B7+CMS-ready;Built+for+the+search-everywhere+shopper" alt="Typing SVG"/>
</a>

<br/>

<img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5"/>
<img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"/>
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
<img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=black" alt="GSAP"/>
<img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js"/>

<img src="https://img.shields.io/badge/Responsive-Yes-4f46e5?style=flat-square" alt="Responsive"/>
<img src="https://img.shields.io/badge/Build%20Step-None-f2b544?style=flat-square" alt="No build step"/>
<img src="https://img.shields.io/badge/Accessibility-Reduced%20Motion-0b0d17?style=flat-square" alt="Reduced motion"/>
<img src="https://img.shields.io/badge/License-MIT-22c55e?style=flat-square" alt="MIT License"/>
<img src="https://img.shields.io/github/last-commit/Syed-Muhammad-Tayyab/brand-tectix-ecommerce?style=flat-square&color=6d64ff" alt="Last commit"/>

<br/><br/>

<a href="#-overview"><b>Overview</b></a> •
<a href="#-features"><b>Features</b></a> •
<a href="#-gallery"><b>Gallery</b></a> •
<a href="#-getting-started"><b>Getting Started</b></a> •
<a href="#-cms--api-contract"><b>CMS API</b></a> •
<a href="#-deployment"><b>Deploy</b></a> •
<a href="#-developer"><b>Developer</b></a>

</div>

---

<details>
<summary><b>📑 Table of Contents</b></summary>

- [✨ Overview](#-overview)
- [🚀 Features](#-features)
- [🖼️ Gallery](#-gallery)
- [🧰 Tech Stack](#-tech-stack)
- [🏗️ Architecture](#-architecture)
- [📂 Folder Structure](#-folder-structure)
- [🎨 Design System](#-design-system)
- [⚙️ How It Works](#-how-it-works)
- [🏁 Getting Started](#-getting-started)
- [🔌 CMS & API Contract](#-cms--api-contract)
- [☁️ Deployment](#-deployment)
- [🗺️ Roadmap](#-roadmap)
- [❓ FAQ](#-faq)
- [🤝 Contributing](#-contributing)
- [📜 License & Credits](#-license--credits)
- [👨‍💻 Developer](#-developer)

</details>

---

## ✨ Overview

**Brand Tectix — E-Commerce Growth** is the ecommerce sector page of the Brand Tectix digital marketing agency website. It is a dark, premium landing page that pitches storefront rebuilds, AI product recommendations and performance marketing, and turns visitors into leads through a validated contact form.

It is written in **plain HTML, CSS and JavaScript**, so there is no build step. The shared `assets/css/site.css` and `assets/js/site.js` power every sector page on the site, and every editable line of copy is tagged with `data-cms` so the upcoming **Node/Express CMS** can fill it in without touching the markup.

> [!TIP]
> Open `e-commerce.html` straight in a browser. Everything works without a server, and the contact form falls back to the visitor's email app when no API is running.

---

## 🚀 Features

<div align="center">

| | Feature | What it does |
|:-:|---|---|
| 🌌 | **Three.js particle hero** | 3D indigo and gold particle network that follows the mouse, with a lightweight 2D canvas fallback |
| ✍️ | **Word-split headline** | The H1 rises in word by word through a GSAP timeline |
| 📊 | **Impact Ledger** | Counters animate from zero while sparkline paths draw themselves in |
| 🧲 | **Magnetic buttons & custom cursor** | Buttons lean toward the pointer, and a blend-mode cursor grows over links |
| 🎞️ | **Scroll reveals & parallax** | IntersectionObserver reveals plus ScrollTrigger parallax on the hero |
| 🧭 | **Smart navbar** | Glass blur after scrolling, hides on scroll down, active-page highlighting, keyboard-friendly dropdown |
| 📱 | **Mobile drawer** | Slide-in menu with veil, Escape-to-close and a body scroll lock |
| ✉️ | **Validated contact form** | Inline errors, POST to `/api/contact`, and a `mailto:` fallback on static hosting |
| 🗂️ | **CMS-ready markup** | `data-cms` / `data-cms-src` hooks hydrate copy and images from the API |
| ♿ | **Accessible** | Linked labels, `aria-live` form status, `prefers-reduced-motion` support, visible focus rings |

</div>

---

## 🖼️ Gallery

<div align="center">

<img src="docs/assets/screenshot-hero.png" width="90%" alt="Hero section"/>
<p><sub><b>Hero</b> — Three.js particle network, word-split headline and magnetic CTAs</sub></p>

<img src="docs/assets/screenshot-ledger.png" width="90%" alt="Impact Ledger"/>
<p><sub><b>Impact Ledger</b> — animated counters with self-drawing sparklines</sub></p>

<table>
<tr>
<td width="68%"><img src="docs/assets/screenshot-contact.png" alt="Contact section"/><p align="center"><sub><b>Contact</b> — validated form with email and WhatsApp cards</sub></p></td>
<td width="32%"><img src="docs/assets/screenshot-mobile.png" alt="Mobile view"/><p align="center"><sub><b>Mobile</b></sub></p></td>
</tr>
</table>

</div>

> [!NOTE]
> The screenshots use gradient placeholders where the page loads its `picsum.photos` stock images.

---

## 🧰 Tech Stack

<div align="center">

| Layer | Technology | Purpose |
|---|---|---|
| Markup | **HTML5** | Semantic sections, `data-cms` content hooks |
| Styling | **CSS3** (custom properties, grid, `clamp()`) | Design tokens, responsive layout, motion |
| Logic | **Vanilla JavaScript (ES5-safe IIFE)** | Interactions, validation, CMS hydration |
| Motion | **GSAP 3.12.5 + ScrollTrigger** | Hero timeline and scroll parallax |
| 3D | **Three.js r149** | Hero particle network (WebGL) |
| Type | **Space Grotesk · Inter · JetBrains Mono** | Display, body and mono labels |
| Icons | **Font Awesome 6.4** | UI and social icons |

</div>

---

## 🏗️ Architecture

```mermaid
flowchart LR
    A[e-commerce.html] --> B[assets/css/site.css]
    A --> C[assets/js/site.js]
    A -. CDN .-> D[GSAP + ScrollTrigger]
    A -. CDN .-> E[Three.js r149]
    C --> F{THREE loaded?}
    F -- yes --> G[WebGL particle hero]
    F -- no --> H[2D canvas fallback]
    C -- GET /api/pages/e-commerce --> I[(Node/Express CMS)]
    C -- POST /api/contact --> I
    I -. unavailable .-> J[Static copy + mailto fallback]
```

```mermaid
sequenceDiagram
    participant V as Visitor
    participant P as Page (site.js)
    participant API as /api/contact
    V->>P: Submit form
    P->>P: Validate fields (name, email, phone, message)
    alt invalid
        P-->>V: Inline errors + status note
    else valid
        P->>API: POST JSON
        alt 2xx
            API-->>P: OK
            P-->>V: "Thanks, we'll be in touch"
        else no backend
            P-->>V: Open mailto: with prefilled enquiry
        end
    end
```

---

## 📂 Folder Structure

```text
brand-tectix-ecommerce/
├── 📄 e-commerce.html            # Sector page
├── 📁 assets/
│   ├── 🎨 css/site.css           # Shared design system + components
│   └── ⚙️ js/site.js             # Shared interactions, form, CMS hydration
├── 📁 docs/assets/               # README banner + screenshots
├── 📁 .github/
│   ├── workflows/validate.yml    # HTML lint + JS syntax check
│   ├── ISSUE_TEMPLATE/           # Bug + feature templates
│   └── pull_request_template.md
├── 📄 CONTRIBUTING.md
├── 📄 CODE_OF_CONDUCT.md
├── 📄 LICENSE
├── ⚙️ .editorconfig
├── ⚙️ .gitattributes             # LF line endings everywhere
└── ⚙️ .gitignore
```

---

## 🎨 Design System

<div align="center">

| Token | Swatch | Hex | Used for |
|---|:-:|---|---|
| `--ink` | ![](https://placehold.co/24x24/0b0d17/0b0d17.png) | `#0b0d17` | Hero, dark sections, footer |
| `--ink-2` | ![](https://placehold.co/24x24/141827/141827.png) | `#141827` | Dropdown, card hover |
| `--paper` | ![](https://placehold.co/24x24/f6f4ef/f6f4ef.png) | `#f6f4ef` | Light section background |
| `--indigo` | ![](https://placehold.co/24x24/4f46e5/4f46e5.png) | `#4f46e5` | Accents, submit button, glows |
| `--indigo-2` | ![](https://placehold.co/24x24/6d64ff/6d64ff.png) | `#6d64ff` | Sparklines, particles |
| `--gold` | ![](https://placehold.co/24x24/f2b544/f2b544.png) | `#f2b544` | Primary CTA, ledger numbers, eyebrows |

</div>

**Type scale:** headings use Space Grotesk 600–700 with tight tracking (`-0.02em`), body text is Inter at 16 px / 1.65, and labels use JetBrains Mono in uppercase with `0.12–0.18em` tracking.

---

## ⚙️ How It Works

<details>
<summary><b>🔄 Preloader</b></summary>

`site.js` adds `is-loading` to `<body>` and fills the bar while assets load. On `window.load` (or after 4 seconds at most) it fades out and starts the hero intro timeline.
</details>

<details>
<summary><b>🌌 Hero canvas</b></summary>

If `window.THREE` exists, the script builds a 620-point spherical cloud (260 on mobile) in indigo, white and gold, precomputes neighbour links into `LineSegments`, and rotates the group with mouse parallax. Rendering pauses while the hero is off screen or the tab is hidden. Without WebGL, a 2D canvas network runs instead.
</details>

<details>
<summary><b>📊 Impact Ledger</b></summary>

Each `.bt-ledger-item` carries `data-value` and `data-suffix`. When the ledger is 35% visible, counters ease out over 1.8 s with a 140 ms stagger, and each sparkline animates `stroke-dashoffset` from its full length to zero.
</details>

<details>
<summary><b>🗂️ CMS hydration</b></summary>

On load, the script requests `GET {cmsEndpoint}{slug}`, where the slug comes from `<body data-page-slug>`. Matching keys replace the `textContent` of `[data-cms]` elements and the `src` of `[data-cms-src]` images. The headline is re-split after an update. Any failure leaves the static copy in place.
</details>

<details>
<summary><b>🧩 Configuration</b></summary>

Override the defaults before `site.js` loads:

```html
<script>
  window.BT_CONFIG = {
    cmsEndpoint: "https://cms.example.com/api/pages/",
    contactEndpoint: "https://cms.example.com/api/contact",
    contactEmail: "brandtactix.co@gmail.com"
  };
</script>
```
</details>

---

## 🏁 Getting Started

```bash
# 1. Clone
git clone https://github.com/Syed-Muhammad-Tayyab/brand-tectix-ecommerce.git
cd brand-tectix-ecommerce

# 2a. Open directly
start e-commerce.html          # Windows
open e-commerce.html           # macOS

# 2b. Or serve locally (enables the CMS fetch)
npx serve .
# → http://localhost:3000/e-commerce.html
```

> [!IMPORTANT]
> Three.js is pinned to **r149**. Version r160 and later no longer ship `build/three.min.js`, so moving to a newer release means switching to the ES-module build.

---

## 🔌 CMS & API Contract

| Method | Endpoint | Body / Response |
|---|---|---|
| `GET` | `/api/pages/:slug` | `{ "hero.title": "…", "hero.subtitle": "…", "hero.image": "https://…", "intro.body": "…" }`, or the same keys nested (`{ hero: { title } }`), optionally wrapped in `content` / `data` |
| `POST` | `/api/contact` | `{ first_name, email, phonenumber, message, page }` → any `2xx` counts as success |

<details>
<summary><b>Minimal Express example</b></summary>

```js
const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static("."));

app.get("/api/pages/:slug", (req, res) => {
  res.json({ "hero.title": "Make Every Moment Count. Get Tectixed." });
});

app.post("/api/contact", (req, res) => {
  const { first_name, email, phonenumber, message } = req.body || {};
  if (!first_name || !email || !phonenumber || !message) return res.sendStatus(400);
  // TODO: save to DB / send email
  res.sendStatus(201);
});

app.listen(3000, () => console.log("http://localhost:3000/e-commerce.html"));
```
</details>

---

## ☁️ Deployment

🌍 **Live site:** https://syed-muhammad-tayyab.github.io/brand-tectix-ecommerce/

<div align="center">

| Platform | Steps |
|---|---|
| **GitHub Pages** | Settings → Pages → Source → **GitHub Actions**; every push to `main` then deploys through [`pages.yml`](.github/workflows/pages.yml) |
| **Netlify** | Drag the folder into Netlify Drop, or connect the repo with no build command |
| **Vercel** | Import the repo → Framework: *Other* → Output directory: `.` |

</div>

---

## 🗺️ Roadmap

- [x] Shared design system (`site.css`)
- [x] Three.js hero with 2D fallback
- [x] Animated Impact Ledger
- [x] Validated contact form with `mailto:` fallback
- [x] CMS hydration hooks
- [ ] Connect to the Node/Express CMS backend
- [ ] Replace placeholder images and logo with brand assets
- [ ] Remaining sector pages (B2B & SaaS, Travel, Real Estate, Healthcare, Fashion, Startups)
- [ ] Self-host fonts and icons for faster first paint
- [ ] Add a Lighthouse CI score to the workflow

---

## ❓ FAQ

<details>
<summary><b>Why vanilla JS instead of React?</b></summary>
The site is a set of mostly static marketing pages. Vanilla JS keeps them fast, with no build step and easy hand-off to the CMS.
</details>

<details>
<summary><b>The 3D hero doesn't show.</b></summary>
Check that the Three.js CDN loads (r149). If WebGL is unavailable, the 2D fallback runs instead. The hero is also off when the OS has "reduce motion" switched on.
</details>

<details>
<summary><b>The form opens my email app instead of sending.</b></summary>
That's the fallback for when `/api/contact` isn't reachable. Run the Express example above or point `BT_CONFIG.contactEndpoint` at your backend.
</details>

---

## 🤝 Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) first.

1. Fork the repo and create a branch: `git checkout -b feat/your-feature`
2. Commit with clear messages: `git commit -m "feat: add sector card hover state"`
3. Push and open a pull request using the template

---

## 📜 License & Credits

Released under the [MIT License](LICENSE).

- Motion by [GSAP](https://gsap.com) · 3D by [Three.js](https://threejs.org) · Icons by [Font Awesome](https://fontawesome.com)
- Fonts: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Inter](https://fonts.google.com/specimen/Inter), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- Placeholder imagery from [Picsum Photos](https://picsum.photos)

---

## 👨‍💻 Developer

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Space+Grotesk&weight=700&size=22&duration=3000&pause=1000&color=6D64FF&center=true&vCenter=true&width=520&lines=Syed+Muhammad+Tayyab;BSCS+%C2%B7+Information+Security;Web+%26+Full-Stack+Developer" alt="Developer"/>

<a href="https://github.com/Syed-Muhammad-Tayyab"><img src="https://img.shields.io/badge/GitHub-Syed--Muhammad--Tayyab-181717?style=for-the-badge&logo=github" alt="GitHub"/></a>

<sub>If this project helped you, please give it a ⭐</sub>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:f2b544,50:4f46e5,100:0b0d17&height=120&section=footer&text=Developed%20by%20Syed%20Muhammad%20Tayyab&fontSize=18&fontColor=ffffff&fontAlignY=72" width="100%" alt="Footer"/>

</div>
