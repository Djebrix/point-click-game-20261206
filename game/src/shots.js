// Screenshot staging: deterministic scenes for the maker's screenshots.
// One job: put the real world into a fixed state per ?shot= name, so each
// screenshot is a genuine render of the game's own code at a fixed moment.
// start: fresh attic, two objects in the pack, intro line.
// play: mid-game — oil and key found, trunk open, letter and matches held,
//   lantern still dark, Pip hinting at the next step.
// end: lantern lit, letter read, door open onto the dawn.
import { createWorld } from './world.js';

export function stageShot(name, world) {
  if (name === 'play') {
    world.flags.rugLifted = true;
    world.flags.keyFound = true;
    world.flags.trunkOpen = true;
    world.inventory = ['watch', 'candle', 'oil', 'key', 'letter', 'matches'];
    world.dialogue = 'Pip: "You found her letter. The lantern on the table still needs oil and a flame, human."';
    world.clues = 3;
    world.steps = 4;
    world.miraX = 620;
    world.miraTargetX = 620;
  } else if (name === 'end') {
    world.flags.rugLifted = true;
    world.flags.keyFound = true;
    world.flags.trunkOpen = true;
    world.flags.lanternFilled = true;
    world.flags.lanternLit = true;
    world.flags.letterRead = true;
    world.flags.ended = true;
    world.inventory = ['watch', 'candle', 'oil', 'key', 'letter', 'matches'];
    world.dialogue = 'Mira reads the letter by lantern-light, turns the handle — and the attic door swings open onto the dawn. THE END.';
    world.clues = 5;
    world.steps = 7;
    world.miraX = 130;
    world.miraTargetX = 130;
  } else {
    world.dialogue = 'Mira: "Grandmother locked the attic door behind her. The lantern is dark — and dawn is coming."';
    world.miraX = 640;
    world.miraTargetX = 640;
  }
  world.walking = false;
  world.pendingAction = null;
  return world;
}

export function freshWorldForShot(name) {
  return stageShot(name, createWorld());
}
