# Roofing Contractor Finder

Bilingual (English + Spanish) nationwide homeowner roofing lead-generation site for roofingcontractorfinder.com.

- `/` English, `/es` Spanish; legal pages at `/privacy`, `/terms`, `/es/privacy`, `/es/terms`.
- 4-step quote quiz posts to `/api/lead`.
- Lead email via Resend: set `RESEND_API_KEY` and `LEAD_TO_EMAIL` (optional `LEAD_FROM_EMAIL`). Without them the API logs the lead and returns `{ ok: true, mode: "preview" }`.
- Optional `NEXT_PUBLIC_META_PIXEL_ID` enables the Meta Pixel.

```bash
npm install
npm run dev
npm run build
```
