# The Spice Story

> **Bold, slow-cooked, dangerously addictive Indian & Bengali cuisine** — built for **The Spice Story** (Sector II, Salt Lake City, Kolkata).

[![Live Site](https://img.shields.io/badge/Live-thespicestory.netlify.app-FF5B37?style=for-the-badge&logo=netlify&logoColor=white)](https://thespicestory.netlify.app)
[![Built By](https://img.shields.io/badge/Built%20by-@vairagipanda-181717?style=for-the-badge&logo=github)](https://github.com/vairagipanda)

---

## Purpose

**The Spice Story** website replaces third-party delivery app friction and high commissions with a fast, app-like storefront where customers can:

1. Browse signature curries, biryanis, seafood, and handi specials with crisp photography.
2. Search, filter by category or **Veg Only**, and switch between grid and list views.
3. Build a multi-item order inside the **Your Feast** slide-over drawer with quantity steppers, kitchen notes, and live promo codes.
4. Send the formatted order directly to the kitchen via **WhatsApp** — zero platform markups, instant confirmation.

It also includes a lightweight, zero-server **Admin Panel** backed by **Google Sheets** and **Google Drive** so the restaurant team can update dishes, prices, availability, photos, and discount codes without touching code.

---

## Key Features

- **Dual Warm Theme (Light & Dark Mode):** Persistent toggle in the navbar (and mobile header) with zero-flash loading.
  - *Dark Mode:* Obsidian charcoal (`#0D0D0D` / `#191716`) with logo chili coral (`#FF5B37`).
  - *Light Mode:* Warm ivory cream (`#FFFAF5` / `#FFFFFF`) with deep espresso ink (`#1C130F`) and chili coral (`#E84522`).
- **Mobile-First App Experience:** Sticky glass top navigation on desktop, fixed 5-tab bottom navigation bar on mobile (`Home`, `Menu`, `Steals`, `Visit`, `Feast`).
- **Optimized Media:** Transparent cropped logo + web-compressed hero and menu photography (~59 MB reduced to ~2.1 MB, ~96% smaller).
- **Your Feast Cart Drawer:** Pill `+/-` steppers, kitchen note input, `Escape` key support, one-tap promo code chips (`WELCOME20`, `FLAT50`, `SPICE10`), live subtotal/discount/total calculation, and pre-filled WhatsApp checkout.
- **Full Menu & Dish Detail Pages:**
  - `/menu` — Searchable catalog with category chips, Veg-only toggle, and grid/list layout switch.
  - `/dish/:id` — Full dish view with tags, ratings, pricing, inline quantity controls, and pairing suggestions.
- **Admin CMS (`/admin`):** Password-protected dashboard to add/edit/delete menu items, upload photos straight to Google Drive, and manage promo codes in Google Sheets. *(Subtle shortcut: click the footer logo 5 times quickly.)*

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | React 18 + TypeScript |
| **Build Tool** | Vite 5 |
| **Styling** | Tailwind CSS 3 (custom CSS-variable light/dark theming) |
| **Routing** | React Router v6 (SPA with Netlify `_redirects`) |
| **Icons** | Lucide React |
| **Animations** | Framer Motion + CSS micro-interactions (`prefers-reduced-motion` safe) |
| **Typography** | `Plus Jakarta Sans`, `Playfair Display` (italic accents), `Inter` |
| **Data & CMS** | Google Sheets + Google Drive via Google Apps Script Web App (`google-apps-script.js`) |
| **Checkout** | Direct WhatsApp deep-link ordering (`wa.me`) |
| **Hosting** | Netlify (auto-SPA routing via `netlify.toml` & `_redirects`) |

---

## Project Structure

```text
tss-website/
├── public/
│   ├── images/              # Optimized hero & menu dish photography
│   ├── logo.png             # Transparent, centered brand logo (512×512)
│   └── favicon.png          # Transparent favicon (128×128)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx       # Sticky header + Light/Dark theme toggle
│   │   ├── BottomNav.tsx    # Mobile 5-tab bottom navigation
│   │   ├── Hero.tsx         # Search bar + spotlight dish carousel
│   │   ├── MenuSection.tsx  # Category strip, dish grid & Hot Steals promo cards
│   │   ├── MenuCard.tsx     # Grid & row dish cards with inline qty steppers
│   │   ├── CartDrawer.tsx   # "Your Feast" slide-over order sheet
│   │   ├── AboutSection.tsx # Brand story & kitchen highlights
│   │   ├── LocationSection.tsx # Dark/light-aware Google Map & contact cards
│   │   └── Footer.tsx       # Brand footer with 5-click admin shortcut
│   ├── context/
│   │   ├── ThemeContext.tsx # Light/Dark mode state & localStorage persistence
│   │   ├── CartContext.tsx  # Cart items, promo codes & live totals
│   │   └── AdminContext.tsx # Admin auth session
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── AllMenuPage.tsx
│   │   ├── ProductPage.tsx
│   │   └── admin/           # Admin login, dashboard, items & discounts managers
│   ├── services/
│   │   └── sheetsApi.ts     # Google Apps Script API client + fallback menu
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── index.css            # Light/dark CSS custom properties & utilities
│   └── main.tsx
├── google-apps-script.js    # Backend Apps Script for Sheets & Drive
├── netlify.toml             # Netlify build & SPA redirect config
├── .env.example             # Environment variable template
└── package.json
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env

# 3. Start the dev server
npm run dev

# 4. Build for production
npm run build
```

### Environment Variables

| Variable | Description |
| --- | --- |
| `VITE_APPS_SCRIPT_URL` | Deployed Google Apps Script Web App URL |
| `VITE_ADMIN_PASSWORD` | Password used for the `/admin` dashboard (must match `ADMIN_PASSWORD` in Apps Script) |

> **Security note:** Never commit `.env` files. Set these variables in **Netlify → Site Settings → Environment Variables** for production builds.

---

## Deployment (Netlify)

This project includes `netlify.toml` configured for Vite (`npm run build`, publishing `dist/` with SPA fallback to `index.html`).

```bash
npm run build
netlify deploy --prod --dir=dist
```

**Live URL:** [https://thespicestory.netlify.app](https://thespicestory.netlify.app)

---

## Author

Designed & built by **ABikram Mondal** ([@vairagipanda](https://github.com/vairagipanda))

- GitHub: [github.com/vairagipanda](https://github.com/vairagipanda)
- Website: [abikrammondal.com](https://abikrammondal.com)

---

## License

Built for **The Spice Story**, Salt Lake City, Kolkata. All brand assets and menu photography belong to The Spice Story.
