# AgriMarket — Frontend

Web app for **AgriMarket**, a marketplace that connects farmers and buyers through verified agents. Agents sign up, verify their email, manage their profile and list agricultural products for buyers to browse.

**Live demo:** [ad-web-frontend-kappa.vercel.app](https://ad-web-frontend-kappa.vercel.app) · **Backend code:** [AD-WEB-Backend](https://github.com/dipsarker50/AD-WEB-Backend)

## Demo account

Try the app without registering:

| Email | Password |
|---|---|
| `jonerics206@gmail.com` | `jonerics206` |

On the [sign-in page](https://ad-web-frontend-kappa.vercel.app/signin), click **Fill demo login**, then **Sign In**.

## Video demo

<!-- Option 1: drag your .mp4 into this README while editing on github.com; GitHub uploads it and inserts a link here. -->
<!-- Option 2: YouTube (Unlisted). Replace VIDEO_ID twice below. -->
[![Watch the demo](https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg)](https://www.youtube.com/watch?v=VIDEO_ID)

## Screenshots

| Landing page | Sign in |
|---|---|
| ![Landing page](docs/screenshots/landing.png) | ![Sign in](docs/screenshots/signin.png) |

| Dashboard | My products |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![My products](docs/screenshots/my-products.png) |

| Add product | Product details |
|---|---|
| ![Add product](docs/screenshots/add-product.png) | ![Product details](docs/screenshots/product-details.png) |

## Features

- Agent registration with email verification
- Secure sign-in with JWT and protected pages
- Agent dashboard and profile management with profile picture upload
- Create, edit and delete product listings with images
- Product catalogue and product detail pages
- Real-time notifications with Pusher
- Form validation with Zod and toast messages

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS · DaisyUI · Axios · Zod · Pusher

## Pages

| Route | Page |
|---|---|
| `/` | Landing page |
| `/register` | Agent registration |
| `/email-verify` | Email verification status |
| `/signin` | Sign in (with demo account) |
| `/dashboard` | Agent dashboard |
| `/profile` | Agent profile |
| `/product`, `/product/[id]` | Product catalogue and details |
| `/myproducts`, `/myproducts/create`, `/myproducts/edit/[id]` | Manage own products |

## Getting started

```bash
git clone https://github.com/dipsarker50/AD-WEB-Frontend.git
cd AD-WEB-Frontend
npm install
```

Create a `.env.local` file:

```bash
NEXT_PUBLIC_API_URL=http://localhost:10000      # backend URL
NEXT_PUBLIC_PUSHER_KEY=your-pusher-key
NEXT_PUBLIC_PUSHER_CLUSTER=ap2
```

Run it:

```bash
npm run dev       # http://localhost:7001
```

The backend must be running too — see the [backend README](https://github.com/dipsarker50/AD-WEB-Backend).

## Deployment

Deployed on [Vercel](https://vercel.com). Set the same `NEXT_PUBLIC_*` variables under **Project → Settings → Environment Variables**, with `NEXT_PUBLIC_API_URL` pointing to the live backend.

## Author

**Dip Sarker** — [GitHub](https://github.com/dipsarker50) · [LinkedIn](https://linkedin.com/in/dipsarker05)
