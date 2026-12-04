# onlyonce website

The public site and the account pages, built with Next.js. Deploys to Vercel with this folder as the root directory.

- `app/` — the pages: home, `/login`, `/account`, `/privacy`, `/terms`. `globals.css` holds every style.
- `components/` — the top bar, footer, icons, the typing box on the home page, sign-in and the account screen.
- `lib/firebase.ts` — the connection to sign-in and to the account server.
- `public/assets/` — fonts, logo marks, the glow image behind pricing.

Sign-in and the database are Firebase (`onlyonce-mac`). Payments, credits and the Stripe webhook are the
functions in `../functions`, which this site calls; nothing here holds a secret.

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

Before the first deploy, the site's address must be added in two places so sign-in and payments accept it:
Firebase Authentication's authorised domains, and `ORIGINS` / `HOME` in `../functions/offers.js`.
