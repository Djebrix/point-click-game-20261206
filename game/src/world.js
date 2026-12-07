// Puzzle state and rules for The Lantern Keeper's Attic.
// One job: the world model — flags, inventory, and what each action does.
// The chain: rug -> lantern oil; portrait -> brass key; trunk + key -> letter
// + matches; lantern + oil -> filled; lantern + matches -> lit; door (lit) -> ending.
import { ITEMS } from './config.js';
import { lineFor } from './dialogue.js';

export const STEP_TOTAL = 5;

export function createWorld() {
  return {
    flags: {
      rugLifted: false, keyFound: false, trunkOpen: false,
      lanternFilled: false, lanternLit: false, letterRead: false, ended: false,
    },
    inventory: [ITEMS.watch.id, ITEMS.candle.id],
    selected: null,
    dialogue: 'Mira: "Grandmother locked the attic door behind her. The lantern is dark — and dawn is coming."',
    steps: 0,
    clues: 0,
    startedAt: Date.now(),
    elapsedMs: 0,
    miraX: 640,
    miraTargetX: 640,
    walking: false,
    pendingAction: null,
    hover: null,
  };
}

export function hasItem(world, id) {
  return world.inventory.includes(id);
}

export function addItem(world, id) {
  if (!hasItem(world, id)) world.inventory.push(id);
}

export function cluesFound(world) {
  let n = 0;
  if (world.flags.rugLifted) n += 1;
  if (world.flags.keyFound) n += 1;
  if (world.flags.trunkOpen) n += 1;
  if (world.flags.lanternFilled) n += 1;
  if (world.flags.lanternLit) n += 1;
  return n;
}

/** Resolve a hotspot activation after Mira has walked to it. Returns the dialogue line. */
export function activateHotspot(world, hotspotId) {
  const f = world.flags;
  world.steps += 1;
  world.selected = null;
  let line;
  switch (hotspotId) {
    case 'rug':
      if (!f.rugLifted) {
        f.rugLifted = true;
        addItem(world, ITEMS.oil.id);
        line = 'Mira lifts the rug — a small bottle of lantern oil was hidden under it. "Lantern Oil" added to your pack.';
      } else {
        line = 'Just a faded rug. The floorboards underneath are bare now.';
      }
      break;
    case 'portrait':
      if (!f.keyFound) {
        f.keyFound = true;
        addItem(world, ITEMS.key.id);
        line = 'Behind the portrait of Grandmother Ada, a brass key hangs on a nail. "Brass Key" added to your pack.';
      } else {
        line = 'Grandmother Ada, keeper of this lighthouse. Her eyes seem to point at the dusty trunk.';
      }
      break;
    case 'trunk':
      if (!f.trunkOpen) {
        if (hasItem(world, ITEMS.key.id)) {
          f.trunkOpen = true;
          addItem(world, ITEMS.letter.id);
          addItem(world, ITEMS.matches.id);
          line = 'The brass key turns! Inside: Grandmother\'s letter, and a box of matches. "Letter" and "Matches" added to your pack.';
        } else {
          line = 'Locked tight. The keyhole is brass, old, and shaped like a tiny lighthouse.';
        }
      } else {
        line = 'The trunk stands open. Inside now: only dust, and the smell of sea salt.';
      }
      break;
    case 'lantern':
      if (!f.lanternLit) {
        if (!f.lanternFilled) {
          if (hasItem(world, ITEMS.oil.id)) {
            f.lanternFilled = true;
            line = 'Mira pours the oil into the lantern. It is full — now it only needs a flame.';
          } else {
            line = 'The brass lantern is dry as bone. It needs oil before it will burn.';
          }
        } else if (hasItem(world, ITEMS.matches.id)) {
          f.lanternLit = true;
          line = 'A match flares — the lantern catches! Warm light floods the attic, and the door\'s keyhole glints gold.';
        } else {
          line = 'The lantern is full of oil, but Mira has nothing to light it with.';
        }
      } else {
        line = 'The lantern burns warm and steady. Its light is the only dawn this attic has.';
      }
      break;
    case 'cat':
      line = lineFor('cat', world);
      break;
    case 'window':
      line = f.lanternLit
        ? 'Through the round window the sea is turning grey. Dawn is close — time to go.'
        : 'Moonlight falls through the round window onto the rug. Something under the rug catches the light…';
      break;
    case 'door':
      if (!f.lanternLit) {
        line = 'Too dark to see the lock. Mira needs light first — the lantern on the table.';
      } else {
        f.ended = true;
        f.letterRead = true;
        line = 'Mira reads the letter by lantern-light, turns the handle — and the attic door swings open onto the dawn. THE END.';
      }
      break;
    default:
      line = 'Nothing happens.';
  }
  world.dialogue = line;
  world.clues = cluesFound(world);
  return line;
}

/** Use a selected inventory item on a hotspot. Returns the dialogue line. */
export function useItemOn(world, itemId, hotspotId) {
  world.steps += 1;
  world.selected = null;
  let line;
  if (itemId === 'key' && hotspotId === 'trunk') return activateHotspot(world, 'trunk');
  if (itemId === 'oil' && hotspotId === 'lantern') return activateHotspot(world, 'lantern');
  if (itemId === 'matches' && hotspotId === 'lantern') return activateHotspot(world, 'lantern');
  if (itemId === 'letter' && hotspotId === 'door') {
    line = world.flags.lanternLit
      ? 'Mira holds the letter up to the lantern. "My dear Mira — the door was never locked against you." Open it!'
      : 'Too dark to read by. Light the lantern first.';
  } else if (itemId === 'candle' && hotspotId === 'lantern') {
    line = 'The candle is unlit too. The lantern needs oil and a match, not another wick.';
  } else {
    line = `That does not work — the ${ITEMS[itemId].name.toLowerCase()} has no business with the ${hotspotId}.`;
  }
  world.dialogue = line;
  return line;
}
