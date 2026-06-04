const app = document.querySelector("#app");
const tabs = [...document.querySelectorAll(".tab")];
const title = document.querySelector("#app-title");
const subtitle = document.querySelector("#app-subtitle");
const syncText = document.querySelector("#sync-text");
const syncDot = document.querySelector("#sync-dot");

const finishOptions = [
  ["", "Still alive"],
  ["round_of_32", "Round of 32"],
  ["round_of_16", "Round of 16"],
  ["quarter_final", "Quarter-final"],
  ["fourth_place", "4th place"],
  ["third_place", "3rd place"],
  ["runner_up", "Runner-up"],
  ["champion", "Champion"]
];

const teamCodes = {
  "algeria": "ALG",
  "argentina": "ARG",
  "australia": "AUS",
  "austria": "AUT",
  "belgium": "BEL",
  "bosnia-and-herzegovina": "BIH",
  "brazil": "BRA",
  "canada": "CAN",
  "cape-verde": "CPV",
  "colombia": "COL",
  "croatia": "CRO",
  "curacao": "CUW",
  "czechia": "CZE",
  "dr-congo": "COD",
  "ecuador": "ECU",
  "egypt": "EGY",
  "england": "ENG",
  "france": "FRA",
  "germany": "GER",
  "ghana": "GHA",
  "haiti": "HAI",
  "iran": "IRN",
  "iraq": "IRQ",
  "ivory-coast": "CIV",
  "japan": "JPN",
  "jordan": "JOR",
  "korea-republic": "KOR",
  "mexico": "MEX",
  "morocco": "MAR",
  "netherlands": "NED",
  "new-zealand": "NZL",
  "norway": "NOR",
  "panama": "PAN",
  "paraguay": "PAR",
  "portugal": "POR",
  "qatar": "QAT",
  "saudi-arabia": "KSA",
  "scotland": "SCO",
  "senegal": "SEN",
  "south-africa": "RSA",
  "spain": "ESP",
  "sweden": "SWE",
  "switzerland": "SUI",
  "tunisia": "TUN",
  "turkiye": "TUR",
  "usa": "USA",
  "uruguay": "URU",
  "uzbekistan": "UZB"
};

