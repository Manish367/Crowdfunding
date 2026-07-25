# Akcel Crowdfunding — MERN Stack

A full-stack rebuild of the Akcel Crowdfunding & Charity HTML template using **MongoDB, Express, React (Vite) and Node.js**.

## Structure

```
crowdfund-mern/
├── client/   # React (Vite) frontend — reuses the original template CSS & images
└── server/   # Express + Mongoose REST API
```

## Prerequisites

- Node.js 18+
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or set `MONGODB_URI` in `server/.env`)

## Setup & Run

```bash
# 1. API server
cd server
npm install
npm run seed     # seed demo campaigns, donations, comments
npm run dev      # http://localhost:5000

# 2. React client (new terminal)
cd client
npm install
npm run dev      # http://localhost:5173  (proxies /api to :5000)
```

Demo login: `demo@akcel.com` / `password123`

## Features

- **Pages**: Home, About, Browse Fundraisers (search/filter/sort/pagination), Become a Fundraiser (4-step wizard), Fundraiser Detail (gallery, donors, team, comments), Projects (category filter), Project Categories, Success Stories, FAQ, Contact
- **Auth**: JWT register/login (modal), bcrypt password hashing
- **Donations**: donate modal with preset/custom amounts, updates raised amount + supporters live
- **Comments**: threaded comments on campaigns
- **Misc APIs**: newsletter subscribe, contact form, refer-a-friend, fundraiser applications, live stats counters

## API overview

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | JWT auth |
| GET | /api/auth/me | Current user |
| GET | /api/campaigns | List (category, search, sort, page, featured) |
| GET | /api/campaigns/:idOrSlug | Detail + top donors + comments |
| POST | /api/campaigns | Create (auth) |
| POST | /api/campaigns/:id/donations | Donate |
| POST | /api/campaigns/:id/comments | Comment |
| GET | /api/campaigns/categories | Category counts |
| GET | /api/campaigns/success-stories | Completed campaigns |
| POST | /api/contact, /api/newsletter, /api/fundraisers, /api/referrals | Forms |
| GET | /api/stats | Homepage counters |

## Notes

- The original template's `icons/` folder (Flaticon/Font Awesome/Line Awesome fonts) was missing from the source dump; Font Awesome + Line Awesome load from CDN and `client/public/css/icons-fallback.css` maps the custom `flaticon-*` classes to Font Awesome glyphs.
- A few background images (banners/sliders) missing from the dump are substituted with other template photos.
