// Scene renderer: one whole photographic salt-flat scene per match state.
// Code draws only the HUD over the photograph — never vector players or ball.
import { SCENE_FILES, STAGE } from './config.js';

export function loadScenes(onReady) {
  const scenes = {};
  let pending = Object.keys(SCENE_FILES).length;
  for (const [name, file] of Object.entries(SCENE_FILES)) {
    const img = new Image();
    img.onload = () => { if (--pending === 0) onReady(scenes); };
    img.onerror = () => { if (--pending === 0) onReady(scenes); };
    img.src = file;
    scenes[name] = img;
  }
  return scenes;
}
export function drawScene(ctx, scenes, sceneName) {
  const img = scenes[sceneName];
  ctx.fillStyle = '#dcebf2';
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.drawImage(img, 0, 0, STAGE.width, STAGE.height);
  }
  // Soft top/bottom shade so HUD text stays readable over the bright salt.
  const top = ctx.createLinearGradient(0, 0, 0, 120);
  top.addColorStop(0, 'rgba(6,20,30,0.55)');
  top.addColorStop(1, 'rgba(6,20,30,0)');
  ctx.fillStyle = top;
  ctx.fillRect(0, 0, STAGE.width, 120);
  const bottom = ctx.createLinearGradient(0, STAGE.height - 190, 0, STAGE.height);
  bottom.addColorStop(0, 'rgba(6,20,30,0)');
  bottom.addColorStop(1, 'rgba(6,20,30,0.62)');
  ctx.fillStyle = bottom;
  ctx.fillRect(0, STAGE.height - 190, STAGE.width, 190);
}
