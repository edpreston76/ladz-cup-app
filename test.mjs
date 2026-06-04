import assert from "node:assert/strict";
import { createSeedState } from "./lib/seed.mjs";
import { calculateTournament } from "./lib/scoring.mjs";

const state = createSeedState();

const spainCapeVerde = state.fixtures.find((fixture) => fixture.id === "gh-1");
spainCapeVerde.status = "completed";
spainCapeVerde.homeScore = 2;
spainCapeVerde.awayScore = 0;

const netherlandsJapan = state.fixtures.find((fixture) => fixture.id === "gf-1");
netherlandsJapan.status = "completed";
netherlandsJapan.homeScore = 1;
netherlandsJapan.awayScore = 1;

state.teams.find((team) => team.id === "spain").finish = "champion";
state.teams.find((team) => team.id === "netherlands").finish = "round_of_16";

const calculated = calculateTournament(state);
const sam = calculated.derived.leaderboard.find((row) => row.playerId === "sam");
const cory = calculated.derived.leaderboard.find((row) => row.playerId === "cory");
const spainScore = calculated.derived.teamScores.spain;
const netherlandsScore = calculated.derived.teamScores.netherlands;

assert.equal(spainScore.groupPoints, 3);
assert.equal(spainScore.knockoutPoints, 35);
assert.equal(spainScore.totalPoints, 38);
assert.equal(netherlandsScore.groupPoints, 1);
assert.equal(netherlandsScore.knockoutPoints, 10);
assert.equal(sam.totalPoints, 38);
assert.equal(cory.totalPoints, 11);
assert.equal(calculated.derived.standings.H[0].teamId, "spain");

console.log("Scoring tests passed");
