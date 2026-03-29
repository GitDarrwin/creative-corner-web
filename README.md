# AUT The Creatives' Corner - Full Website

Production-ready Next.js site for a student creative club.

- Dynamic sections: Writing, Art, Music
- Competitions and Events panel
- Winners panel
- Google Sheets powered content (with fallback data if no API config)

## 1) Run locally

1. Install dependencies:

	npm install

2. Start development server:

	npm run dev

3. Open:

	http://localhost:3000

## 2) Connect Google Sheets API

Without API config, the site still works using sample fallback content.

### Create the sheet

1. Create a Google Sheet.
2. Add a tab named `Content`.
3. Paste rows from `GOOGLE-SHEETS-TEMPLATE.csv`.

### Create Google Cloud credentials

1. Open Google Cloud Console.
2. Create a project (or use an existing one).
3. Enable `Google Sheets API`.
4. Create a Service Account.
5. Generate a JSON key for that Service Account.
6. Copy the service account email.

### Share the sheet

1. Open your Google Sheet.
2. Click Share.
3. Share with service account email as Viewer.

### Add environment variables

1. Copy `.env.example` to `.env.local`.
2. Fill values:
	- `GOOGLE_SHEETS_ID`
	- `GOOGLE_SHEETS_RANGE`
	- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
	- `GOOGLE_PRIVATE_KEY`

3. Restart dev server.

## 3) Content model used by the site

Columns expected in the `Content` sheet:

- id
- type (`post`, `event`, `winner`)
- section (`writing`, `art`, `music`)
- title
- author
- summary
- imageUrl
- link
- tags (comma-separated)
- status (`comp-open`, `event-upcoming`, `winner`)
- date
- publishedAt

## 4) API endpoint

The app exposes a JSON endpoint:

- `/api/content`

This returns grouped content used by the homepage.

## 5) Deploy to Vercel

1. Push this folder to GitHub.
2. Import repository into Vercel.
3. Add environment variables from `.env.local` in Vercel Project Settings.
4. Deploy.
5. For changes in content only, edit Google Sheet rows; no redeploy needed.

## 6) Key files

- `src/app/page.tsx` - UI and sections
- `src/app/globals.css` - design system and layout styling
- `src/lib/content.ts` - Google Sheets loader and fallback switch
- `src/lib/fallback-data.ts` - sample content when API is not configured
- `src/app/api/content/route.ts` - public content API route

