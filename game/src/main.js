// Bootstrap: canvas setup, main loop, screenshot staging.
// One job: run the game. ?shot=start|play|end stages a fixed scene for
// screenshots; otherwise the player starts fresh.
import { VIEW } from './config.js';
import { createWorld } from './world.js';
import { render } from './render.js';
import { attachInput, stepWalk } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW.width, window.innerHeight / VIEW.height);
  canvas.width = VIEW.width;
  canvas.height = VIEW.height;
  canvas.style.width = `${Math.floor(VIEW.width * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW.height * scale)}px`;
}

fitCanvas();
window.addEventListener('resize', fitCanvas);

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
let world = createWorld();
if (shot) stageShot(shot, world);

const input = attachInput(canvas, world, (next) => {
  world = next;
  input.setWorld(next);
});

let last = performance.now();
const bootTime = last;
let lastAnnounced = '';
function frame(now) {
  const dt = Math.min(now - last, 100);
  last = now;
  stepWalk(world, dt);
  world.elapsedMs = now - bootTime;
  render(ctx, world, now);
  if (world.dialogue !== lastAnnounced) {
    lastAnnounced = world.dialogue;
    status.textContent = world.dialogue;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
