import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createSeedState, normalizeState, slugify } from "./lib/seed.mjs";
import { calculateTournament } from "./lib/scoring.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.env.DATA_DIR || path.join(__dirname, "data");
const dataFile = path.join(dataDir, "db.json");
const publicDir = path.join(__dirname, "public");
const port = Number(process.env.PORT || 4173);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

async function ensureStateFile() {
  await mkdir(dataDir, { recursive: true });
  if (!existsSync(dataFile)) {
    await saveState(createSeedState());
  }
}

async function loadState() {
  await ensureStateFile();
  const parsed = JSON.parse(await readFile(dataFile, "utf8"));
  const normalized = normalizeState(parsed);
  if (JSON.stringify(parsed) !== JSON.stringify(normalized)) {
    await saveState(normalized);
  }
  return normalized;
}

async function saveState(state) {
  state.updatedAt = new Date().toISOString();
  await writeFile(dataFile, `${JSON.stringify(state, null, 2)}\n`);
}

async function parseJson(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function sendJson(res, status, body) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  });
  res.end(JSON.stringify(body));
}

function toNumberOrNull(value) {
  if (value === "" || value == null) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function applyFixtureUpdate(fixture, update) {
  if ("status" in update) fixture.status = update.status;
  if ("homeScore" in update) fixture.homeScore = toNumberOrNull(update.homeScore);
  if ("awayScore" in update) fixture.awayScore = toNumberOrNull(update.awayScore);
  if ("homeTeamId" in update) fixture.homeTeamId = update.homeTeamId || null;
  if ("awayTeamId" in update) fixture.awayTeamId = update.awayTeamId || null;
}

async function syncProvider(state) {
  const provider = state.tournament.provider;

  if (provider === "sportmonks" && process.env.SPORTMONKS_TOKEN) {
    const leagueId = state.tournament.providerIds?.sportmonksLeagueId || "732";
    const url =
      `https://api.sportmonks.com/v3/football/livescores/latest?api_token=${process.env.SPORTMONKS_TOKEN}` +
      `&filters=fixtureLeagues:${leagueId}&include=scores;participants;state`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Sportmonks returned ${response.status}`);
    return {
      imported: 0,
      checked: (await response.json()).data?.length ?? 0,
      message: "Sportmonks sync reached the provider. Add fixture provider mappings to import scores."
    };
  }

  if (provider === "api-football" && process.env.APIFOOTBALL_KEY) {
    const url = "https://v3.football.api-sports.io/fixtures?live=all";
    const response = await fetch(url, {
      headers: { "x-apisports-key": process.env.APIFOOTBALL_KEY }
    });
    if (!response.ok) throw new Error(`API-Football returned ${response.status}`);
    return {
      imported: 0,
      checked: (await response.json()).response?.length ?? 0,
      message: "API-Football sync reached the provider. Add fixture provider mappings to import scores."
    };
  }

  if (provider === "sportradar" && process.env.SPORTRADAR_KEY) {
    return {
      imported: 0,
      checked: 0,
      message: "Sportradar credentials are present. Configure competition and sport event mappings before sync."
    };
  }

  return {
    imported: 0,
    checked: 0,
    message: "Manual mode active. Set a provider and API key environment variable for live sync."
  };
}

function applyDemoResults(state) {
  const updates = [
    ["gh-1", 2, 0],
    ["gf-1", 1, 1],
    ["gi-1", 3, 1],
    ["gj-1", 0, 2],
    ["gk-1", 2, 2],
    ["gl-1", 1, 0],
    ["gc-1", 2, 1],
    ["ge-1", 3, 0],
    ["gg-1", 1, 0]
  ];

  for (const [id, homeScore, awayScore] of updates) {
    const fixture = state.fixtures.find((item) => item.id === id);
    if (!fixture) continue;
    fixture.status = "completed";
    fixture.homeScore = homeScore;
    fixture.awayScore = awayScore;
  }
}

async function handleApi(req, res, url) {
  if (req.method === "GET" && url.pathname === "/api/state") {
    return sendJson(res, 200, calculateTournament(await loadState()));
  }

  if (req.method === "GET" && url.pathname === "/api/export") {
    return sendJson(res, 200, await loadState());
  }

  if (req.method === "PATCH" && url.pathname === "/api/scoring-rules") {
    const state = await loadState();
    const body = await parseJson(req);
    state.scoringRules.groupWin = Number(body.groupWin);
    state.scoringRules.groupDraw = Number(body.groupDraw);
    state.scoringRules.groupLoss = Number(body.groupLoss);
    for (const key of Object.keys(state.scoringRules.knockoutAwards)) {
      state.scoringRules.knockoutAwards[key] = Number(body.knockoutAwards[key]);
    }
    await saveState(state);
    return sendJson(res, 200, calculateTournament(state));
  }

  if (req.method === "PATCH" && url.pathname === "/api/fixtures") {
    const state = await loadState();
    const body = await parseJson(req);
    if (!Array.isArray(body.fixtures)) {
      return sendJson(res, 400, { error: "fixtures must be an array" });
    }

    for (const update of body.fixtures) {
      const fixture = state.fixtures.find((item) => item.id === update.id);
      if (!fixture) continue;
      applyFixtureUpdate(fixture, update);
    }

    await saveState(state);
    return sendJson(res, 200, calculateTournament(state));
  }

  if (req.method === "PATCH" && url.pathname.startsWith("/api/fixtures/")) {
    const state = await loadState();
    const fixtureId = decodeURIComponent(url.pathname.split("/").at(-1));
    const body = await parseJson(req);
    const fixture = state.fixtures.find((item) => item.id === fixtureId);
    if (!fixture) return sendJson(res, 404, { error: "Fixture not found" });

    applyFixtureUpdate(fixture, body);
    await saveState(state);
    return sendJson(res, 200, calculateTournament(state));
  }

  if (req.method === "PATCH" && url.pathname.startsWith("/api/teams/")) {
    const state = await loadState();
    const teamId = decodeURIComponent(url.pathname.split("/").at(-1));
    const body = await parseJson(req);
    const team = state.teams.find((item) => item.id === teamId);
    if (!team) return sendJson(res, 404, { error: "Team not found" });

    team.ownerId = body.ownerId || null;
    team.finish = body.finish || null;
    await saveState(state);
    return sendJson(res, 200, calculateTournament(state));
  }

  if (req.method === "PATCH" && url.pathname.startsWith("/api/draft-picks/")) {
    const state = await loadState();
    const pickId = decodeURIComponent(url.pathname.split("/").at(-1));
    const body = await parseJson(req);
    const pick = state.draftPicks.find((item) => item.id === pickId);
    if (!pick) return sendJson(res, 404, { error: "Draft pick not found" });

    pick.teamId = body.teamId || null;
    const team = state.teams.find((item) => item.id === body.teamId);
    if (team) team.ownerId = pick.ownerId;
    await saveState(state);
    return sendJson(res, 200, calculateTournament(state));
  }

  if (req.method === "PATCH" && url.pathname === "/api/tournament") {
    const state = await loadState();
    const body = await parseJson(req);
    state.tournament = {
      ...state.tournament,
      name: body.name || state.tournament.name,
      competitionName: body.competitionName || state.tournament.competitionName,
      year: Number(body.year || state.tournament.year),
      provider: body.provider || "manual"
    };
    await saveState(state);
    return sendJson(res, 200, calculateTournament(state));
  }

  if (req.method === "POST" && url.pathname === "/api/import") {
    const body = await parseJson(req);
    if (!body.tournament || !Array.isArray(body.teams) || !Array.isArray(body.players)) {
      return sendJson(res, 400, { error: "Import must include tournament, players, and teams" });
    }
    await saveState(body);
    return sendJson(res, 200, calculateTournament(body));
  }

  if (req.method === "POST" && url.pathname === "/api/season/clone") {
    const body = await parseJson(req);
    const state = await loadState();
    state.tournament.id = slugify(`${body.name || state.tournament.name}-${body.year || state.tournament.year}`);
    state.tournament.name = body.name || state.tournament.name;
    state.tournament.year = Number(body.year || state.tournament.year);
    state.fixtures = state.fixtures.map((fixture) => ({
      ...fixture,
      tournamentId: state.tournament.id,
      status: "scheduled",
      homeScore: null,
      awayScore: null,
      providerIds: {}
    }));
    state.teams = state.teams.map((team) => ({ ...team, finish: null, providerIds: {} }));
    state.providerMappings = [];
    state.leaderboardSnapshots = [];
    await saveState(state);
    return sendJson(res, 200, calculateTournament(state));
  }

  if (req.method === "POST" && url.pathname === "/api/sync") {
    const state = await loadState();
    const result = await syncProvider(state);
    await saveState(state);
    return sendJson(res, 200, { result, state: calculateTournament(state) });
  }

  if (req.method === "POST" && url.pathname === "/api/demo") {
    const state = await loadState();
    applyDemoResults(state);
    await saveState(state);
    return sendJson(res, 200, calculateTournament(state));
  }

  return sendJson(res, 404, { error: "API route not found" });
}

async function serveStatic(req, res, url) {
  const requestedPath = url.pathname === "/" ? "/index.html" : url.pathname;
  const filePath = path.normalize(path.join(publicDir, requestedPath));
  if (!filePath.startsWith(publicDir)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  try {
    const file = await readFile(filePath);
    res.writeHead(200, {
      "content-type": contentTypes[path.extname(filePath)] || "application/octet-stream"
    });
    res.end(file);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
    } else {
      await serveStatic(req, res, url);
    }
  } catch (error) {
    sendJson(res, 500, { error: error.message });
  }
});

server.listen(port, () => {
  console.log(`Ladz Cup app running at http://localhost:${port}`);
});
