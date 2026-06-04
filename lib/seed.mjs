const sheetUrl =
  "https://docs.google.com/spreadsheets/d/1BCL46MquEhpbB3j8y7fYVY1yTAO7A5Tt1-iZeCkk0qU/edit?gid=3#gid=3";

export const players = [
  { id: "sam", name: "Sam", color: "#2563eb" },
  { id: "cory", name: "Cory", color: "#16a34a" },
  { id: "marc", name: "Marc", color: "#dc2626" },
  { id: "ed", name: "Ed", color: "#9333ea" },
  { id: "james", name: "James", color: "#d97706" }
];

export const groups = {
  A: ["Mexico", "South Africa", "Korea Republic", "Czechia"],
  B: ["Canada", "Bosnia & Herzegovina", "Qatar", "Switzerland"],
  C: ["Brazil", "Morocco", "Haiti", "Scotland"],
  D: ["USA", "Paraguay", "Australia", "Turkiye"],
  E: ["Germany", "Curacao", "Ivory Coast", "Ecuador"],
  F: ["Netherlands", "Japan", "Sweden", "Tunisia"],
  G: ["Belgium", "Egypt", "Iran", "New Zealand"],
  H: ["Spain", "Cape Verde", "Saudi Arabia", "Uruguay"],
  I: ["France", "Senegal", "Iraq", "Norway"],
  J: ["Argentina", "Algeria", "Austria", "Jordan"],
  K: ["Portugal", "DR Congo", "Uzbekistan", "Colombia"],
  L: ["England", "Croatia", "Ghana", "Panama"]
};

export const preDraftRankings = [
  ["Spain", "H", 460],
  ["France", "I", 460],
  ["England", "L", 650],
  ["Brazil", "C", 800],
  ["Portugal", "K", 1000],
  ["Argentina", "J", 1000],
  ["Germany", "E", 1300],
  ["Netherlands", "F", 1700],
  ["Belgium", "G", 2200],
  ["Norway", "I", 3300],
  ["Colombia", "K", 4000],
  ["Japan", "F", 4500],
  ["USA", "D", 5500],
  ["Mexico", "A", 6000],
  ["Morocco", "C", 6000],
  ["Uruguay", "H", 6000],
  ["Switzerland", "B", 7500],
  ["Croatia", "L", 8000],
  ["Turkiye", "D", 8000],
  ["Ecuador", "E", 8000],
  ["Austria", "J", 10000],
  ["Senegal", "I", 15000],
  ["Sweden", "F", 17500],
  ["Ivory Coast", "E", 17500],
  ["Scotland", "C", 22500],
  ["Bosnia & Herzegovina", "B", 22500],
  ["Canada", "B", 25000],
  ["Paraguay", "D", 25000],
  ["Algeria", "J", 30000],
  ["Ghana", "L", 35000],
  ["Egypt", "G", 40000],
  ["Korea Republic", "A", 60000],
  ["Czechia", "A", 75000],
  ["Iran", "G", 75000],
  ["Australia", "D", 200000],
  ["DR Congo", "K", 200000],
  ["Cape Verde", "H", 250000],
  ["Uzbekistan", "K", 250000],
  ["Tunisia", "F", 250000],
  ["Haiti", "C", 250000],
  ["Panama", "L", 250000],
  ["Curacao", "E", 250000],
  ["Jordan", "J", 250000],
  ["Saudi Arabia", "H", 250000],
  ["Iraq", "I", 250000],
  ["Qatar", "B", 250000],
  ["South Africa", "A", 250000],
  ["New Zealand", "G", 250000]
];

const selectedOwners = {
  Spain: "sam",
  Netherlands: "cory",
  Belgium: "cory",
  France: "marc",
  Germany: "marc",
  England: "ed",
  Portugal: "ed",
  Brazil: "james",
  Argentina: "james"
};