const flagStyles = {
  "algeria": "linear-gradient(90deg, #006633 0 50%, #fff 50% 100%)",
  "argentina": "linear-gradient(180deg, #74acdf 0 33%, #fff 33% 66%, #74acdf 66% 100%)",
  "australia": "linear-gradient(135deg, #012169 0 68%, #fff 68% 73%, #e4002b 73% 100%)",
  "austria": "linear-gradient(180deg, #ed2939 0 33%, #fff 33% 66%, #ed2939 66% 100%)",
  "belgium": "linear-gradient(90deg, #000 0 33%, #ffd90c 33% 66%, #ef3340 66% 100%)",
  "bosnia-and-herzegovina": "linear-gradient(135deg, #002f6c 0 62%, #f7d116 62% 100%)",
  "brazil": "radial-gradient(circle at 50% 50%, #002776 0 26%, transparent 27%), linear-gradient(135deg, transparent 32%, #ffdf00 32% 68%, transparent 68%), #009b3a",
  "canada": "linear-gradient(90deg, #d52b1e 0 28%, #fff 28% 72%, #d52b1e 72% 100%)",
  "cape-verde": "linear-gradient(180deg, #003893 0 48%, #fff 48% 54%, #cf2027 54% 61%, #fff 61% 67%, #003893 67% 100%)",
  "colombia": "linear-gradient(180deg, #fcd116 0 50%, #003893 50% 75%, #ce1126 75% 100%)",
  "croatia": "linear-gradient(180deg, #ff0000 0 33%, #fff 33% 66%, #171796 66% 100%)",
  "curacao": "linear-gradient(180deg, #002b7f 0 58%, #f9e814 58% 68%, #002b7f 68% 100%)",
  "czechia": "linear-gradient(180deg, #fff 0 50%, #d7141a 50% 100%)",
  "dr-congo": "linear-gradient(135deg, #007fff 0 42%, #f7d618 42% 50%, #ce1021 50% 58%, #f7d618 58% 66%, #007fff 66% 100%)",
  "ecuador": "linear-gradient(180deg, #ffdd00 0 50%, #034ea2 50% 75%, #ed1c24 75% 100%)",
  "egypt": "linear-gradient(180deg, #ce1126 0 33%, #fff 33% 66%, #000 66% 100%)",
  "england": "linear-gradient(90deg, transparent 0 42%, #c8102e 42% 58%, transparent 58% 100%), linear-gradient(180deg, #fff 0 42%, #c8102e 42% 58%, #fff 58% 100%)",
  "france": "linear-gradient(90deg, #0055a4 0 33%, #fff 33% 66%, #ef4135 66% 100%)",
  "germany": "linear-gradient(180deg, #000 0 33%, #dd0000 33% 66%, #ffce00 66% 100%)",
  "ghana": "linear-gradient(180deg, #ce1126 0 33%, #fcd116 33% 66%, #006b3f 66% 100%)",
  "haiti": "linear-gradient(180deg, #00209f 0 50%, #d21034 50% 100%)",
  "iran": "linear-gradient(180deg, #239f40 0 33%, #fff 33% 66%, #da0000 66% 100%)",
  "iraq": "linear-gradient(180deg, #ce1126 0 33%, #fff 33% 66%, #000 66% 100%)",
  "ivory-coast": "linear-gradient(90deg, #f77f00 0 33%, #fff 33% 66%, #009e60 66% 100%)",
  "japan": "radial-gradient(circle at 50% 50%, #bc002d 0 28%, transparent 29%), #fff",
  "jordan": "linear-gradient(180deg, #000 0 33%, #fff 33% 66%, #007a3d 66% 100%)",
  "korea-republic": "radial-gradient(circle at 50% 50%, #c60c30 0 18%, #003478 19% 30%, transparent 31%), #fff",
  "mexico": "linear-gradient(90deg, #006847 0 33%, #fff 33% 66%, #ce1126 66% 100%)",
  "morocco": "linear-gradient(135deg, #c1272d, #c1272d)",
  "netherlands": "linear-gradient(180deg, #ae1c28 0 33%, #fff 33% 66%, #21468b 66% 100%)",
  "new-zealand": "linear-gradient(135deg, #012169 0 70%, #cc142b 70% 100%)",
  "norway": "linear-gradient(90deg, transparent 0 28%, #fff 28% 36%, #00205b 36% 48%, #fff 48% 56%, transparent 56% 100%), linear-gradient(180deg, #ba0c2f 0 28%, #fff 28% 36%, #00205b 36% 48%, #fff 48% 56%, #ba0c2f 56% 100%)",
  "panama": "linear-gradient(90deg, #fff 0 50%, #d21034 50% 100%)",
  "paraguay": "linear-gradient(180deg, #d52b1e 0 33%, #fff 33% 66%, #0038a8 66% 100%)",
  "portugal": "linear-gradient(90deg, #006600 0 42%, #ff0000 42% 100%)",
  "qatar": "linear-gradient(90deg, #fff 0 25%, #8d1b3d 25% 100%)",
  "saudi-arabia": "linear-gradient(135deg, #006c35, #006c35)",
  "scotland": "linear-gradient(135deg, transparent 0 42%, #fff 42% 48%, #005eb8 48% 52%, #fff 52% 58%, transparent 58%), linear-gradient(45deg, #005eb8 0 42%, #fff 42% 48%, #005eb8 48% 52%, #fff 52% 58%, #005eb8 58% 100%)",
  "senegal": "linear-gradient(90deg, #00853f 0 33%, #fdef42 33% 66%, #e31b23 66% 100%)",
  "south-africa": "linear-gradient(135deg, #000 0 22%, #ffb612 22% 32%, #007a4d 32% 58%, #fff 58% 66%, #de3831 66% 100%)",
  "spain": "linear-gradient(180deg, #aa151b 0 25%, #f1bf00 25% 75%, #aa151b 75% 100%)",
  "sweden": "linear-gradient(90deg, transparent 0 30%, #fecc00 30% 43%, transparent 43% 100%), linear-gradient(180deg, #006aa7 0 40%, #fecc00 40% 55%, #006aa7 55% 100%)",
  "switzerland": "linear-gradient(90deg, transparent 0 40%, #fff 40% 60%, transparent 60% 100%), linear-gradient(180deg, #d52b1e 0 40%, #fff 40% 60%, #d52b1e 60% 100%)",
  "tunisia": "radial-gradient(circle at 50% 50%, #fff 0 30%, transparent 31%), #e70013",
  "turkiye": "radial-gradient(circle at 44% 50%, #fff 0 28%, transparent 29%), radial-gradient(circle at 50% 50%, #e30a17 0 24%, transparent 25%), #e30a17",
  "usa": "linear-gradient(180deg, #b22234 0 8%, #fff 8% 16%, #b22234 16% 24%, #fff 24% 32%, #3c3b6e 32% 60%, #fff 60% 68%, #b22234 68% 76%, #fff 76% 84%, #b22234 84% 100%)",
  "uruguay": "linear-gradient(180deg, #fff 0 12%, #0038a8 12% 24%, #fff 24% 36%, #0038a8 36% 48%, #fff 48% 60%, #0038a8 60% 72%, #fff 72% 84%, #0038a8 84% 100%)",
  "uzbekistan": "linear-gradient(180deg, #1eb6e8 0 32%, #fff 32% 38%, #ce1126 38% 44%, #fff 44% 68%, #009739 68% 100%)"
};

const lightFlagText = new Set([
  "austria",
  "canada",
  "england",
  "japan",
  "mexico",
  "switzerland",
  "tunisia"
]);

let state = null;
let currentView = "leaderboard";
let rosterPlayerId = localStorage.getItem("ladzCupRosterPlayer") || "";
let filters = {
  group: "all",
  owner: "all",
  fixtureRound: "all",
  rosterGroup: "all",
  rosterSearch: "",
  status: "all",
  search: ""
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function playerById(id) {
  return state.players.find((player) => player.id === id);
}

function teamById(id) {
  return state.teams.find((team) => team.id === id);
}

function fixtureSide(fixture, side) {
  const teamId = fixture[`${side}TeamId`];
  const team = teamById(teamId);
  if (team) return team;
  return {
    id: `${fixture.id}-${side}-placeholder`,
    name: fixture[`${side}Placeholder`] || "TBD",
    code: "TBD",
    placeholder: true,
    ownerId: null
  };
}

function fixtureTeams(fixture) {
  return [fixtureSide(fixture, "home"), fixtureSide(fixture, "away")];
}

function crest(team) {
  if (team?.placeholder) {
    return `<span class="crest" title="${escapeHtml(team.name)}">${escapeHtml(team.code || "TBD")}</span>`;
  }
  const style = [
    `--flag:${flagStyles[team?.id] || "linear-gradient(135deg, var(--grass), #1f9a7b 52%, var(--gold))"}`,
    lightFlagText.has(team?.id) ? "--flag-ink:#182033" : ""
  ]
    .filter(Boolean)
    .join(";");
  return `<span class="crest" style="${style}" title="${escapeHtml(team?.name)}">${teamCodes[team?.id] || "TBD"}</span>`;
}

function teamCell(team) {
  if (!team) return `<span class="muted">TBD</span>`;
  return `<span class="team-cell ${team.placeholder ? "placeholder-team" : ""}">${crest(team)}<span>${escapeHtml(team.name)}</span></span>`;
}

function playerCell(player) {
  if (!player) return `<span class="muted">Unowned</span>`;
  return `<span class="player-cell"><span class="player-dot" style="background:${player.color}"></span>${escapeHtml(player.name)}</span>`;
}

function statusPill(status) {
  const classes = {
    scheduled: "pill",
    live: "pill warn",
    completed: "pill good",
    postponed: "pill danger"
  };
  return `<span class="${classes[status] || "pill"}">${escapeHtml(status)}</span>`;
}

function panel(titleText, body, actions = "") {
  return `
    <section class="panel">
      <div class="panel-header">
        <h2>${escapeHtml(titleText)}</h2>
        ${actions}
      </div>
      ${body}
    </section>
  `;
}

function table(headers, rows) {
  if (!rows.length) {
    return document.querySelector("#empty-state").innerHTML;
  }
  return `
    <div class="table-wrap">
      <table>
        <thead><tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead>
        <tbody>${rows.join("")}</tbody>
      </table>
    </div>
  `;
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      "content-type": "application/json",
      ...(options.headers || {})
    }
  });
  const body = await response.json();
  if (!response.ok) throw new Error(body.error || "Request failed");
  if (body.state) {
    if (body.result) body.state.actionResult = body.result;
    return body.state;
  }
  return body.state || body;
}

