# Skincare E-Commerce Platform

A premium skincare e-commerce website with customer storefront and admin panel.

## Features

- **Customer Storefront**: Product browsing, cart, checkout, skincare profiles, order tracking
- **Admin Panel**: Product management, order fulfillment, analytics, inventory
- **Payments**: Stripe + PayPal integration
- **Shipping**: Live tracking with carrier API integration
- **Reviews**: Customer reviews with photo uploads
- **Personalization**: Skincare profiles for product recommendations

## Tech Stack

### Frontend
- React 18 + TypeScript
- TailwindCSS + shadcn/ui
- React Router
- React Query (TanStack Query)
- React Hook Form
- Zustand (state management)

### Backend
- Node.js + Express + TypeScript
- PostgreSQL + Prisma ORM
- JWT authentication
- Stripe + PayPal SDKs
- Multer (file uploads)

### Development
- Vite (frontend dev server)
- Concurrently (run both servers)
- ESLint + Prettier

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Fill in your database and API keys
```

3. Run database migrations:
```bash
npm run db:migrate
```

4. Start development servers:
```bash
npm run dev
```

Frontend runs on http://localhost:5173
Backend runs on http://localhost:3001

## Project Structure

```
├── frontend/          # React frontend
├── backend/           # Express backend
├── shared/            # Shared types and utilities
├── docs/              # Documentation
└── README.md
```
