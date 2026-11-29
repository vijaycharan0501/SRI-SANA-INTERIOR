# SRI SANA INTERIORS — Designing Dreams

> Official repository for **SRI SANA MODULAR INTERIOR DESIGNERS** — Luxury interior architecture, modular woodwork, and turn-key residential & commercial interior design based in Pragathi Nagar, Hyderabad.

---

## 🏛️ About the Business

- **Brand:** SRI SANA Interiors
- **Tagline:** Designing Dreams (డిజైనింగ్ డ్రీమ్స్)
- **Studio Address:** Plot Nos. 3611 & 3612, GSR Pride, 1st Floor, Pragathi Nagar, Near Bajaj Electronics, Bachupally, Hyderabad, Telangana – 500090, India
- **Verified Rating:** ★ 4.8 / 5.0 (102 Verified Reviews on Google Maps)
- **Google Maps Profile:** [https://maps.app.goo.gl/skxVRWUYu6cQjfUk6](https://maps.app.goo.gl/skxVRWUYu6cQjfUk6)

---

## 🚀 Technology Stack

### Frontend (`sri-sana-interior/`)
- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS + Custom Midnight Azure & Warm Ivory luxury architectural palette
- **Animations:** Framer Motion (smooth entrance, staggered reveals, scroll interactions)
- **Routing:** React Router v6 (SPA routing with smart anchor scrolling)
- **Typography:** Playfair Display (Serif headings) + Inter (Body copy) + Noto Sans Telugu (Bilingual localization)
- **Assets:** Genuine site project photography, official SRI SANA monogram logo, and Full HD web-optimized villa walkthrough video

### Backend (`backend/`)
- **Runtime:** Node.js + Express.js
- **Endpoints:** Consultation booking API, status health check, direct admin inquiries
- **Data Persistence:** In-memory fallback + MongoDB support for production

---

## 📂 Project Structure

```
├── sri-sana-interior/         # Client-side React Single Page Application
│   ├── public/                # Static assets, official logo, project galleries, videos
│   │   ├── images/            # Real project photography (living rooms, kitchens, pooja, etc.)
│   │   └── videos/            # Optimized architectural walkthrough videos
│   ├── src/
│   │   ├── components/        # Reusable UI & architectural layout sections
│   │   │   ├── layout/        # Navbar, Footer, Layout wrapper
│   │   │   ├── sections/      # HeroSection, AboutSection, ServicesSection, etc.
│   │   │   └── ui/            # BrandIntroSplash, InquiryForm, Lightbox, etc.
│   │   ├── constants/         # Brand tokens, translations, genuine reviews, portfolio data
│   │   ├── pages/             # Home, About, Services, Projects, Testimonials, Blog, Contact
│   │   └── hooks/             # Translation & smooth scrolling hooks
│   ├── package.json
│   └── vite.config.js
├── backend/                   # Express.js REST API Server
│   ├── src/
│   │   ├── server.js          # Main API server entry point
│   │   ├── routes/            # Consultation submission and inquiry routes
│   │   └── controllers/       # Business logic controllers
│   └── package.json
├── BACKEND_SETUP_GUIDE.md     # Backend deployment & environment documentation
├── BLENDER_3D_MODEL_GUIDE.md  # 3D spatial modeling reference
└── QUALITY_AUDIT_REPORT.md    # Site quality & responsive performance audit
```

---

## 🛠️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)

### 1. Run the Frontend

```bash
cd sri-sana-interior
npm install
npm run dev
```

The application will be live at `http://localhost:5173/`.

### 2. Run the Backend API

```bash
cd backend
npm install
npm start
```

The server will be live at `http://localhost:5000/`.

---

## 🏗️ Production Build

To build the client application for production:

```bash
cd sri-sana-interior
npm run build
```

This outputs production-optimized bundles into `sri-sana-interior/dist/`.

---

## 📄 License & Attribution

All architectural photos, project media, and official branding trademarks belong to **SRI SANA MODULAR INTERIOR DESIGNERS**. All rights reserved.
