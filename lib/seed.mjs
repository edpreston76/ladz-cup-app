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

function buildFixtures() {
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
        kickoff: kickoff.toISOString(),
        status: "scheduled",
        homeScore: null,
        awayScore: null,
        providerIds: {}
      };
    })
  );
}

export function createSeedState() {
  return {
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
  };
}
