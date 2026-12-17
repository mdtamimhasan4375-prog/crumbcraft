# CrumbCraft — Bakery & Patisserie

A complete, realistic bakery and patisserie website built with static HTML, CSS and
JavaScript (GitHub Pages compatible, no build step, no external assets). Warm cream
paper design with deep plum and apricot/gold accents, elegant serif headings,
rounded cards, sticky header, and a persisted dark/light theme.

## Pages

- `index.html` — hero with today's hours and search, bestsellers, fresh-from-the-oven
  bake times, custom cake teaser, categories, locations, reviews, newsletter.
- `menu.html` — 24 products across Cakes, Pastries, Breads, Cookies & Bars, Desserts
  and Drinks, with search, category and dietary filters, sorting, favourites, and a
  product modal (size, quantity, cake message, live price).
- `custom-cake.html` — working cake builder: occasion, tiers, size/servings, sponge,
  filling, frosting colour with a live SVG preview and inscription, extras, 48-hour
  lead-time enforcement, itemised price estimate, save design, gallery.
- `celebrations.html` — wedding/event packages, servings calculator, tasting booking.
- `checkout.html` — cart review, pickup/delivery (free delivery over $50), store and
  time-slot choice, promo codes (`FRESH10`, `FIRSTBAKE`, reward codes), validated
  contact details, order confirmation with order number and loyalty points.
- `dashboard.html` — login-required account hub: profile, orders with reorder,
  favourites, saved designs, tasting bookings, Crumb Club points/tiers/rewards,
  delivery addresses, sign out.
- `login.html` / `signup.html` / `forgot.html` — full local account system. Passwords
  are salted and hashed (SHA-256) in the browser only and never sent anywhere;
  password reset uses a 6-digit code.
- `about.html`, `locations.html` (5 stores, live open-now status, directions),
  `faq.html` (11 questions), `contact.html` (validated form incl. wholesale).

## How it works

All state — accounts, session, cart, favourites, orders, designs, bookings, points,
theme, newsletter — persists in `localStorage` under `cc_` keys, so everything
survives reloads. A slide-in basket drawer, toast notifications and a modal system
are shared across pages. Fully responsive for phones.

## Images

Real photography from Pexels under its free licence, downloaded into `images/`
(no hotlinks). See `images/SOURCES.md` for every file, source URL and licence note.
