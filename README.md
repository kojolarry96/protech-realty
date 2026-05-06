# ProTech Realty 🏠🇬🇭

> **AI-powered PropTech platform for Ghana — buy, sell, rent, and manage real estate.**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs)](https://nextjs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ecf8e?logo=supabase)](https://supabase.com)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o--mini-412991?logo=openai)](https://openai.com)

---

## Features

| Feature | Status |
|---|---|
| 🏠 Home / Landing Page | ✅ Complete |
| 🔍 Property Listings (with filters) | ✅ Complete |
| 🏡 Property Detail (gallery, map, booking) | ✅ Complete |
| 📊 User Dashboard (saved, listings, transactions, docs) | ✅ Complete |
| ➕ List Property (multi-step + AI assist) | ✅ Complete |
| 🔐 Login / Register (email, Google, phone OTP) | ✅ Complete |
| 📞 Contact Page | ✅ Complete |
| 🛡️ Admin Panel (verify, monitor, fraud flags) | ✅ Complete |
| 🤖 AI Price Score | ✅ API + Mock |
| 🤖 AI Description Generator | ✅ API + Mock |
| 🤖 AI Fraud Detection | ✅ API + Mock |
| 💳 Stripe Card Payments | ✅ API + Mock |
| 📱 MTN / Vodafone / AirtelTigo MoMo | ✅ API + Mock |
| 🗄️ Supabase Database | ✅ Schema + Seed |

---

## Quick Start

### 1. Install dependencies

```bash
cd protech-realty
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:

| Variable | Required For |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Database |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Database |
| `OPENAI_API_KEY` | AI features |
| `STRIPE_SECRET_KEY` | Card payments |
| `NEXT_PUBLIC_MAPBOX_TOKEN` | Property maps |

> **Note:** The app works without any keys — it uses mock data and demo mode gracefully.

### 3. Set up Supabase (optional)

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and paste `supabase/schema.sql`
3. Run `supabase/seed.sql` to insert 12 Ghana demo properties
4. Copy your URL and anon key to `.env.local`

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Pages

| Route | Description |
|---|---|
| `/` | Home / Landing page |
| `/properties` | Listings with search & filters |
| `/properties/[id]` | Property detail, booking, payment |
| `/dashboard` | User dashboard |
| `/list-property` | Multi-step listing form |
| `/login` | Sign in |
| `/register` | Create account |
| `/contact` | Contact page |
| `/admin` | Admin panel |

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/properties` | List/filter properties |
| POST | `/api/properties` | Create listing |
| POST | `/api/bookings` | Schedule viewing |
| GET | `/api/bookings` | Get user bookings |
| POST | `/api/ai/price-score` | AI price analysis |
| POST | `/api/ai/description` | AI description generator |
| POST | `/api/ai/fraud-check` | Fraud detection |
| POST | `/api/payments/stripe` | Stripe checkout session |
| POST | `/api/payments/momo` | Mobile Money payment |

---

## Database Schema

Tables: `users`, `properties`, `property_images`, `bookings`, `transactions`, `documents`, `saved_properties`, `reviews`

See `supabase/schema.sql` for the full schema with RLS policies.

---

## Tech Stack

- **Frontend:** Next.js 14 (App Router) + Tailwind CSS
- **Backend:** Supabase (PostgreSQL + Auth + Storage)
- **AI:** OpenAI GPT-4o-mini
- **Payments:** Stripe + Mobile Money (MTN / Vodafone / AirtelTigo)
- **UI:** Glassmorphism + Framer Motion + Lucide Icons

---

## Deployment

```bash
# Build production bundle
npm run build

# Deploy to Vercel
npx vercel --prod
```

Add your environment variables in Vercel project settings.

---

## Mobile Money Integration (Production)

The `/api/payments/momo` route is ready for integration. Replace the mock response with:
- **Hubtel** — `npm install hubtel-payment`
- **Paystack Ghana** — supports GHS + MoMo
- **Korba** — Ghana-specific payment gateway

---

Made with ❤️ for Ghana 🇬🇭 | ProTech Realty © 2024