async function loadState() {
  try {
    state = await api("/api/state");
    if (!rosterPlayerId || !state.players.some((player) => player.id === rosterPlayerId)) {
      rosterPlayerId = state.players[0]?.id || "";
    }
    title.textContent = state.tournament.name;
    subtitle.textContent = `${state.tournament.competitionName} ${state.tournament.year}`;
    syncText.textContent = `Updated ${new Date(state.updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    syncDot.classList.remove("is-error");
    render();
  } catch (error) {
    syncText.textContent = error.message;
    syncDot.classList.add("is-error");
  }
}

function render() {
  tabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.view === currentView));
  const views = {
    leaderboard: renderLeaderboard,
    draft: renderDraft,
    rosters: renderRosters,
    results: renderResults,
    players: renderPlayers,
    teams: renderTeams,
    fixtures: renderFixtures,
    admin: renderAdmin
  };
  app.innerHTML = views[currentView]();
  bindViewEvents();
}

function renderStats() {
  const leader = state.derived.leaderboard[0];
  const completed = state.fixtures.filter((fixture) => fixture.status === "completed").length;
  const live = state.fixtures.filter((fixture) => fixture.status === "live").length;
  const next = state.fixtures
    .filter((fixture) => fixture.status === "scheduled")
    .sort((a, b) => new Date(a.kickoff) - new Date(b.kickoff))[0];

  return `
    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-label">Leader</div>
        <div class="stat-value">${leader ? escapeHtml(leader.name) : "-"}</div>
        <div class="stat-note">${leader ? `${leader.totalPoints} pts` : "No scores"}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Completed</div>
        <div class="stat-value">${completed}</div>
        <div class="stat-note">${state.fixtures.length} fixtures loaded</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Live</div>
        <div class="stat-value">${live}</div>
        <div class="stat-note">${state.tournament.provider}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Next</div>
        <div class="stat-value">${next ? `Group ${next.group}` : "-"}</div>
        <div class="stat-note">${next ? formatDate(next.kickoff) : "All fixtures complete"}</div>
      </div>
    </div>
  `;
}

function renderLeaderboard() {
  const rows = state.derived.leaderboard.map((row) => `
    <tr>
      <td><span class="rank">${row.rank}</span></td>
      <td>${playerCell(row)}</td>
      <td><strong>${row.totalPoints}</strong></td>
      <td>${row.groupPoints}</td>
      <td>${row.knockoutPoints}</td>
      <td>${row.teamsAlive}/${row.teamCount}</td>
      <td>${row.possiblePoints}</td>
    </tr>
  `);

  const events = state.derived.scoreEvents
    .slice()
    .reverse()
    .slice(0, 8)
    .map((event) => {
      const team = teamById(event.teamId);
      const player = playerById(event.playerId);
      return `
        <tr>
          <td>${teamCell(team)}</td>
          <td>${playerCell(player)}</td>
          <td>${escapeHtml(event.label)}</td>
          <td><strong>${event.points}</strong></td>
        </tr>
      `;
    });

  const groupTables = Object.entries(state.derived.standings)
    .map(([group, standings]) => `
      <div class="player-card">
        <div class="row-between">
          <h3>Group ${group}</h3>
          <span class="pill">${standings.filter((row) => row.played).length ? "Active" : "Ready"}</span>
        </div>
        ${table(["Team", "P", "GD", "Pts"], standings.map((row) => `
          <tr>
            <td>${teamCell(teamById(row.teamId))}</td>
            <td>${row.played}</td>
            <td>${row.goalDifference}</td>
            <td><strong>${row.points}</strong></td>
          </tr>
        `))}
      </div>
    `)
    .join("");

  return `
    <div class="view-stack">
      ${renderStats()}
      ${panel("Leaderboard", table(["Rank", "Player", "Total", "Group", "Knockout", "Alive", "Max"], rows))}
      <div class="grid-2">
        ${panel("Score Events", table(["Team", "Player", "Event", "Pts"], events))}
        ${panel("Scoring", scoringSummary())}
      </div>
      ${panel("Group Tables", `<div class="cards-grid">${groupTables}</div>`)}
    </div>
  `;
}

function scoringSummary() {
  const awards = state.scoringRules.knockoutAwards;
  return `
    <div class="team-list">
      <span class="pill good">Win ${state.scoringRules.groupWin}</span>
      <span class="pill warn">Draw ${state.scoringRules.groupDraw}</span>
      ${Object.entries(awards)
        .map(([key, points]) => `<span class="pill">${key.replaceAll("_", " ")} ${points}</span>`)
        .join("")}
    </div>
  `;
}

function fixtureRoundOptions() {
  const rounds = [...new Set(state.fixtures.map((fixture) => fixture.round))];
  return [["all", "All rounds"], ...rounds.map((round) => [round, round])];
}

function teamSelectOptions(selectedTeamId, placeholderLabel = "No team yet") {
  return [
    ["", placeholderLabel],
    ...state.teams
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((team) => [team.id, team.name])
  ].map(([value, label]) => `<option value="${value}" ${String(value) === String(selectedTeamId || "") ? "selected" : ""}>${escapeHtml(label)}</option>`).join("");
}

function fixtureSideEditor(fixture, side) {
  const entity = fixtureSide(fixture, side);
  const teamId = fixture[`${side}TeamId`] || "";
  if (fixture.stage === "group") {
    return teamCell(entity);
  }

  return `
    <div class="fixture-side">
      ${teamCell(entity)}
      <select class="fixture-team-select ${side}-team-select" aria-label="${side} team">
        ${teamSelectOptions(teamId, fixture[`${side}Placeholder`] || "No team yet")}
      </select>
    </div>
  `;
}

function fixtureLabel(fixture) {
  const [home, away] = fixtureTeams(fixture);
  return `${fixture.round}: ${home.name} v ${away.name}`;
}

function renderResults() {
  const visibleFixtures = filterFixtures().sort((a, b) => new Date(a.kickoff) - new Date(b.kickoff));
  const controls = `
    <div class="toolbar">
      ${select("fixture-round-filter", fixtureRoundOptions(), filters.fixtureRound)}
      ${select("status-filter", [["all", "All status"], ["scheduled", "Scheduled"], ["live", "Live"], ["completed", "Completed"], ["postponed", "Postponed"]], filters.status)}
      ${select("owner-filter", [["all", "All owners"], ["none", "Unowned"], ...state.players.map((player) => [player.id, player.name])], filters.owner)}
      <button id="save-visible-results" class="btn primary">Save Visible</button>
    </div>
    <div id="results-message" class="message">Update scores, set the status, then save one row or all visible rows.</div>
  `;
  const rows = visibleFixtures.map((fixture) => {
    const [home, away] = fixtureTeams(fixture);
    return `
      <tr data-fixture-row="${fixture.id}">
        <td>
          <strong>${escapeHtml(fixture.round)}</strong>
          <div class="muted">${formatDate(fixture.kickoff)}</div>
        </td>
        <td>${fixtureSideEditor(fixture, "home")}</td>
        <td>
          <div class="result-score">
            <input class="mini-input result-home" type="number" value="${fixture.homeScore ?? ""}" aria-label="${escapeHtml(home.name)} score" />
            <span>-</span>
            <input class="mini-input result-away" type="number" value="${fixture.awayScore ?? ""}" aria-label="${escapeHtml(away.name)} score" />
          </div>
        </td>
        <td>${fixtureSideEditor(fixture, "away")}</td>
        <td>${select(`result-status-${fixture.id}`, [["scheduled", "Scheduled"], ["live", "Live"], ["completed", "Completed"], ["postponed", "Postponed"]], fixture.status)}</td>
        <td>
          <div class="result-actions">
            <button class="btn save-result-row" data-fixture-id="${fixture.id}">Save</button>
            <button class="btn ghost reset-result-row" data-fixture-id="${fixture.id}">Reset</button>
          </div>
        </td>
      </tr>
    `;
  });

  return `
    <div class="view-stack">
      ${panel("Manual Results Entry", `
        <div class="entry-help">
          <div class="entry-step"><strong>1. Filter</strong><span class="muted">Use group, owner, or status to narrow the fixture list.</span></div>
          <div class="entry-step"><strong>2. Enter scores</strong><span class="muted">Set the match to Completed when the result is final.</span></div>
          <div class="entry-step"><strong>3. Save</strong><span class="muted">The leaderboard recalculates immediately after saving.</span></div>
        </div>
      `)}
      ${panel("Fixtures To Update", `${controls}${table(["Match", "Home", "Score", "Away", "Status", ""], rows)}`)}
    </div>
  `;
}

function renderDraft() {
  const pickedIds = new Set(state.draftPicks.map((pick) => pick.teamId).filter(Boolean));
  const rows = state.draftPicks.map((pick) => {
    const player = playerById(pick.ownerId);
    const team = teamById(pick.teamId);
    return `
      <tr>
        <td>${pick.round}</td>
        <td><strong>${pick.pick}</strong></td>
        <td>${playerCell(player)}</td>
        <td>${team ? teamCell(team) : `<span class="pill warn">Pending</span>`}</td>
        <td>${team?.group || "-"}</td>
        <td>${team?.rank || "-"}</td>
        <td>${team?.odds ? `+${team.odds}` : "-"}</td>
      </tr>
    `;
  });
  const availableRows = state.teams
    .slice()
    .sort((a, b) => (a.rank || 999) - (b.rank || 999))
    .map((team) => `
      <tr>
        <td>${team.rank || "-"}</td>
        <td>${teamCell(team)}</td>
        <td>Group ${team.group}</td>
        <td>${team.odds ? `+${team.odds}` : "-"}</td>
        <td>${pickedIds.has(team.id) ? playerCell(playerById(team.ownerId)) : `<span class="pill">Available</span>`}</td>
      </tr>
    `);

  return `
    <div class="view-stack">
      ${panel("Draft Board", table(["Round", "Pick", "Player", "Team", "Group", "Rank", "Odds"], rows))}
      ${panel("Pre-Draft Ranking", table(["Rank", "Team", "Group", "Odds", "Status"], availableRows))}
    </div>
  `;
}

function renderRosters() {
  const selectedPlayer = playerById(rosterPlayerId) || state.players[0];
  const rosterTeams = state.teams
    .filter((team) => team.ownerId === selectedPlayer?.id)
    .sort((a, b) => (a.rank || 999) - (b.rank || 999));
  const filteredTeams = state.teams
    .filter((team) => {
      if (filters.rosterGroup !== "all" && team.group !== filters.rosterGroup) return false;
      if (filters.rosterSearch && !team.name.toLowerCase().includes(filters.rosterSearch.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => (a.rank || 999) - (b.rank || 999));

  const rosterCards = rosterTeams
    .map((team) => `
      <div class="roster-chip">
        ${teamCell(team)}
        <button class="tiny-btn roster-action" data-team-id="${team.id}" data-owner-id="">Remove</button>
      </div>
    `)
    .join("");

  const rows = filteredTeams.map((team) => {
    const owner = playerById(team.ownerId);
    const selectedOwnsTeam = team.ownerId === selectedPlayer?.id;
    const actionLabel = selectedOwnsTeam ? "Remove" : team.ownerId ? `Move to ${selectedPlayer.name}` : `Add to ${selectedPlayer.name}`;
    const actionOwnerId = selectedOwnsTeam ? "" : selectedPlayer.id;
    return `
      <tr>
        <td>${teamCell(team)}</td>
        <td>Group ${team.group}</td>
        <td>${team.rank || "-"}</td>
        <td>${team.odds ? `+${team.odds}` : "-"}</td>
        <td>${owner ? playerCell(owner) : `<span class="pill">Available</span>`}</td>
        <td><button class="btn roster-action" data-team-id="${team.id}" data-owner-id="${actionOwnerId}">${escapeHtml(actionLabel)}</button></td>
      </tr>
    `;
  });

  return `
    <div class="view-stack">
      ${panel("Build Rosters", `
        <div class="entry-help">
          <div class="entry-step"><strong>1. Pick a player</strong><span class="muted">Choose whose roster you are building.</span></div>
          <div class="entry-step"><strong>2. Add countries</strong><span class="muted">Use Add or Move on any country row.</span></div>
          <div class="entry-step"><strong>3. Check totals</strong><span class="muted">The leaderboard updates as rosters change.</span></div>
        </div>
      `)}
      ${panel("Selected Roster", `
        <div class="roster-summary">
          <div class="roster-target">
            <label>Player${select("roster-player", state.players.map((player) => [player.id, player.name]), selectedPlayer?.id)}</label>
            <div class="stat-card">
              <div class="stat-label">Roster Size</div>
              <div class="stat-value">${rosterTeams.length}</div>
              <div class="stat-note">${selectedPlayer?.name || "Player"} currently owns ${rosterTeams.length} countries</div>
            </div>
          </div>
          <div class="roster-teams">
            ${rosterCards || `<div class="empty"><strong>No teams selected</strong></div>`}
          </div>
        </div>
      `)}
      ${panel("Country Picker", `
        <div class="toolbar">
          ${select("roster-group-filter", [["all", "All groups"], ...Object.keys(state.derived.standings).map((group) => [group, `Group ${group}`])], filters.rosterGroup)}
          <input id="roster-search" placeholder="Search countries" value="${escapeHtml(filters.rosterSearch)}" />
        </div>
        ${table(["Country", "Group", "Rank", "Odds", "Current Owner", ""], rows)}
      `)}
    </div>
  `;
}

function renderPlayers() {
  const cards = state.derived.leaderboard
    .map((row) => {
      const teams = state.teams.filter((team) => team.ownerId === row.playerId);
      return `
        <article class="player-card">
          <div class="row-between">
            <h3>${playerCell(row)}</h3>
            <span class="rank">${row.rank}</span>
          </div>
          <div class="stat-value">${row.totalPoints}</div>
          <div class="muted">${row.groupPoints} group + ${row.knockoutPoints} knockout</div>
          <div class="team-list">
            ${teams.map((team) => `<span class="pill">${team.name}</span>`).join("") || `<span class="muted">No teams</span>`}
          </div>
        </article>
      `;
    })
    .join("");

  const rows = state.teams
    .filter((team) => team.ownerId)
    .sort((a, b) => a.ownerId.localeCompare(b.ownerId) || (a.rank || 99) - (b.rank || 99))
    .map((team) => {
      const score = state.derived.teamScores[team.id];
      const owner = playerById(team.ownerId);
      const fixtures = state.fixtures.filter(
        (fixture) => fixture.homeTeamId === team.id || fixture.awayTeamId === team.id
      );
      return `
        <tr>
          <td>${playerCell(owner)}</td>
          <td>${teamCell(team)}</td>
          <td>Group ${team.group}</td>
          <td>${score.groupPoints}</td>
          <td>${score.knockoutPoints}</td>
          <td><strong>${score.totalPoints}</strong></td>
          <td>${team.finish ? finishOptions.find(([value]) => value === team.finish)?.[1] : "Alive"}</td>
          <td>${fixtures.filter((fixture) => fixture.status === "completed").length}/${fixtures.length}</td>
        </tr>
      `;
    });

  return `
    <div class="view-stack">
      <div class="cards-grid">${cards}</div>
      ${panel("Player Teams", table(["Player", "Team", "Group", "Group Pts", "Knockout", "Total", "Status", "Played"], rows))}
    </div>
  `;
}

function filterTeams() {
  const query = filters.search.toLowerCase();
  return state.teams.filter((team) => {
    if (filters.group !== "all" && team.group !== filters.group) return false;
    if (filters.owner !== "all" && (team.ownerId || "none") !== filters.owner) return false;
    if (query && !team.name.toLowerCase().includes(query)) return false;
    return true;
  });
}

function renderTeams() {
  const controls = `
    <div class="toolbar">
      ${select("group-filter", ["all", ...Object.keys(state.derived.standings)].map((group) => [group, group === "all" ? "All groups" : `Group ${group}`]), filters.group)}
      ${select("owner-filter", [["all", "All owners"], ["none", "Unowned"], ...state.players.map((player) => [player.id, player.name])], filters.owner)}
      <input id="team-search" placeholder="Search teams" value="${escapeHtml(filters.search)}" />
    </div>
  `;
  const rows = filterTeams()
    .sort((a, b) => a.group.localeCompare(b.group) || (a.rank || 99) - (b.rank || 99))
    .map((team) => {
      const owner = playerById(team.ownerId);
      const score = state.derived.teamScores[team.id];
      return `
        <tr>
          <td>${teamCell(team)}</td>
          <td>Group ${team.group}</td>
          <td>${owner ? playerCell(owner) : `<span class="muted">Unowned</span>`}</td>
          <td>${team.rank || "-"}</td>
          <td>${team.odds ? `+${team.odds}` : "-"}</td>
          <td>${score.groupPoints}</td>
          <td>${score.knockoutPoints}</td>
          <td><strong>${score.totalPoints}</strong></td>
          <td>${team.finish ? finishOptions.find(([value]) => value === team.finish)?.[1] : "Alive"}</td>
        </tr>
      `;
    });

  return `
    <div class="view-stack">
      ${panel("Teams", `${controls}${table(["Team", "Group", "Owner", "Rank", "Odds", "Group", "KO", "Total", "Status"], rows)}`)}
    </div>
  `;
}

function filterFixtures() {
  return state.fixtures.filter((fixture) => {
    const [home, away] = fixtureTeams(fixture);
    if (filters.fixtureRound !== "all" && fixture.round !== filters.fixtureRound) return false;
    if (filters.status !== "all" && fixture.status !== filters.status) return false;
    if (filters.owner !== "all") {
      const ownerIds = [home?.ownerId || "none", away?.ownerId || "none"];
      if (!ownerIds.includes(filters.owner)) return false;
    }
    return true;
  });
}

function renderFixtures() {
  const controls = `
    <div class="toolbar">
      ${select("fixture-round-filter", fixtureRoundOptions(), filters.fixtureRound)}
      ${select("status-filter", [["all", "All status"], ["scheduled", "Scheduled"], ["live", "Live"], ["completed", "Completed"], ["postponed", "Postponed"]], filters.status)}
      ${select("owner-filter", [["all", "All owners"], ["none", "Unowned"], ...state.players.map((player) => [player.id, player.name])], filters.owner)}
    </div>
  `;
  const rows = filterFixtures()
    .sort((a, b) => new Date(a.kickoff) - new Date(b.kickoff))
    .map((fixture) => {
      const [home, away] = fixtureTeams(fixture);
      const result = fixture.status === "completed" || fixture.status === "live"
        ? `${fixture.homeScore ?? "-"} - ${fixture.awayScore ?? "-"}`
        : "vs";
      return `
        <tr>
          <td>${formatDate(fixture.kickoff)}</td>
          <td>${escapeHtml(fixture.round)}</td>
          <td>${teamCell(home)}</td>
          <td><strong>${result}</strong></td>
          <td>${teamCell(away)}</td>
          <td>${playerCell(playerById(home?.ownerId))}</td>
          <td>${playerCell(playerById(away?.ownerId))}</td>
          <td>${statusPill(fixture.status)}</td>
        </tr>
      `;
    });
  return `
    <div class="view-stack">
      ${panel("Fixtures", `${controls}${table(["Kickoff", "Round", "Home", "Score", "Away", "Home Owner", "Away Owner", "Status"], rows)}`)}
    </div>
  `;
}

function select(id, options, value) {
  return `
    <select id="${id}">
      ${options.map(([optionValue, label]) => `<option value="${optionValue}" ${String(optionValue) === String(value) ? "selected" : ""}>${escapeHtml(label)}</option>`).join("")}
    </select>
  `;
}

function renderAdmin() {
  const rules = state.scoringRules;
  const selectedFixtureId = localStorage.getItem("ladzCupFixtureId") || state.fixtures[0]?.id;
  const selectedFixture = state.fixtures.find((fixture) => fixture.id === selectedFixtureId) || state.fixtures[0];
  const [home, away] = selectedFixture ? fixtureTeams(selectedFixture) : [];

  return `
    <div class="view-stack">
      ${panel("Tournament", `
        <div class="form-grid">
          <label>Name<input id="tournament-name" value="${escapeHtml(state.tournament.name)}" /></label>
          <label>Competition<input id="competition-name" value="${escapeHtml(state.tournament.competitionName)}" /></label>
          <label>Year<input id="tournament-year" type="number" value="${state.tournament.year}" /></label>
          <label>Provider${select("provider", [["manual", "Manual"], ["sportmonks", "Sportmonks"], ["api-football", "API-Football"], ["sportradar", "Sportradar"]], state.tournament.provider)}</label>
        </div>
        <div class="toolbar">
          <button id="save-tournament" class="btn primary">Save</button>
          <button id="sync-provider" class="btn">Sync</button>
          <button id="clone-season" class="btn">New Season</button>
          <button id="demo-results" class="btn warn">Demo Results</button>
        </div>
        <div id="admin-message" class="message">Setup changes are editable from this screen.</div>
      `)}
      ${panel("Scoring Rules", `
        <div class="form-grid">
          <label>Group win<input id="group-win" type="number" value="${rules.groupWin}" /></label>
          <label>Group draw<input id="group-draw" type="number" value="${rules.groupDraw}" /></label>
          <label>Group loss<input id="group-loss" type="number" value="${rules.groupLoss}" /></label>
          ${Object.entries(rules.knockoutAwards)
            .map(([key, points]) => `<label>${key.replaceAll("_", " ")}<input class="award-input" data-award="${key}" type="number" value="${points}" /></label>`)
            .join("")}
        </div>
        <div class="toolbar"><button id="save-rules" class="btn primary">Save Rules</button></div>
      `)}
      ${panel("Manual Result", `
        <div class="form-grid">
          <label>Fixture${select("fixture-select", state.fixtures.map((fixture) => {
            return [fixture.id, fixtureLabel(fixture)];
          }), selectedFixture?.id)}</label>
          <label>Status${select("fixture-status", [["scheduled", "Scheduled"], ["live", "Live"], ["completed", "Completed"], ["postponed", "Postponed"]], selectedFixture?.status)}</label>
          <label>Home team<select id="admin-home-team">${teamSelectOptions(selectedFixture?.homeTeamId, home?.name || "No team yet")}</select></label>
          <label>Away team<select id="admin-away-team">${teamSelectOptions(selectedFixture?.awayTeamId, away?.name || "No team yet")}</select></label>
          <label>${home?.name || "Home"}<input id="home-score" type="number" value="${selectedFixture?.homeScore ?? ""}" /></label>
          <label>${away?.name || "Away"}<input id="away-score" type="number" value="${selectedFixture?.awayScore ?? ""}" /></label>
        </div>
        <div class="toolbar"><button id="save-result" class="btn primary">Save Result</button></div>
      `)}
      ${panel("Team Ownership And Finish", renderAdminTeams())}
      ${panel("Import / Export", `
        <div class="toolbar">
          <button id="export-json" class="btn">Export JSON</button>
          <button id="import-json" class="btn primary">Import JSON</button>
        </div>
        <textarea id="json-box" spellcheck="false"></textarea>
      `)}
    </div>
  `;
}

function renderAdminTeams() {
  const rows = state.teams
    .slice()
    .sort((a, b) => a.group.localeCompare(b.group) || a.name.localeCompare(b.name))
    .map((team) => `
      <tr>
        <td>${teamCell(team)}</td>
        <td>Group ${team.group}</td>
        <td>${select(`owner-${team.id}`, [["", "Unowned"], ...state.players.map((player) => [player.id, player.name])], team.ownerId || "")}</td>
        <td>${select(`finish-${team.id}`, finishOptions, team.finish || "")}</td>
        <td><button class="btn save-team" data-team-id="${team.id}">Save</button></td>
      </tr>
    `);
  return table(["Team", "Group", "Owner", "Finish", ""], rows);
}

function bindViewEvents() {
  document.querySelector("#group-filter")?.addEventListener("change", (event) => {
    filters.group = event.target.value;
    render();
  });
  document.querySelector("#fixture-round-filter")?.addEventListener("change", (event) => {
    filters.fixtureRound = event.target.value;
    render();
  });
  document.querySelector("#status-filter")?.addEventListener("change", (event) => {
    filters.status = event.target.value;
    render();
  });
  document.querySelector("#owner-filter")?.addEventListener("change", (event) => {
    filters.owner = event.target.value;
    render();
  });
  document.querySelector("#team-search")?.addEventListener("input", (event) => {
    filters.search = event.target.value;
    render();
  });
  document.querySelector("#roster-player")?.addEventListener("change", (event) => {
    rosterPlayerId = event.target.value;
    localStorage.setItem("ladzCupRosterPlayer", rosterPlayerId);
    render();
  });
  document.querySelector("#roster-group-filter")?.addEventListener("change", (event) => {
    filters.rosterGroup = event.target.value;
    render();
  });
  document.querySelector("#roster-search")?.addEventListener("input", (event) => {
    filters.rosterSearch = event.target.value;
    render();
  });
  document.querySelector("#save-tournament")?.addEventListener("click", saveTournament);
  document.querySelector("#sync-provider")?.addEventListener("click", syncProvider);
  document.querySelector("#clone-season")?.addEventListener("click", cloneSeason);
  document.querySelector("#demo-results")?.addEventListener("click", demoResults);
  document.querySelector("#save-rules")?.addEventListener("click", saveRules);
  document.querySelector("#fixture-select")?.addEventListener("change", (event) => {
    localStorage.setItem("ladzCupFixtureId", event.target.value);
    render();
  });
  document.querySelector("#save-result")?.addEventListener("click", saveResult);
  document.querySelector("#save-visible-results")?.addEventListener("click", saveVisibleResults);
  document.querySelector("#export-json")?.addEventListener("click", exportJson);
  document.querySelector("#import-json")?.addEventListener("click", importJson);
  document.querySelectorAll(".save-team").forEach((button) => {
    button.addEventListener("click", () => saveTeam(button.dataset.teamId));
  });
  document.querySelectorAll(".save-result-row").forEach((button) => {
    button.addEventListener("click", () => saveResultRow(button.dataset.fixtureId));
  });
  document.querySelectorAll(".reset-result-row").forEach((button) => {
    button.addEventListener("click", () => resetResultRow(button.dataset.fixtureId));
  });
  document.querySelectorAll(".roster-action").forEach((button) => {
    button.addEventListener("click", () => assignTeamOwner(button.dataset.teamId, button.dataset.ownerId));
  });
}

function setAdminMessage(message, error = false) {
  const messageBox = document.querySelector("#admin-message");
  if (!messageBox) return;
  messageBox.textContent = message;
  messageBox.classList.toggle("error", error);
}

function setResultsMessage(message, error = false) {
  const messageBox = document.querySelector("#results-message");
  if (!messageBox) return;
  messageBox.textContent = message;
  messageBox.classList.toggle("error", error);
}

async function runAdminAction(action) {
  try {
    const result = await action();
    if (result?.derived) state = result;
    render();
    return result;
  } catch (error) {
    setAdminMessage(error.message, true);
    return null;
  }
}

async function saveTournament() {
  await runAdminAction(() =>
    api("/api/tournament", {
      method: "PATCH",
      body: JSON.stringify({
        name: document.querySelector("#tournament-name").value,
        competitionName: document.querySelector("#competition-name").value,
        year: document.querySelector("#tournament-year").value,
        provider: document.querySelector("#provider").value
      })
    })
  );
}

async function syncProvider() {
  const result = await runAdminAction(() => api("/api/sync", { method: "POST", body: "{}" }));
  if (result?.actionResult) setAdminMessage(result.actionResult.message);
}

async function cloneSeason() {
  const name = document.querySelector("#tournament-name").value;
  const year = document.querySelector("#tournament-year").value;
  await runAdminAction(() =>
    api("/api/season/clone", {
      method: "POST",
      body: JSON.stringify({ name, year })
    })
  );
}

async function demoResults() {
  await runAdminAction(() => api("/api/demo", { method: "POST", body: "{}" }));
}

async function saveRules() {
  const knockoutAwards = {};
  document.querySelectorAll(".award-input").forEach((input) => {
    knockoutAwards[input.dataset.award] = Number(input.value);
  });
  await runAdminAction(() =>
    api("/api/scoring-rules", {
      method: "PATCH",
      body: JSON.stringify({
        groupWin: Number(document.querySelector("#group-win").value),
        groupDraw: Number(document.querySelector("#group-draw").value),
        groupLoss: Number(document.querySelector("#group-loss").value),
        knockoutAwards
      })
    })
  );
}

async function saveResult() {
  const fixtureId = document.querySelector("#fixture-select").value;
  await runAdminAction(() =>
    api(`/api/fixtures/${encodeURIComponent(fixtureId)}`, {
      method: "PATCH",
      body: JSON.stringify({
        status: document.querySelector("#fixture-status").value,
        homeTeamId: document.querySelector("#admin-home-team").value,
        awayTeamId: document.querySelector("#admin-away-team").value,
        homeScore: document.querySelector("#home-score").value,
        awayScore: document.querySelector("#away-score").value
      })
    })
  );
}

function readResultRow(fixtureId) {
  const row = document.querySelector(`[data-fixture-row="${CSS.escape(fixtureId)}"]`);
  const homeTeamSelect = row.querySelector(".home-team-select");
  const awayTeamSelect = row.querySelector(".away-team-select");
  return {
    id: fixtureId,
    status: row.querySelector(`#result-status-${CSS.escape(fixtureId)}`).value,
    ...(homeTeamSelect ? { homeTeamId: homeTeamSelect.value } : {}),
    ...(awayTeamSelect ? { awayTeamId: awayTeamSelect.value } : {}),
    homeScore: row.querySelector(".result-home").value,
    awayScore: row.querySelector(".result-away").value
  };
}

