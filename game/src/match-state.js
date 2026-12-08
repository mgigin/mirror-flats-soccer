// Match state for Mirror Flats: score, clock, stamina, chances ledger and
// the four photographed states the game moves between.
import { MATCH_SECONDS } from './config.js';
import { glareWindowAt } from './glare-windows.js';
import { shotProbability, passProbability, pressProbability } from './shooting-model.js';

export function createMatch(random) {
  return {
    random,
    clock: 12 * 60 + 40,
    score: { teal: 0, amber: 0 },
    stamina: { teal: 88, amber: 90 },
    possession: 54,
    scene: 'midfield',
    carrier: 'TEAL 8',
    distanceMeters: 38,
    pressure: 1,
    ledger: [],
    intentLabel: 'INTENT: BUILD VIA MIDDLE',
    counterLabel: 'COUNTER: AMBER 6 SET SHAPE',
    bannerLabel: 'COMPUTING CENTER LANE… WINDOW 1 OPEN · PASS LANES WASHED OUT',
    memoryLabel: 'MEMORY: MIDDLE LOGGED 12\'',
    ticker: 'TEAL 8 ON THE BALL AT THE CENTER CIRCLE — GLARE WINDOW 1 IS OPEN',
    over: false,
    winner: null,
  };
}

// Fixed, honest showcase states used by the screenshots (?state=cover etc).
export function showcaseState(name, random) {
  const m = createMatch(random);
  if (name === 'cover') {
    m.clock = 89 * 60 + 12; m.score = { teal: 2, amber: 2 };
    m.stamina = { teal: 41, amber: 44 }; m.possession = 54;
    m.scene = 'cover'; m.carrier = 'TEAL 9'; m.distanceMeters = 14; m.pressure = 1;
    m.intentLabel = 'INTENT: FINISH THROUGH GLARE';
    m.counterLabel = 'COUNTER: AMBER 4 CLOSING 3m';
    m.bannerLabel = 'COMPUTING GLARE ANGLE… KEEPER SIGHTLINE −62% · PASS LANES WASHED OUT';
    m.memoryLabel = 'MEMORY: AMBER 4 PATTERN';
    m.ledger = ledgerRows().slice(0, 8);
    m.ticker = 'TEAL 9 THROUGH ON GOAL — AMBER 4 CLOSING FROM 3m — KEEPER STARING INTO GLARE';
  } else if (name === 'counter') {
    m.clock = 63 * 60 + 5; m.score = { teal: 1, amber: 2 };
    m.stamina = { teal: 63, amber: 66 }; m.possession = 51;
    m.scene = 'counter'; m.carrier = 'AMBER 9'; m.distanceMeters = 24; m.pressure = 1;
    m.intentLabel = 'INTENT: CUT INSIDE + SHOOT';
    m.counterLabel = 'COUNTER: TEAL 4 DELAY · GK SET';
    m.bannerLabel = 'COMPUTING PRESS ANGLE… TEAL 4 RECOVERING · GK SET';
    m.memoryLabel = 'MEMORY: CUT-IN PATTERN 63\'';
    m.ledger = ledgerRows().slice(0, 5);
    m.ticker = 'AMBER 9 BREAKS INTO SPACE — TEAL 4 RECOVERING — PRESS OR DROP?';
  } else if (name === 'final') {
    m.clock = MATCH_SECONDS; m.score = { teal: 3, amber: 2 };
    m.stamina = { teal: 38, amber: 41 }; m.possession = 54;
    m.scene = 'final'; m.carrier = 'TEAL 9'; m.distanceMeters = 0; m.pressure = 0;
    m.ledger = ledgerRows(); m.over = true; m.winner = 'TEAL';
    m.ticker = 'FULL TIME ON THE MIRROR FLATS — TEAL WIN 3-2 AT 90:00';
  }
  return m;
}

function ledgerRows() {
  return [
    { team: 'teal', label: "12' TEAL 8 LANE SHOT", xg: 0.62 },
    { team: 'amber', label: "21' AMBER 9 CUTBACK", xg: 0.55 },
    { team: 'teal', label: "34' TEAL 10 FAR POST", xg: 0.48 },
    { team: 'amber', label: "47' AMBER 7 GLARE SHOT", xg: 0.63 },
    { team: 'teal', label: "58' TEAL 9 HEADER", xg: 0.71 },
    { team: 'amber', label: "63' AMBER 9 COUNTER", xg: 0.34 },
    { team: 'teal', label: "74' TEAL 10 EQUALIZER HEADER", xg: 0.52 },
    { team: 'amber', label: "79' AMBER 11 SNAPSHOT", xg: 0.25 },
    { team: 'teal', label: "89' TEAL 9 GLARE FINISH", xg: 0.48 },
    { team: 'teal', label: "90' TEAL 7 REBOUND", xg: 0.19 },
  ];
}
export function expectedGoals(match, team) {
  return match.ledger.filter((r) => r.team === team).reduce((sum, r) => sum + r.xg, 0);
}
export function currentOdds(match) {
  const glare = glareWindowAt(match.clock);
  const attacking = match.carrier.startsWith('TEAL') ? 'teal' : 'amber';
  return {
    glare,
    shoot: shotProbability({
      distanceMeters: match.distanceMeters, glareOpen: glare.open,
      stamina: match.stamina[attacking], pressure: match.pressure,
    }),
    pass: passProbability({ glareOpen: glare.open, stamina: match.stamina[attacking], laneMeters: 18 }),
    press: pressProbability({ stamina: match.stamina.teal, support: 2 }),
  };
}
