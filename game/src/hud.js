// HUD: scoreboard, clock, glare windows, stamina, priced dilemma, threat
// card, computing banner, ticker and the full-time xG receipt ledger.
import { GAME_TITLE, GAME_TAGLINE, TEAMS } from './config.js';
import { formatClock, glareLabel } from './glare-windows.js';
import { currentOdds, expectedGoals } from './match-state.js';
import { percent } from './shooting-model.js';
import { BUTTONS } from './input.js';

const INK = '#ffffff';
const PANEL = 'rgba(7,24,36,0.78)';
const TEAL = TEAMS.teal.bright;
const AMBER = TEAMS.amber.bright;

export function drawHud(ctx, match) {
  const odds = currentOdds(match);
  drawTopBar(ctx, match, odds);
  if (match.over) drawReceipt(ctx, match);
  else { drawLeftRail(ctx, match); drawRightRail(ctx, match, odds); drawDecisionDeck(ctx, match, odds); }
  drawTicker(ctx, match);
}
function panel(ctx, x, y, w, h) {
  ctx.fillStyle = PANEL;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.stroke();
}
function text(ctx, value, x, y, size, color = INK, weight = 'bold', align = 'left') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px Arial, Helvetica, sans-serif`;
  ctx.textAlign = align;
  ctx.fillText(value, x, y);
}
function drawTopBar(ctx, match, odds) {
  panel(ctx, 14, 12, 1252, 62);
  text(ctx, GAME_TITLE, 30, 42, 30, INK);
  text(ctx, GAME_TAGLINE, 30, 64, 13, '#bfe9e4');
  text(ctx, 'TEAL', 425, 52, 26, TEAL, 'bold', 'right');
  text(ctx, `${match.score.teal} – ${match.score.amber}`, 520, 56, 40, INK, 'bold', 'center');
  text(ctx, 'AMBER', 615, 52, 26, AMBER);
  text(ctx, formatClock(match.clock), 790, 54, 34, INK, 'bold', 'center');
  text(ctx, match.over ? 'FULL TIME' : 'MATCH CLOCK', 790, 70, 11, '#bfe9e4', 'bold', 'center');
  const glareColor = odds.glare.open ? '#ffd34d' : '#9fc6d8';
  text(ctx, match.over ? 'GLARE WINDOWS 5/5 USED' : glareLabel(odds.glare), 1250, 42, 15, glareColor, 'bold', 'right');
  text(ctx, odds.glare.open ? 'KEEPER SIGHTLINE −62% · SHOOT +14 PTS' : 'PASS LANES CLEAR · SHOOT AT BASE ODDS',
    1250, 64, 12, '#e8f4f8', 'bold', 'right');
}
function staminaBar(ctx, x, y, w, label, value, color) {
  text(ctx, label, x, y, 13, INK);
  text(ctx, `${Math.round(value)}`, x + w, y, 13, color, 'bold', 'right');
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(x, y + 6, w, 9);
  ctx.fillStyle = color;
  ctx.fillRect(x, y + 6, (w * Math.max(0, Math.min(100, value))) / 100, 9);
}
function drawLeftRail(ctx, match) {
  panel(ctx, 14, 86, 218, 196);
  text(ctx, 'TEAM STATE', 28, 112, 14, '#bfe9e4');
  staminaBar(ctx, 28, 140, 190, 'TEAL STAMINA', match.stamina.teal, TEAL);
  staminaBar(ctx, 28, 182, 190, 'AMBER STAMINA', match.stamina.amber, AMBER);
  text(ctx, `POSSESSION  TEAL ${match.possession}%`, 28, 228, 14);
  text(ctx, `FORMATION  ${TEAMS.teal.formation} v ${TEAMS.amber.formation}`, 28, 250, 14);
  text(ctx, `xG  TEAL ${expectedGoals(match, 'teal').toFixed(2)} · AMBER ${expectedGoals(match, 'amber').toFixed(2)}`, 28, 272, 14, '#ffd34d');
}
function drawRightRail(ctx, match, odds) {
  panel(ctx, 1048, 86, 218, 232);
  const amberBall = match.carrier.startsWith('AMBER');
  text(ctx, amberBall ? 'THREAT — AMBER BALL' : 'CHANCE — TEAL BALL', 1062, 112, 14, amberBall ? AMBER : TEAL);
  text(ctx, `${match.carrier} · ${match.distanceMeters}m OUT`, 1062, 140, 17);
  text(ctx, amberBall ? 'INTENT: CUT INSIDE + SHOOT' : 'INTENT: FINISH THROUGH GLARE', 1062, 164, 12, '#e8f4f8');
  text(ctx, `P(GOAL) ${percent(odds.shoot)} FROM ${match.distanceMeters}m`, 1062, 190, 15, '#ffd34d');
  text(ctx, amberBall ? 'COUNTER: TEAL 4 DELAY · GK SET' : 'COUNTER: AMBER 4 CLOSING 3m', 1062, 214, 12, '#e8f4f8');
  text(ctx, 'GLARE WINDOWS', 1062, 248, 13, '#bfe9e4');
  for (let i = 1; i <= 5; i++) {
    const cx = 1078 + (i - 1) * 38;
    ctx.beginPath();
    ctx.arc(cx, 272, 13, 0, Math.PI * 2);
    ctx.fillStyle = i === odds.glare.index && odds.glare.open ? '#ffd34d'
      : i < odds.glare.index || match.over ? '#37e0d4' : 'rgba(255,255,255,0.25)';
    ctx.fill();
    text(ctx, `${i}`, cx, 277, 13, '#10222e', 'bold', 'center');
  }
  text(ctx, odds.glare.open ? 'WINDOW OPEN: SHOOT ↑ PASS ↓' : 'WINDOW SHUT: PASS ↑ SHOOT ↓', 1062, 306, 12, '#ffd34d');
}
function drawDecisionDeck(ctx, match, odds) {
  const amberBall = match.carrier.startsWith('AMBER');
  panel(ctx, 300, 84, 680, 34);
  text(ctx, odds.glare.open
    ? 'COMPUTING GLARE ANGLE… KEEPER SIGHTLINE −62% · PASS LANES WASHED OUT'
    : 'COMPUTING PASS LANES… GLARE SHUT · KEEPER SEES EVERYTHING',
  640, 107, 15, '#ffd34d', 'bold', 'center');
  panel(ctx, 420, 582, 640, 30);
  text(ctx, amberBall
    ? `PRICED DILEMMA: PRESS ${percent(odds.press)} WIN BALL  vs  DROP AND CONCEDE ${percent(odds.shoot)} SHOT`
    : `PRICED DILEMMA: SHOOT ${percent(odds.shoot)} GOAL  vs  PASS ${percent(odds.pass)} COMPLETE  vs  PRESS ${percent(odds.press)}`,
    740, 603, 14, INK, 'bold', 'center');
  const labels = amberBall ? {
    shoot: ['DROP OFF', `CONCEDE ${percent(odds.shoot)} SHOT`],
    pass: ['TRACK RUNNER', 'FOLLOW AMBER 9 INSIDE'],
    press: [`PRESS ${percent(odds.press)}`, 'WIN IT BACK · −5 STAMINA'],
    hold: ['RESET SHAPE', 'BREATHE · CLOCK RUNS'],
  } : {
    shoot: [`SHOOT ${percent(odds.shoot)}`, odds.glare.open ? 'THROUGH THE GLARE' : 'AT BASE ODDS'],
    pass: [`PASS ${percent(odds.pass)}`, odds.glare.open ? 'LANE WASHED OUT −12' : 'LANE CLEAR'],
    press: [`PRESS ${percent(odds.press)}`, 'WIN IT BACK · −5 STAMINA'],
    hold: ['HOLD +4', 'BREATHE · CLOCK RUNS'],
  };
  for (const b of BUTTONS) {
    panel(ctx, b.x, b.y, b.w, b.h);
    text(ctx, labels[b.action][0], b.x + b.w / 2, b.y + 24, 18, INK, 'bold', 'center');
    text(ctx, labels[b.action][1], b.x + b.w / 2, b.y + 43, 11, '#bfe9e4', 'bold', 'center');
  }
}
function drawReceipt(ctx, match) {
  panel(ctx, 36, 110, 560, 520);
  text(ctx, `FULL TIME — TEAL ${match.score.teal} – ${match.score.amber} AMBER`, 316, 156, 27, INK, 'bold', 'center');
  text(ctx, 'MATCH RECEIPT · EVERY CHANCE PRICED', 316, 184, 15, '#ffd34d', 'bold', 'center');
  let y = 222;
  for (const row of match.ledger) {
    text(ctx, row.label, 66, y, 15, row.team === 'teal' ? TEAL : AMBER);
    text(ctx, `xG ${row.xg.toFixed(2)}`, 566, y, 15, INK, 'bold', 'right');
    y += 27;
  }
  const tealSum = match.ledger.filter((r) => r.team === 'teal').map((r) => r.xg.toFixed(2)).join(' + ');
  const amberSum = match.ledger.filter((r) => r.team === 'amber').map((r) => r.xg.toFixed(2)).join(' + ');
  text(ctx, `TEAL xG: ${tealSum} = ${expectedGoals(match, 'teal').toFixed(2)}`, 66, y + 10, 15, TEAL);
  text(ctx, `AMBER xG: ${amberSum} = ${expectedGoals(match, 'amber').toFixed(2)}`, 66, y + 38, 15, AMBER);
  text(ctx, `POSSESSION TEAL ${match.possession}% · GLARE 5/5 USED`,
    316, y + 76, 14, INK, 'bold', 'center');
  text(ctx, 'PRESS R TO RESTART THE MATCH', 316, y + 102, 14, '#ffd34d', 'bold', 'center');
}
function drawTicker(ctx, match) {
  panel(ctx, 14, 680, 1252, 32);
  text(ctx, match.ticker, 640, 702, 15, '#ffffff', 'bold', 'center');
}