async function saveResultRow(fixtureId) {
  try {
    const result = readResultRow(fixtureId);
    state = await api(`/api/fixtures/${encodeURIComponent(fixtureId)}`, {
      method: "PATCH",
      body: JSON.stringify(result)
    });
    render();
  } catch (error) {
    setResultsMessage(error.message, true);
  }
}

async function resetResultRow(fixtureId) {
  try {
    state = await api(`/api/fixtures/${encodeURIComponent(fixtureId)}`, {
      method: "PATCH",
      body: JSON.stringify({
        status: "scheduled",
        homeScore: null,
        awayScore: null
      })
    });
    render();
  } catch (error) {
    setResultsMessage(error.message, true);
  }
}

async function saveVisibleResults() {
  try {
    const fixtures = [...document.querySelectorAll("[data-fixture-row]")].map((row) =>
      readResultRow(row.dataset.fixtureRow)
    );
    state = await api("/api/fixtures", {
      method: "PATCH",
      body: JSON.stringify({ fixtures })
    });
    render();
  } catch (error) {
    setResultsMessage(error.message, true);
  }
}

async function assignTeamOwner(teamId, ownerId) {
  state = await api(`/api/teams/${encodeURIComponent(teamId)}`, {
    method: "PATCH",
    body: JSON.stringify({
      ownerId,
      finish: teamById(teamId)?.finish || ""
    })
  });
  render();
}

async function saveTeam(teamId) {
  await runAdminAction(() =>
    api(`/api/teams/${encodeURIComponent(teamId)}`, {
      method: "PATCH",
      body: JSON.stringify({
        ownerId: document.querySelector(`#owner-${CSS.escape(teamId)}`).value,
        finish: document.querySelector(`#finish-${CSS.escape(teamId)}`).value
      })
    })
  );
}

async function exportJson() {
  const exported = await api("/api/export");
  document.querySelector("#json-box").value = JSON.stringify(exported, null, 2);
}

async function importJson() {
  await runAdminAction(() =>
    api("/api/import", {
      method: "POST",
      body: document.querySelector("#json-box").value
    })
  );
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    currentView = tab.dataset.view;
    render();
  });
});

loadState();
setInterval(loadState, 30000);
