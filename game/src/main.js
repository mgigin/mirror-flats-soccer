// Mirror Flats entry point: load the four photographed scenes, run the
// decision match, and expose fixed showcase states for screenshots.
import { makeSeededRandom, seedFromQuery } from './random.js';
import { createMatch, showcaseState } from './match-state.js';
import { takeAction } from './actions.js';
import { loadScenes, drawScene } from './scene-renderer.js';
import { drawHud } from './hud.js';
import { bindInput } from './input.js';

const canvas = document.getElementById('pitch');
const ctx = canvas.getContext('2d');
document.getElementById('fallback').remove();

const params = new URLSearchParams(window.location.search);
const showcase = params.get('state');
let match = showcase
  ? showcaseState(showcase, makeSeededRandom(seedFromQuery(window.location.search)))
  : createMatch(makeSeededRandom(seedFromQuery(window.location.search)));

let scenes = {};
function render() {
  drawScene(ctx, scenes, match.scene);
  drawHud(ctx, match);
}
scenes = loadScenes(render);
render();

bindInput(canvas,
  (action) => { takeAction(match, action); render(); },
  () => {
    match = createMatch(makeSeededRandom(seedFromQuery(window.location.search) + 1));
    render();
  });
