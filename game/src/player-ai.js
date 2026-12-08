// Opponent behaviour between player decisions: amber press, counter and
// shoot on their own clock ticks, always through the same priced model.
import { MATCH_SECONDS } from './config.js';
import { glareWindowAt } from './glare-windows.js';
import { shotProbability } from './shooting-model.js';

export function advanceMatch(match, seconds) {
  match.clock = Math.min(MATCH_SECONDS, match.clock + seconds);
  match.stamina.teal = Math.max(18, match.stamina.teal - seconds / 55);
  match.stamina.amber = Math.max(18, match.stamina.amber - seconds / 58);
  if (match.clock >= MATCH_SECONDS && !match.over) finishMatch(match);
}
export function amberCounter(match) {
  const glare = glareWindowAt(match.clock);
  const p = shotProbability({
    distanceMeters: 24, glareOpen: glare.open,
    stamina: match.stamina.amber, pressure: 1,
  });
  match.ledger.push({ team: 'amber', label: `${Math.floor(match.clock / 60)}' AMBER 9 COUNTER`, xg: round2(p) });
  if (match.random() < p) {
    match.score.amber += 1;
    match.ticker = 'AMBER 9 SCORES ON THE COUNTER — THE GLARE HID THE RUN';
  } else {
    match.ticker = 'TEAL KEEPER READS IT THROUGH THE GLARE — COUNTER STOPPED';
  }
  match.scene = 'counter'; match.carrier = 'AMBER 9'; match.distanceMeters = 24;
}
export function finishMatch(match) {
  match.over = true;
  match.scene = 'final';
  match.winner = match.score.teal === match.score.amber ? 'DRAW'
    : match.score.teal > match.score.amber ? 'TEAL' : 'AMBER';
  match.ticker = `FULL TIME ON THE MIRROR FLATS — ${match.winner === 'DRAW' ? 'DRAW' : `${match.winner} WIN`} ${match.score.teal}-${match.score.amber} AT 90:00`;
}
function round2(v) { return Math.round(v * 100) / 100; }
