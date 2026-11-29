# SRI SANA MODULAR INTERIOR — Backend & Admin Dashboard Architecture

Enterprise REST API and Administrative Command Dashboard for **SRI SANA MODULAR INTERIOR**, located in Pragathi Nagar, Nizampet, Hyderabad.

---

## 1. System Technology Stack

- **Backend Runtime:** Node.js (v18+ or v20+)
- **Server Framework:** Express.js (ES Modules)
- **Database & ODM:** MongoDB with Mongoose
- **Security:**
  - JWT (JSON Web Tokens) with 7-day expiration
  - bcryptjs password hashing (salt rounds = 12)
  - Helmet HTTP security headers
  - CORS configuration
- **Media Ingestion:** Multer disk storage engine with automated sanitize and timestamp suffixing
- **Frontend Admin:** React 19 + Vite 5 + Tailwind CSS + Framer Motion

---

## 2. Directory Structure

```
Interior Design/
├── backend/
│   ├── .env.example               <- Template for secrets and credentials
│   ├── .env                       <- Active environment variables (gitignored)
│   ├── package.json
│   ├── uploads/                   <- Upload destination for high-res project photography
│   └── src/
│       ├── config/
│       │   └── db.js              <- MongoDB connection with memory-fallback
│       ├── middleware/
│       │   ├── auth.js            <- JWT verification & RBAC authorization
│       │   └── upload.js          <- Multer file validation (JPEG, PNG, WEBP, AVIF)
│       ├── models/
│       │   ├── User.js            <- Administrator account schema with bcrypt
│       │   ├── Project.js         <- Interior project schema
│       │   ├── Inquiry.js         <- Client lead capture schema
│       │   ├── Testimonial.js     <- Client review moderation schema
│       │   ├── Article.js         <- Architectural journal schema
│       │   ├── Service.js         <- 7 Specialisms configuration schema
│       │   └── Setting.js         <- Studio details, phone, hours, metadata
│       ├── controllers/
│       │   ├── authController.js
│       │   ├── dashboardController.js
│       │   ├── projectController.js
│       │   ├── inquiryController.js
│       │   ├── testimonialController.js
│       │   ├── articleController.js
│       │   ├── serviceController.js
│       │   ├── settingController.js
│       │   └── mediaController.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── projectRoutes.js
│       │   ├── inquiryRoutes.js
│       │   ├── testimonialRoutes.js
│       │   ├── articleRoutes.js
│       │   ├── serviceRoutes.js
│       │   └── adminRoutes.js
│       └── server.js              <- Main application bootstrap
│
└── sri-sana-interior/             <- Frontend application
    ├── src/
    │   ├── services/
    │   │   └── api.js             <- Centralized API client with JWT attachment
    │   └── pages/
    │       └── admin/
    │           ├── AdminLogin.jsx     <- Secure administrator gateway
    │           └── AdminDashboard.jsx <- Complete 10-module control panel
```

---

## 3. The 10 Admin Dashboard Modules

1. **Dashboard Analytics:** Live inquiry velocity, traffic trends, and summary metrics.
2. **Manage Projects:** Add, edit, delete, and publish architectural projects.
3. **Manage Services:** Configure all 7 interior design specialisms.
4. **Manage Image Galleries:** Direct server disk upload and gallery management.
5. **Manage Customer Inquiries:** Lead intake pipeline with instant WhatsApp routing.
6. **Manage Testimonials:** Review and approve client testimonials.
7. **Manage Blog Articles:** Architectural journal drafting and publishing.
8. **Manage Website Content:** Bilingual copy and narrative control.
9. **Manage Business Contact Details:** Studio phone, email, hours, and address in Pragathi Nagar.
10. **Manage Website Settings:** SEO tags, metadata, and maintenance mode controls.

---

## 4. Setup & Running Instructions

### Step 1: Start the Backend Server

```powershell
cd backend
npm install
npm run dev
```

*The API server will listen on `http://localhost:5000` with health check at `http://localhost:5000/api/health`.*

### Step 2: Start the Frontend Application

```powershell
cd sri-sana-interior
npm run dev
```

*Open your browser at `http://localhost:5173/admin` to access the Admin Portal.*

### Step 3: Default Administrator Credentials (Initial Seed)

- **Login URL:** `/admin`
- **Email:** `admin@srisanainterior.com`
- **Password:** `SriSana@Luxury2026!`
- *(Credentials can be updated immediately inside the admin dashboard or via `.env`)*
