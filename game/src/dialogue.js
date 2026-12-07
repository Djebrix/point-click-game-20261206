// Dialogue: every line the game speaks, including Pip the cat.
// One job: words. Pip remembers what Mira has done, so his lines change
// with the world's flags — the NPC memory the story is built on.
export function lineFor(kind, world) {
  const f = world.flags;
  if (kind === 'cat') {
    if (f.lanternLit) return 'Pip: "Mrrp! The light is back, human. The door is waiting — go on, I will guard the attic."';
    if (f.trunkOpen) return 'Pip: "You found her letter. The lantern on the table still needs oil and a flame, human."';
    if (f.keyFound) return 'Pip: "A key! The trunk has been waiting years for it. Open it, human."';
    if (f.rugLifted) return 'Pip: "Oil! Good. But the portrait has been hiding something too — look behind it."';
    return 'Pip: "Mrrp. The rug smells of oil, human. Lift it."';
  }
  return '';
}

export const INTRO_LINE = 'Mira: "Grandmother locked the attic door behind her. The lantern is dark — and dawn is coming."';

export const ENDING_TEXT = [
  '"My dear Mira —',
  'the door was never locked against you.',
  'Light the lantern, read this, and come home.',
  '— Ada, Keeper of the Light"',
];
