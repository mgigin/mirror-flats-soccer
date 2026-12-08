// Ball and possession movement between decisions: the carrier's distance to
// goal, pressure and lane state after each pass, dribble or turnover.
export function moveCarrier(match, meters) {
  match.distanceMeters = Math.max(6, match.distanceMeters - meters);
  match.pressure = match.distanceMeters < 18 ? 2 : 1;
  match.scene = match.distanceMeters < 20 ? 'cover' : 'midfield';
  match.carrier = match.distanceMeters < 20 ? 'TEAL 9' : 'TEAL 8';
}
export function resetKickoff(match, concedingTeam) {
  match.distanceMeters = 38;
  match.pressure = 1;
  match.scene = 'midfield';
  match.carrier = concedingTeam === 'teal' ? 'TEAL 8' : 'AMBER 8';
  match.possession = concedingTeam === 'teal' ? 56 : 46;
}
export function turnover(match) {
  match.carrier = 'AMBER 9';
  match.distanceMeters = 24;
  match.scene = 'counter';
  match.possession = Math.max(38, match.possession - 4);
}
