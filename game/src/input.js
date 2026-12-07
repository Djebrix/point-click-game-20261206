// Input: mouse hover/click, inventory selection, keyboard play.
// One job: turning pointer and key events into world actions.
// Mira walks to a hotspot first, then the action fires — walking and using
// answer at once, never a wait.
import { HOTSPOTS, VIEW, WALK } from './config.js';
import { activateHotspot, createWorld, useItemOn } from './world.js';

let audioCtx = null;
function blip(freq) {
  try {
    audioCtx = audioCtx ?? new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    osc.connect(gain); gain.connect(audioCtx.destination);
    gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
    osc.start(); osc.stop(audioCtx.currentTime + 0.13);
  } catch { /* sound is decoration; a silent browser still plays */ }
}

export function toScene(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * VIEW.width,
    y: ((clientY - rect.top) / rect.height) * VIEW.height,
  };
}

function hotspotAt(x, y) {
  return HOTSPOTS.find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) ?? null;
}

function inventorySlotAt(world, x, y) {
  if (y < 678 || y > 714) return null;
  for (let i = 0; i < world.inventory.length; i += 1) {
    const sx = 330 + i * 150;
    if (x >= sx && x <= sx + 140) return world.inventory[i];
  }
  return null;
}

function walkTo(world, hotspot) {
  const target = Math.min(Math.max(hotspot.x + hotspot.w / 2, 120), VIEW.width - 120);
  world.miraTargetX = target;
  world.walking = Math.abs(world.miraX - target) > 4;
  world.pendingAction = hotspot.id;
}

export function attachInput(canvas, world, onRestart) {
  let current = world;
  const getWorld = () => current;
  canvas.addEventListener('pointermove', (event) => {
    const w = getWorld();
    const p = toScene(canvas, event.clientX, event.clientY);
    w.hover = hotspotAt(p.x, p.y);
    canvas.style.cursor = w.hover ? 'pointer' : (inventorySlotAt(w, p.x, p.y) ? 'pointer' : 'default');
  });
  canvas.addEventListener('pointerleave', () => { getWorld().hover = null; });
  canvas.addEventListener('pointerdown', (event) => {
    const w = getWorld();
    if (w.flags.ended) {
      current = createWorld();
      onRestart(current);
      return;
    }
    const p = toScene(canvas, event.clientX, event.clientY);
    const slot = inventorySlotAt(w, p.x, p.y);
    if (slot) {
      w.selected = w.selected === slot ? null : slot;
      blip(520);
      return;
    }
    const hotspot = hotspotAt(p.x, p.y);
    if (!hotspot) { w.selected = null; return; }
    blip(660);
    if (w.selected) {
      const item = w.selected;
      walkTo(w, hotspot);
      w.pendingAction = { use: item, on: hotspot.id };
    } else {
      walkTo(w, hotspot);
    }
  });
  window.addEventListener('keydown', (event) => {
    const w = getWorld();
    if (event.key === 'Tab') {
      event.preventDefault();
      const idx = w.hover ? HOTSPOTS.indexOf(w.hover) : -1;
      const next = HOTSPOTS[(idx + 1) % HOTSPOTS.length];
      w.hover = next;
      return;
    }
    if ((event.key === 'Enter' || event.key === ' ') && w.hover) {
      event.preventDefault();
      walkTo(w, w.hover);
      return;
    }
    const digit = Number.parseInt(event.key, 10);
    if (digit >= 1 && digit <= w.inventory.length) {
      w.selected = w.inventory[digit - 1];
      blip(520);
    }
    if (event.key === 'Escape') w.selected = null;
  });
  return {
    getWorld,
    setWorld(next) { current = next; },
  };
}

/** Advance Mira's walk; when she arrives, fire the pending action. */
export function stepWalk(world, dtMs) {
  if (!world.walking) return;
  const dx = world.miraTargetX - world.miraX;
  const step = (WALK.speed * dtMs) / 1000;
  if (Math.abs(dx) <= step) {
    world.miraX = world.miraTargetX;
    world.walking = false;
    const pending = world.pendingAction;
    world.pendingAction = null;
    if (pending) {
      if (typeof pending === 'string') activateHotspot(world, pending);
      else useItemOn(world, pending.use, pending.on);
      blip(440);
    }
  } else {
    world.miraX += Math.sign(dx) * step;
  }
}
