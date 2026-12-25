# EaseShopping storefront

The customer side of EaseShopping, a shop where many sellers offer their products: search and filters, cart, wishlist, coupons, checkout, order history, reviews, seller pages and a blog.

It works with the [backend](https://github.com/raf1n/ecommerce-nestjs-backend) and the admin and seller panel, which have their own repositories.

## Built with

Next.js 16 (App Router), React 19, TypeScript, Redux Toolkit with RTK Query, Tailwind CSS 4 and Vitest.

## Start

You need Node.js 22 or newer, and the backend running.

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev                  # http://localhost:3000
```

The backend's `CORS_ORIGINS` must contain this site's address, and its `FRONTEND_URL` must be this site's address, because emails and payments link back to it.

| Command | What it does |
| --- | --- |
| `npm run build`, `npm start` | Builds and runs the production version |
| `npm test` | Runs the tests |
| `npm run lint`, `npm run typecheck` | Checks the code |
| `npm run api:types` | Makes the API types again from the backend's `openapi.json` |

## How the code is organised

```
src/
  app/          Pages. They only put features together.
  features/     One folder per part of the shop, such as cart, checkout or orders,
                with its API endpoints, hooks, rules and components.
  store/        The Redux store, the base query and the base API.
  components/   ui: buttons, fields, dialogs. layout: header and footer.
  lib/          Small helpers.
  types/        Types made from the backend's OpenAPI document.
```

**Requests.** `store/baseQuery.ts` sends every request, adds the access token, and renews an expired session once, also when several requests or tabs need it at the same time. `store/baseApi.ts` has no endpoints: each feature adds its own with `injectEndpoints`, for example in `features/cart/cartApi.ts`.

**Pages for search engines.** The home page, products, sellers and blog posts are made on the server. Everything personal, and every filtered list, is loaded in the browser with RTK Query.

**Prices.** The checkout calculates totals with the same rules as the backend. The backend calculates them again, and refuses the order when a price has changed.

## History

The first version was written by a team of seven between 2022 and 2024. This version is a complete rebuild by [Rahim Uddin Rafin](https://github.com/raf1n), one of its members. The work of the whole team is in the Git history.
