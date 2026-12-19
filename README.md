# Lazy Toy

Party app for your phone. Businesses sign in with Google and create parties (free or paid), guests sign in and get a ticket with a QR code, and the organizer scans the QR at the door to check people in.

Next.js (App Router), TypeScript, MUI, MongoDB, Google OAuth and Stripe (test mode).

## Setup

Make a `.env.local` file with:

```
MONGO_URI=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
STRIPE_SECRET_KEY=
APP_URL=http://localhost:3000
```

- Google: OAuth client in Google Cloud with redirect URI `http://localhost:3000/api/auth/callback`
- Stripe: test secret key (starts with `sk_test_`), pay with card `4242 4242 4242 4242`, any future date and any CVC

## Run

```bash
npm run dev
```

## Pages

- `/` sign in, then pick organizer or guest
- `/organizer` dashboard, `/organizer/new` new party, `/organizer/events/[id]` guest list
- `/events` parties, `/events/[id]` buy or RSVP
- `/tickets` my tickets, `/tickets/[id]` QR
- `/checkin/[ticketId]` opens when the organizer scans a QR
