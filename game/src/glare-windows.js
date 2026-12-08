// The five glare windows: while one is open the keeper facing the sun is
// half-blinded (shooting odds rise) but passing lanes wash out (odds fall).
import { GLARE_WINDOWS } from './config.js';

export function glareWindowAt(clockSeconds) {
  const minute = clockSeconds / 60;
  for (let i = 0; i < GLARE_WINDOWS.length; i++) {
    const [opens, closes] = GLARE_WINDOWS[i];
    if (minute >= opens && minute < closes) {
      return { index: i + 1, open: true, secondsLeft: Math.round((closes - minute) * 60) };
    }
    if (minute < opens) {
      return { index: i + 1, open: false, secondsLeft: Math.round((opens - minute) * 60) };
    }
  }
  return { index: 5, open: false, secondsLeft: 0 };
}
export function glareLabel(glare) {
  if (glare.open) return `GLARE WINDOW ${glare.index}/5 OPEN · ${formatClock(glare.secondsLeft)} LEFT`;
  return `GLARE WINDOW ${glare.index}/5 OPENS IN ${formatClock(glare.secondsLeft)}`;
}
export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
