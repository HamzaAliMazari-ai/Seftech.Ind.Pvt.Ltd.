# SEFTECH India Pvt. Ltd. — Corporate Website Redesign

Full-stack corporate EPC web application built with **React.js**, **Tailwind CSS**, **React Router**, **Lucide React**, **Node.js (Express)**, **Prisma ORM**, and **PostgreSQL**.

## Project Structure

```text
seftech_web/
├── frontend/                  # React + Vite + Tailwind CSS + React Router
│   ├── public/images/         # Verified SEFTECH corporate & project photography
│   ├── public/docs/           # Corporate presentation PDF
│   └── src/
│       ├── api/               # REST API client
│       ├── components/        # Navbar, Footer, PageHeader, ProjectCard, Lightbox, EnquiryForm
│       ├── context/           # SiteContext & AuthContext
│       ├── data/              # Verified fallback corporate data
│       └── pages/             # Public pages & /admin/* CMS dashboard
└── backend/                   # Node.js + Express + Prisma ORM
    ├── prisma/
    │   ├── schema.prisma      # PostgreSQL models
    │   └── seed.js            # Verified SEFTECH seed dataset
    ├── src/
    │   ├── config/            # env, Prisma client, Multer upload config
    │   ├── controllers/       # Auth, Public API, Admin CMS CRUD
    │   ├── middleware/        # JWT auth & error handling
    │   └── routes/            # REST routes
    └── tests/                 # Node test runner + Supertest API suite
```

## Setup & Running Locally

### 1. Backend & Database (PostgreSQL + Prisma)
```bash
cd backend
cp .env.example .env
# Update DATABASE_URL, JWT_SECRET, ADMIN_EMAIL, and ADMIN_PASSWORD in .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```

- **Public Website:** `http://localhost:5173`
- **Admin Dashboard:** `http://localhost:5173/admin/login`
- **Backend API:** `http://localhost:5000/api/health`
