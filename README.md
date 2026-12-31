# Expensilyst website

The public website for Expensilyst Expense Manager. Plain HTML, CSS and
JavaScript in `public/`: no build step, no cookies, no tracking, nothing loaded
from other sites. The app itself (log in, sign-up, payment) lives in the
`SwonSong-accountmanager` repository; this site links to it.

## Look at it on your computer

```bash
npx serve public
```

## Put it online (Cloudflare Pages)

Connect this repository to a Cloudflare Pages project with no build command and
`public` as the output directory. (`wrangler.toml` also
sets this; its `name` must match the Pages project.) Every push to `main` then updates the site.
Add your domain in the project's custom domains.

## Before you start selling

All settings are in `public/config.js`:

1. `company`, `companyDetails` and `email`: who sells Expensilyst. Filling in
   the company and the email also removes the "Draft" notice on the privacy and
   terms pages, so have those two texts checked first.
2. `price`: the same amounts as in Stripe.
3. `app`: the address of the app.
4. `signupOpen: true`: the buttons open the app's sign-up page. Do this only
   after a complete test purchase.
5. In `public/_headers`, delete the `X-Robots-Tag: noindex` line so search
   engines may show the site.

Until `signupOpen` is on, the buttons open an email to `email`. Without an
address they lead to the pricing page, which says "Opening soon".

The logo and colours follow the Expensilyst brand guidelines v1.1. The font is
Manrope (licence in `public/fonts/OFL.txt`). Receipts, companies and amounts on
the pages are invented examples. The drive follows real roads from
Brighton to Eastbourne (route by OSRM). The map is a drawing made from
OpenStreetMap data; the credit under it must stay.
