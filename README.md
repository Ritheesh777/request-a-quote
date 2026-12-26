# Request a Quote

Post a home service job in the UAE and compare the quotes it receives.

- **Frontend:** Next.js 16, TypeScript, Tailwind CSS, Motion
- **Backend:** Node.js, Express 5, TypeScript, Zod
- **Database:** PostgreSQL 17 with Prisma 7
- **Tests:** Vitest and Supertest, run against a real PostgreSQL database

## What it does

- Lists requests, newest first, each with its budget, city and number of quotes.
- Filters by category. The filter is in the address, so a filtered list can be shared.
- Adds a request with title, category, budget in AED and city.
- Explains each wrong field next to that field, and keeps what you typed.
- Fits every screen, from a 320 px phone to a wide desktop monitor.

One addition to the brief:

- **Quote page.** Open a request to compare its quotes against the budget, lowest first, and add a new one. This lets you watch the quote count change.

## Run it

You need Node.js 22.18 or newer (22.x or 24.x) and Docker.

```bash
git clone https://github.com/Ritheesh777/request-a-quote.git
cd request-a-quote
npm install
cp .env.example .env
npm run db:docker      # starts PostgreSQL on port 5433
npm run db:prepare     # creates the tables and adds sample data
npm run dev
```

Open http://localhost:3000. The API runs on http://localhost:4000.

**Without Docker:** if PostgreSQL is installed on macOS or Linux, use `npm run db:local` in place of `npm run db:docker`. It starts a private database inside the `database` folder, and `npm run db:local:stop` stops it.

## Tests

With the database running:

```bash
npm test           # API tests
npm run check      # types and lint
```

The tests create and use a separate `quotes_test` database, so your data is safe. They cover saving a request, an error message for every wrong field, budget limits, order and quote counts, the category filter, adding quotes, and requests that do not exist.

## Structure

Three packages, each split by feature:

```
database/
  prisma/              tables and migration
  seed/                sample data
  src/                 the database client the backend uses
backend/
  src/features/
    requests/          routes, service and validation for requests
    quotes/            the same for quotes
    options/           allowed categories and cities
    health/            health check
  src/shared/          error handling and common validation
  tests/               API tests
frontend/
  src/app/             pages
  src/features/
    requests/          list, filter, cards and form
    quotes/            quote list and form
  src/photos/          the photos
  src/shared/          form fields, API client and formatting
```

In the backend, a **route** reads the HTTP request, a **schema** checks it, and a **service** talks to the database.

## API

| Method and path | What it does |
| --- | --- |
| `GET /api/requests` | Lists requests with `quoteCount` |
| `GET /api/requests?category=Plumbing` | Lists one category |
| `POST /api/requests` | Adds a request |
| `GET /api/requests/:id` | Shows one request and its quotes |
| `POST /api/requests/:id/quotes` | Adds a quote |
| `GET /api/options` | Lists the allowed categories and cities |
| `GET /health` | Checks the API and the database |

```bash
curl -X POST http://localhost:4000/api/requests \
  -H "Content-Type: application/json" \
  -d '{"title":"Fix a leaking kitchen tap","category":"Plumbing","budgetAed":250,"city":"Dubai"}'
```

Successful responses are `{ "data": ... }`. Errors always have one shape:

```json
{
  "error": {
    "message": "Please check the highlighted fields.",
    "fields": { "budgetAed": "Enter an amount of at least AED 1." }
  }
}
```

## Decisions

- **Validation lives in the backend only.** The frontend shows the messages the API returns, so the two can never disagree.
- **The browser never calls the API directly.** The Next.js server does, which keeps the API address private and avoids CORS.
- **Quotes are counted by the database in the list query.** There is no stored counter that could become wrong.
- **Budgets are whole dirhams**, stored as integers to avoid rounding errors.
- **Built to stay smooth on slow devices.** Nearly all motion uses only `transform` and `opacity`, which browsers draw cheaply. With the CPU slowed 6 times in Chrome, scrolling, filtering and changing photos stayed at about 60 frames per second. People who ask their device for less motion get almost none.
- **Photos are resized for each screen.** Next.js serves a smaller, lighter copy to a phone than to a desktop, with a soft blur until it loads.

## What I would add next

- Sign-in, so only providers can send quotes and only owners can see them.
- Pages for the list. It currently returns every request, which suits sample data but not thousands of rows.
- Rate limiting on the two forms.

## Tools and author

AI tools were used for the code, tests, design and this README. The photos and the logo come from an image generator, so the people and homes in them are not real.

Author: B. Ritheesh Kumar
