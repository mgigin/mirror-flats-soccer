// Mirror Flats constants: teams, clock, glare schedule and scene art.
export const GAME_TITLE = 'MIRROR FLATS';
export const GAME_TAGLINE = '7v7 · 5 GLARE WINDOWS · 90:00';
export const MATCH_SECONDS = 90 * 60;
export const TEAMS = {
  teal: { name: 'TEAL', formation: '2-3-1', color: '#0e7c86', bright: '#37e0d4' },
  amber: { name: 'AMBER', formation: '2-3-1', color: '#c47b12', bright: '#ffb03a' },
};
// Five sunrise glare windows: [opensAtMinute, closesAtMinute] on the match clock.
export const GLARE_WINDOWS = [[10, 16], [27, 33], [58, 64], [74, 80], [87, 90]];
export const SCENE_FILES = {
  cover: 'assets/scene-cover.jpg',
  midfield: 'assets/scene-midfield.jpg',
  counter: 'assets/scene-counter.jpg',
  final: 'assets/scene-final.jpg',
};
export const STAGE = { width: 1280, height: 720 };
