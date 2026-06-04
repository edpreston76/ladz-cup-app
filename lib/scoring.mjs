export const finishLabels = {
  round_of_32: "Round of 32",
  round_of_16: "Round of 16",
  quarter_final: "Quarter-final",
  fourth_place: "4th place",
  third_place: "3rd place",
  runner_up: "Runner-up",
  champion: "Champion"
};

function emptyGroupRow(team) {
  return {
    teamId: team.id,
    name: team.name,
    group: team.group,
    played: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDifference: 0,
    points: 0
  };
}

function addGroupResult(row, goalsFor, goalsAgainst) {
  row.played += 1;
  row.goalsFor += goalsFor;
  row.goalsAgainst += goalsAgainst;
  row.goalDifference = row.goalsFor - row.goalsAgainst;

  if (goalsFor > goalsAgainst) {
    row.wins += 1;
    row.points += 3;
  } else if (goalsFor === goalsAgainst) {
    row.draws += 1;
    row.points += 1;
  } else {
    row.losses += 1;
  }
}

function groupPointEvent(team, fixture, resultFor, points) {
  return {
    id: `${fixture.id}-${team.id}-group`,
    type: "group",
    teamId: team.id,
    playerId: team.ownerId,
    fixtureId: fixture.id,
    label: `${team.name} ${resultFor}`,
    points
  };
}

export function calculateTournament(rawState) {
  const state = structuredClone(rawState);
  const rules = state.scoringRules;
  const teamsById = new Map(state.teams.map((team) => [team.id, team]));
  const playersById = new Map(state.players.map((player) => [player.id, player]));
  const scoreEvents = [];
  const teamScores = new Map(
    state.teams.map((team) => [
      team.id,
      {
        teamId: team.id,
        playerId: team.ownerId,
        groupPoints: 0,
        knockoutPoints: 0,
        totalPoints: 0,
        alive: !team.finish,
        possibleKnockoutPoints: team.finish ? 0 : rules.knockoutAwards.champion
      }
    ])
  );
  const groupRows = new Map(state.teams.map((team) => [team.id, emptyGroupRow(team)]));

  for (const fixture of state.fixtures) {
    if (
      fixture.stage !== "group" ||
      fixture.status !== "completed" ||
      !Number.isFinite(fixture.homeScore) ||
      !Number.isFinite(fixture.awayScore)
    ) {
      continue;
    }

    const homeTeam = teamsById.get(fixture.homeTeamId);
    const awayTeam = teamsById.get(fixture.awayTeamId);
    if (!homeTeam || !awayTeam) continue;

    addGroupResult(groupRows.get(homeTeam.id), fixture.homeScore, fixture.awayScore);
    addGroupResult(groupRows.get(awayTeam.id), fixture.awayScore, fixture.homeScore);

    const draw = fixture.homeScore === fixture.awayScore;
    const homeWon = fixture.homeScore > fixture.awayScore;
    const homePoints = draw ? rules.groupDraw : homeWon ? rules.groupWin : rules.groupLoss;
    const awayPoints = draw ? rules.groupDraw : homeWon ? rules.groupLoss : rules.groupWin;

    teamScores.get(homeTeam.id).groupPoints += homePoints;
    teamScores.get(awayTeam.id).groupPoints += awayPoints;

    if (homeTeam.ownerId) {
      scoreEvents.push(groupPointEvent(homeTeam, fixture, draw ? "draw" : homeWon ? "win" : "loss", homePoints));
    }
    if (awayTeam.ownerId) {
      scoreEvents.push(groupPointEvent(awayTeam, fixture, draw ? "draw" : homeWon ? "loss" : "win", awayPoints));
    }
  }

  for (const team of state.teams) {
    const score = teamScores.get(team.id);
    if (team.finish && rules.knockoutAwards[team.finish] != null) {
      score.knockoutPoints = Number(rules.knockoutAwards[team.finish]);
      score.alive = team.finish === "champion";
      score.possibleKnockoutPoints = 0;
      if (team.ownerId) {
        scoreEvents.push({
          id: `${team.id}-${team.finish}`,
          type: "knockout",
          teamId: team.id,
          playerId: team.ownerId,
          fixtureId: null,
          label: `${team.name} ${finishLabels[team.finish]}`,
          points: score.knockoutPoints
        });
      }
    }
    score.totalPoints = score.groupPoints + score.knockoutPoints;
  }

  const playerScores = state.players.map((player) => {
    const ownedTeams = state.teams.filter((team) => team.ownerId === player.id);
    const ownedScores = ownedTeams.map((team) => teamScores.get(team.id));
    const groupPoints = ownedScores.reduce((sum, score) => sum + score.groupPoints, 0);
    const knockoutPoints = ownedScores.reduce((sum, score) => sum + score.knockoutPoints, 0);

    return {
      playerId: player.id,
      name: player.name,
      color: player.color,
      rank: 0,
      movement: 0,
      teamCount: ownedTeams.length,
      teamsAlive: ownedScores.filter((score) => score.alive).length,
      groupPoints,
      knockoutPoints,
      totalPoints: groupPoints + knockoutPoints,
      possiblePoints: ownedScores.reduce((sum, score) => sum + score.possibleKnockoutPoints, 0)
    };
  });

  playerScores.sort((a, b) => {
    if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints;
    if (b.teamsAlive !== a.teamsAlive) return b.teamsAlive - a.teamsAlive;
    return a.name.localeCompare(b.name);
  });
  playerScores.forEach((row, index) => {
    row.rank = index + 1;
  });

  const standings = Object.fromEntries(
    [...new Set(state.teams.map((team) => team.group))].map((group) => {
      const rows = [...groupRows.values()]
        .filter((row) => row.group === group)
        .sort((a, b) => {
          if (b.points !== a.points) return b.points - a.points;
          if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
          if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
          return a.name.localeCompare(b.name);
        });
      return [group, rows];
    })
  );

  return {
    ...state,
    derived: {
      playersById: Object.fromEntries(playersById),
      leaderboard: playerScores,
      teamScores: Object.fromEntries(teamScores),
      standings,
      scoreEvents
    }
  };
}
