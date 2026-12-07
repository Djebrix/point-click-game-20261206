// Scene layout, palette and item catalogue for The Lantern Keeper's Attic.
// One job: constants. No logic lives here.
export const VIEW = { width: 1280, height: 720 };

export const PALETTE = {
  wall: '#6b4a2f',
  wallDark: '#4a2f1d',
  floor: '#7a5230',
  floorDark: '#5d3c22',
  beam: '#3d2716',
  rugRed: '#8e2f32',
  rugGold: '#d9a441',
  trunkBrown: '#5a3a1e',
  brass: '#d9a441',
  brassDark: '#9a7422',
  moon: '#f2e6b8',
  night: '#1c2438',
  coat: '#2e6f6a',
  scarf: '#c0392b',
  skin: '#e8b98a',
  hair: '#3a2415',
  ink: '#f5ead2',
  dim: '#c9b18c',
};

export const ITEMS = {
  watch: { id: 'watch', name: 'Pocket Watch', color: '#d9a441', glyph: '◷' },
  candle: { id: 'candle', name: 'Candle', color: '#f5ead2', glyph: '🕯' },
  oil: { id: 'oil', name: 'Lantern Oil', color: '#7a5a1e', glyph: '◍' },
  key: { id: 'key', name: 'Brass Key', color: '#d9a441', glyph: '⚿' },
  letter: { id: 'letter', name: 'Letter', color: '#f5ead2', glyph: '✉' },
  matches: { id: 'matches', name: 'Matches', color: '#c0392b', glyph: '♨' },
};

// Hotspots: id, label, rect in scene coordinates, default verb.
export const HOTSPOTS = [
  { id: 'door', label: 'Wooden Door', verb: 'Open', x: 36, y: 200, w: 150, h: 400 },
  { id: 'rug', label: 'Faded Rug', verb: 'Lift', x: 220, y: 520, w: 260, h: 80 },
  { id: 'trunk', label: 'Dusty Trunk', verb: 'Open', x: 520, y: 470, w: 210, h: 130 },
  { id: 'cat', label: 'Pip the Cat', verb: 'Talk', x: 700, y: 545, w: 100, h: 55 },
  { id: 'lantern', label: 'Brass Lantern', verb: 'Use', x: 800, y: 380, w: 180, h: 190 },
  { id: 'portrait', label: 'Old Portrait', verb: 'Look', x: 1030, y: 130, w: 170, h: 200 },
  { id: 'window', label: 'Round Window', verb: 'Look', x: 560, y: 60, w: 160, h: 140 },
];

export const WALK = { speed: 420, floorY: 600 };
