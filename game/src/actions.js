// Player decisions: shoot, pass, press or hold. Each resolves through the
// priced model, spends stamina, advances the clock and writes the ledger.
import { currentOdds } from './match-state.js';
import { advanceMatch, amberCounter } from './player-ai.js';
import { moveCarrier, resetKickoff, turnover } from './ball-physics.js';

export function takeAction(match, action) {
  if (match.over) return;
  const odds = currentOdds(match);
  if (action === 'shoot') resolveShot(match, odds.shoot);
  else if (action === 'pass') resolvePass(match, odds.pass);
  else if (action === 'press') resolvePress(match, odds.press);
  else resolveHold(match);
  advanceMatch(match, 95 + Math.floor(match.random() * 80));
  if (!match.over && match.carrier.startsWith('AMBER') && match.random() < 0.55) {
    amberCounter(match);
    advanceMatch(match, 70);
    if (!match.over) resetKickoff(match, 'teal');
  }
}
function resolveShot(match, p) {
  const minute = Math.floor(match.clock / 60);
  match.ledger.push({ team: 'teal', label: `${minute}' ${match.carrier} SHOT ${match.distanceMeters}m`, xg: round2(p) });
  match.stamina.teal = Math.max(15, match.stamina.teal - 3);
  if (match.random() < p) {
    match.score.teal += 1;
    match.ticker = `GOAL — ${match.carrier} BEATS THE GLARE-BLINDED KEEPER FROM ${match.distanceMeters}m`;
    resetKickoff(match, 'amber');
  } else {
    match.ticker = `SAVED — KEEPER READS THE ${match.distanceMeters}m SHOT DESPITE THE GLARE`;
    turnover(match);
  }
}
function resolvePass(match, p) {
  match.stamina.teal = Math.max(15, match.stamina.teal - 2);
  if (match.random() < p) {
    moveCarrier(match, 12);
    match.ticker = `LANE FOUND — TEAL ADVANCE, NOW ${match.distanceMeters}m FROM GOAL`;
  } else {
    match.ticker = 'PASS WASHED OUT IN THE GLARE BAND — AMBER INTERCEPT';
    turnover(match);
  }
}
function resolvePress(match, p) {
  match.stamina.teal = Math.max(15, match.stamina.teal - 5);
  if (match.random() < p) {
    match.carrier = 'TEAL 8'; match.distanceMeters = 30; match.scene = 'midfield';
    match.ticker = 'PRESS WINS IT — TEAL BALL, AMBER SHAPE BROKEN';
  } else {
    match.ticker = 'PRESS BEATEN — AMBER 9 RUNS INTO THE SPACE BEHIND';
    turnover(match);
  }
}
function resolveHold(match) {
  match.stamina.teal = Math.min(96, match.stamina.teal + 4);
  match.ticker = 'TEAL HOLD AND BREATHE — STAMINA +4, GLARE CLOCK RUNNING';
}
function round2(v) { return Math.round(v * 100) / 100; }
