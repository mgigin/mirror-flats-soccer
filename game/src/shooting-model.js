// Chance pricing: every shot, pass and press shows its probability before
// the player commits, and glare moves those numbers in labelled ways.
export function shotProbability({ distanceMeters, glareOpen, stamina, pressure }) {
  let p = 0.72 - distanceMeters * 0.018;
  if (glareOpen) p += 0.14; // keeper sightline washed out by the mirror glare
  p -= pressure * 0.09;
  p -= Math.max(0, 60 - stamina) * 0.002;
  return clampProbability(p);
}
export function passProbability({ glareOpen, stamina, laneMeters }) {
  let p = 0.9 - laneMeters * 0.006;
  if (glareOpen) p -= 0.12; // white lines and shirts vanish in the glare band
  p -= Math.max(0, 60 - stamina) * 0.002;
  return clampProbability(p);
}
export function pressProbability({ stamina, support }) {
  return clampProbability(0.34 + support * 0.08 + (stamina - 50) * 0.003);
}
export function clampProbability(p) {
  return Math.min(0.92, Math.max(0.04, p));
}
export function percent(p) {
  return `${Math.round(p * 100)}%`;
}
