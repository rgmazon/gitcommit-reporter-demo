# GitCommit Reporter

A read-only dashboard for developer activity reports generated from GitHub commits.

```
GitHub push → Zapier (detects commit) → Zapier AI (writes report) → Google Sheets row → this dashboard
```

Google Sheets is the only data source. The dashboard reads the sheet through a Google Apps Script Web App. It never creates reports or edits rows.

Built with React, TypeScript, Vite, Tailwind CSS 4 and Lucide icons. It has no backend and uses no paid services.

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). Until you set an endpoint, the dashboard shows sample data.

## Spreadsheet format

Row 1 of the sheet must contain these headers. Zapier fills one row per commit.

| Timestamp | Developer | Repository | Branch | Commit Hash | Commit Message | Commit URL | AI Summary | Category | Review Suggestions | Review Status | Processing Status |
|---|---|---|---|---|---|---|---|---|---|---|---|

- **Review Status** should be one of `For Review`, `Reviewed`, `Pending` or `Failed` (case-insensitive). Any other value, or an empty cell, shows as `Pending`.
- **Timestamp** can be any date Google Sheets understands. Invalid dates show as `—`.
- **Commit URL** is only rendered as a link if it starts with `http://` or `https://`.
- Missing cells are shown as `—`. Fully blank rows are skipped.

## Connect your spreadsheet

### 1. Deploy the Apps Script endpoint

1. Open the spreadsheet and choose **Extensions → Apps Script**.
2. Replace the contents of `Code.gs` with [`apps-script/Code.gs`](apps-script/Code.gs).
3. The script reads the tab named **`Commit Logs`**, so your sheet must have a tab with exactly that name. If the tab is missing or renamed, the dashboard shows the error `Sheet tab "Commit Logs" not found.` To use a different name, change `SHEET_NAME` at the top of the script.
4. Click **Deploy → New deployment**, pick the type **Web app**, and set:
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Click **Deploy**, approve the permission prompt, and copy the **Web app URL** (it ends in `/exec`).

To check it, open the URL in a browser. You should see JSON like `{"records":[...],"updatedAt":"..."}`.

> **Updating the script later:** use **Deploy → Manage deployments → Edit → New version**. This keeps the same URL. A *new deployment* gets a new URL.

**Security:** the script has only a `doGet` handler and only reads cell values, so the URL cannot be used to change the sheet. No service account, API key or credential is in the frontend. Anyone who has the URL can read the report data, so treat the URL as you would a share link. Do not use this setup for a sheet that holds secrets.

### 2. Configure the dashboard

```bash
cp .env.example .env
```

Edit `.env`:

```
VITE_GOOGLE_SHEETS_API_URL=https://script.google.com/macros/s/XXXXXXXX/exec
```

Restart `npm run dev`. Vite reads `.env` only at startup.

## Analytics (optional)

The **Analytics** page embeds a [Plausible](https://plausible.io) dashboard: visits, devices, browsers and countries. Plausible is cookieless, so no consent banner is needed. It is a paid service (or self-host the free Community Edition).

1. Add your deployed site to Plausible.
2. In **Site settings → Visibility**, create a shared link with the password left blank.
3. Set `VITE_PLAUSIBLE_DOMAIN` (your site's domain) and `VITE_PLAUSIBLE_SHARE_URL` (the shared link) in `.env`, then restart or rebuild.

Visits from `localhost` are not recorded. Anyone who can open the dashboard sees these stats, and anyone with the shared link can too.

## Behaviour

- Data refreshes automatically every 60 seconds. The **Refresh** button reloads it on demand.
- **No endpoint set:** the dashboard shows sample data and an info banner.
- **Endpoint fails before any data has loaded:** the dashboard shows the error and falls back to sample data.
- **Endpoint fails on a later refresh:** the dashboard shows the error and keeps the last loaded spreadsheet data.
- **Empty sheet:** the dashboard shows empty states, not sample data.

## Deployment

```bash
npm run build
```

This writes a static site to `dist/`. Host it on any static host, such as Netlify, Vercel, Cloudflare Pages or GitHub Pages. Set `VITE_GOOGLE_SHEETS_API_URL` in the host's environment variables before it builds, because the value is embedded at build time.

For GitHub Pages under a sub-path (`https://user.github.io/repo/`), add `base: '/repo/'` to `vite.config.ts`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm test` | Run the spreadsheet parser tests (Node 22.18+ built-in test runner) |

## Project structure

```
apps-script/Code.gs          Read-only Google Apps Script endpoint
src/
  components/                Sidebar, Header, StatCard, CommitTable, CommitDetailsModal, StatusBadge
  pages/                     Dashboard (Overview), CommitReports, RepositoryActivity, Settings
  services/googleSheets.ts   Fetches the endpoint and normalizes rows
  types/commit.ts            CommitReport and ReviewStatus types
  data/mockData.ts           Sample data for preview
  lib/format.ts              Date formatting
  App.tsx                    Layout, navigation, data loading and auto-refresh
```

Tailwind CSS 4 is configured through the Vite plugin (`vite.config.ts`) and `src/index.css`. It needs no `tailwind.config.js`.

The visual style follows anthropic.com's design language: its color palette, easing curves, hairline borders and serif headings. All design tokens are in `src/index.css`. Anthropic's own typefaces are licensed and not included. The app uses free stand-ins loaded from Google Fonts: Inter, Source Serif 4 and JetBrains Mono. To use other fonts, change `--font-sans`, `--font-serif` and `--font-mono` in `src/index.css` and the font link in `index.html`.