export function slugify(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function buildTeams() {
  const oddsByName = new Map(
    preDraftRankings.map(([name, group, odds], index) => [
      name,
      { rank: index + 1, group, odds }
    ])
  );

  return Object.entries(groups).flatMap(([group, teamNames]) =>
    teamNames.map((name) => {
      const ranking = oddsByName.get(name) ?? { rank: null, group, odds: null };
      return {
        id: slugify(name),
        name,
        group,
        rank: ranking.rank,
        odds: ranking.odds,
        ownerId: selectedOwners[name] ?? null,
        finish: null,
        providerIds: {}
      };
    })
  );
}

function buildDraftPicks() {
  const snake = [
    ["sam", "cory", "marc", "ed", "james"],
    ["james", "ed", "marc", "cory", "sam"]
  ];
  const pickedTeams = [
    "Spain",
    "Netherlands",
    "France",
    "England",
    "Brazil",
    "Argentina",
    "Portugal",
    "Germany",
    "Belgium"
  ];

  return Array.from({ length: 45 }, (_, index) => {
    const round = Math.floor(index / 5) + 1;
    const ownerId = snake[(round - 1) % 2][index % 5];
    const teamName = pickedTeams[index] ?? null;

    return {
      id: `pick-${index + 1}`,
      pick: index + 1,
      round,
      ownerId,
      teamId: teamName ? slugify(teamName) : null
    };
  });
}

function addDays(date, days) {
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function buildGroupFixtures() {
  const matchups = [
    [0, 1],
    [2, 3],
    [0, 2],
    [3, 1],
    [1, 2],
    [3, 0]
  ];
  const base = new Date("2026-06-11T18:00:00Z");

  return Object.entries(groups).flatMap(([group, teamNames], groupIndex) =>
    matchups.map(([homeIndex, awayIndex], matchupIndex) => {
      const kickoff = addDays(base, Math.floor((groupIndex * 6 + matchupIndex) / 4));
      kickoff.setUTCHours([14, 17, 20, 23][matchupIndex % 4], 0, 0, 0);
      const homeName = teamNames[homeIndex];
      const awayName = teamNames[awayIndex];
      return {
        id: `g${group.toLowerCase()}-${matchupIndex + 1}`,
        tournamentId: "wc-2026",
        stage: "group",
        round: `Group ${group}`,
        group,
        homeTeamId: slugify(homeName),
        awayTeamId: slugify(awayName),
        homePlaceholder: null,
        awayPlaceholder: null,
        kickoff: kickoff.toISOString(),
        status: "scheduled",
        homeScore: null,
        awayScore: null,
        providerIds: {}
      };
    })
  );
}

function knockoutFixture(id, round, index, homePlaceholder, awayPlaceholder, kickoff) {
  return {
    id,
    tournamentId: "wc-2026",
    stage: "knockout",
    round,
    group: null,
    homeTeamId: null,
    awayTeamId: null,
    homePlaceholder,
    awayPlaceholder,
    kickoff,
    status: "scheduled",
    homeScore: null,
    awayScore: null,
    providerIds: {},
    sortOrder: index
  };
}

function buildKnockoutFixtures() {
  const r32Base = new Date("2026-06-28T16:00:00Z");
  const r32Seeds = [
    ["Winner Group A", "Best 3rd C/D/E"],
    ["Winner Group B", "Best 3rd E/F/G"],
    ["Winner Group C", "Best 3rd A/B/F"],
    ["Winner Group D", "Best 3rd B/E/F"],
    ["Winner Group E", "Runner-up Group F"],
    ["Winner Group F", "Runner-up Group E"],
    ["Winner Group G", "Runner-up Group H"],
    ["Winner Group H", "Runner-up Group G"],
    ["Winner Group I", "Best 3rd C/D/H"],
    ["Winner Group J", "Runner-up Group K"],
    ["Winner Group K", "Runner-up Group J"],
    ["Winner Group L", "Best 3rd I/J/K"],
    ["Runner-up Group A", "Runner-up Group B"],
    ["Runner-up Group C", "Runner-up Group D"],
    ["Runner-up Group I", "Runner-up Group L"],
    ["Runner-up Group G", "Runner-up Group K"]
  ];

  const roundOf32 = r32Seeds.map(([home, away], index) => {
    const kickoff = addDays(r32Base, Math.floor(index / 3));
    kickoff.setUTCHours([15, 18, 21][index % 3], 0, 0, 0);
    return knockoutFixture(`r32-${index + 1}`, "Round of 32", index + 1, home, away, kickoff.toISOString());
  });

  const roundOf16 = Array.from({ length: 8 }, (_, index) => {
    const kickoff = addDays(new Date("2026-07-04T16:00:00Z"), Math.floor(index / 2));
    kickoff.setUTCHours([16, 20][index % 2], 0, 0, 0);
    return knockoutFixture(
      `r16-${index + 1}`,
      "Round of 16",
      100 + index,
      `Winner R32 ${index * 2 + 1}`,
      `Winner R32 ${index * 2 + 2}`,
      kickoff.toISOString()
    );
  });

  const quarterFinals = Array.from({ length: 4 }, (_, index) => {
    const kickoff = addDays(new Date("2026-07-09T19:00:00Z"), Math.floor(index / 2));
    kickoff.setUTCHours([16, 20][index % 2], 0, 0, 0);
    return knockoutFixture(
      `qf-${index + 1}`,
      "Quarter-final",
      200 + index,
      `Winner R16 ${index * 2 + 1}`,
      `Winner R16 ${index * 2 + 2}`,
      kickoff.toISOString()
    );
  });

  const semiFinals = Array.from({ length: 2 }, (_, index) => {
    const kickoff = addDays(new Date("2026-07-14T20:00:00Z"), index);
    return knockoutFixture(
      `sf-${index + 1}`,
      "Semi-final",
      300 + index,
      `Winner QF ${index * 2 + 1}`,
      `Winner QF ${index * 2 + 2}`,
      kickoff.toISOString()
    );
  });

  return [
    ...roundOf32,
    ...roundOf16,
    ...quarterFinals,
    ...semiFinals,
    knockoutFixture(
      "third-place",
      "Third-place play-off",
      400,
      "Loser SF 1",
      "Loser SF 2",
      "2026-07-18T20:00:00.000Z"
    ),
    knockoutFixture("final", "Final", 500, "Winner SF 1", "Winner SF 2", "2026-07-19T20:00:00.000Z")
  ];
}

export function buildFixtures() {
  return [...buildGroupFixtures(), ...buildKnockoutFixtures()];
}

export function normalizeState(state) {
  const next = structuredClone(state);
  const defaultFixtures = buildFixtures();
  const defaultsById = new Map(defaultFixtures.map((fixture) => [fixture.id, fixture]));
  const existingIds = new Set(next.fixtures.map((fixture) => fixture.id));

  next.fixtures = next.fixtures.map((fixture) => {
    const defaults = defaultsById.get(fixture.id);
    return {
      ...(defaults || {}),
      ...fixture,
      homePlaceholder: fixture.homePlaceholder ?? defaults?.homePlaceholder ?? null,
      awayPlaceholder: fixture.awayPlaceholder ?? defaults?.awayPlaceholder ?? null,
      providerIds: fixture.providerIds || {}
    };
  });

  for (const fixture of defaultFixtures) {
    if (!existingIds.has(fixture.id)) next.fixtures.push(fixture);
  }

  next.fixtures.sort((a, b) => {
    const dateDiff = new Date(a.kickoff) - new Date(b.kickoff);
    if (dateDiff !== 0) return dateDiff;
    return (a.sortOrder || 0) - (b.sortOrder || 0);
  });

  return next;
}

export function createSeedState() {
  return normalizeState({
    version: 1,
    updatedAt: new Date().toISOString(),
    tournament: {
      id: "wc-2026",
      name: "Ladz Cup 2026",
      competitionName: "FIFA World Cup",
      year: 2026,
      sourceSheet: sheetUrl,
      timezone: "Europe/London",
      provider: "manual",
      providerIds: {
        sportmonksLeagueId: "732",
        apiFootballLeagueId: "1",
        apiFootballSeason: "2026"
      }
    },
    scoringRules: {
      groupWin: 3,
      groupDraw: 1,
      groupLoss: 0,
      knockoutMode: "single_award",
      knockoutAwards: {
        round_of_32: 5,
        round_of_16: 10,
        quarter_final: 15,
        fourth_place: 20,
        third_place: 25,
        runner_up: 30,
        champion: 35
      }
    },
    players,
    teams: buildTeams(),
    draftPicks: buildDraftPicks(),
    fixtures: buildFixtures(),
    providerMappings: [],
    leaderboardSnapshots: []
  });
}
