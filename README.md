# Ladz Cup App

A small production-shaped web app for the Ladz Cup 2026 fantasy tournament.

It is seeded from the Google Sheet structure:

- `2026 Draft`
- `Round1`
- `Round2`
- `Bracket`
- `2026 Odds`

The app calculates scores from fixtures and team finishes instead of storing manual totals.

## Run Locally

```bash
npm start
```

Then open:

```text
http://localhost:4173
```

If `npm` is not available, run directly:

```bash
node server.mjs
```

## Test

```bash
npm test
```

## What Is Included

- Public leaderboard
- Draft board
- Roster builder for assigning countries to players
- Player/team breakdowns
- Dedicated manual results entry screen
- Knockout placeholder fixtures from Round of 32 through Final
- Fixture table with filters
- Admin scoring rules
- Admin manual result editor
- Admin ownership and tournament finish editor
- JSON import/export
- New season reset flow
- Provider adapter placeholders for Sportmonks, API-Football, and Sportradar

## Scoring

Group stage:

- Win: 3
- Draw: 1
- Loss: 0

Knockout:

- Round of 32: 5
- Round of 16: 10
- Quarter-final: 15
- 4th place: 20
- 3rd place: 25
- Runner-up: 30
- Champion: 35

Knockout awards are single awards, not cumulative round-by-round bonuses.

## Live Results

The server has a provider switch in the admin panel. It is intentionally routed through the server so API keys are not exposed in browser code.

Supported environment variable hooks:

```bash
SPORTMONKS_TOKEN=...
APIFOOTBALL_KEY=...
SPORTRADAR_KEY=...
```

The current provider adapter reaches the chosen provider and is ready for fixture/team provider mappings. The next production step is to fill `providerMappings` with external IDs for teams and fixtures, then map provider score payloads into the app fixture records.

## Public Hosting

This app needs a Node server because manual result edits are saved to `data/db.json`. Do not host it as a static-only site unless you replace the JSON file with a hosted database.

The simplest option is Render:

1. Put this `ladz-cup-app` folder in a GitHub repo.
2. Create a new Render Web Service from that repo.
3. Use `node server.mjs` as the start command.
4. Add a persistent disk mounted to `/opt/render/project/src/data`.
5. Deploy and share the Render URL.

This folder includes `render.yaml`, so Render can also create the service from a Blueprint.

Good alternatives:

- Railway: easy Node hosting, add a volume for `data`.
- Fly.io: use the included `Dockerfile`, add a volume mounted to `/app/data`.
- A VPS: install Node, copy the folder, run it behind Caddy or Nginx with HTTPS.

Vercel and Netlify are possible only if you move persistence into a database such as Supabase, Neon, Turso, or Firebase.

## Reusing For Euro 2028 Or World Cup 2030

Use the Admin tab:

1. Change tournament name, competition, and year.
2. Click `New Season`.
3. Import a new JSON tournament file or edit the seeded `data/db.json`.
4. Update teams, groups, draft picks, fixtures, provider IDs, and scoring rules.

The reusable fields are stored in:

```text
data/db.json
```

For a hosted deployment with public editing, anyone with the URL can update results. If you later want private editing, add authentication or split public and editor URLs.

## Match-Day Workflow

Use `Rosters` before or during the draft:

1. Pick a player.
2. Search or filter countries.
3. Click `Add`, `Move`, or `Remove`.
4. Check the leaderboard and player pages.

Use `Results` during the tournament:

1. Filter to the group or knockout round.
2. Enter scores.
3. Set status to `Completed`.
4. Save the row or save all visible rows.

Knockout fixtures are included as placeholders. When the real countries are known, use the team dropdowns in the `Results` tab to replace placeholders like `Winner R32 1` with the actual country, then enter the result normally.
