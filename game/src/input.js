// Keyboard and mouse input: Space shoot, P pass, W press, S hold, R restart;
// the four decision buttons at the bottom are clickable with the mouse.
export const BUTTONS = [
  { action: 'shoot', key: 'SPACE', x: 420, y: 620, w: 152, h: 50 },
  { action: 'pass', key: 'P', x: 582, y: 620, w: 152, h: 50 },
  { action: 'press', key: 'W', x: 744, y: 620, w: 152, h: 50 },
  { action: 'hold', key: 'S', x: 906, y: 620, w: 152, h: 50 },
];
export function bindInput(canvas, onAction, onRestart) {
  window.addEventListener('keydown', (event) => {
    const k = event.key.toLowerCase();
    if (event.code === 'Space') { event.preventDefault(); onAction('shoot'); }
    else if (k === 'p') onAction('pass');
    else if (k === 'w' || k === 'arrowup') onAction('press');
    else if (k === 's' || k === 'arrowdown') onAction('hold');
    else if (k === 'r') onRestart();
  });
  canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * (canvas.width / rect.width);
    const y = (event.clientY - rect.top) * (canvas.height / rect.height);
    const hit = BUTTONS.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
    if (hit) onAction(hit.action);
  });
}
