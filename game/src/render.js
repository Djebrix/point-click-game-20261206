// Painter: draws the whole attic scene on one canvas.
// One job: rendering. It reads the world and never changes it.
import { VIEW, PALETTE as P, HOTSPOTS, ITEMS, WALK } from './config.js';
import { ENDING_TEXT } from './dialogue.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function hotspotById(id) {
  return HOTSPOTS.find((h) => h.id === id);
}

function drawWindow(ctx, lit) {
  const w = hotspotById('window');
  const cx = w.x + w.w / 2, cy = w.y + w.h / 2;
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, 66, 0, Math.PI * 2); ctx.clip();
  const sky = ctx.createLinearGradient(0, cy - 66, 0, cy + 66);
  sky.addColorStop(0, lit ? '#3a4a6b' : '#10182b');
  sky.addColorStop(1, lit ? '#8a6a4a' : '#26324e');
  ctx.fillStyle = sky; ctx.fillRect(cx - 66, cy - 66, 132, 132);
  ctx.fillStyle = P.moon;
  ctx.beginPath(); ctx.arc(cx + 18, cy - 22, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(242,230,184,0.25)';
  ctx.beginPath(); ctx.arc(cx + 18, cy - 22, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#0d1526';
  ctx.beginPath(); ctx.moveTo(cx - 60, cy + 40); ctx.lineTo(cx - 20, cy + 10); ctx.lineTo(cx + 10, cy + 45); ctx.lineTo(cx + 55, cy + 15); ctx.lineTo(cx + 60, cy + 45); ctx.lineTo(cx - 60, cy + 45); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = P.beam; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(cx, cy, 66, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(cx - 66, cy); ctx.lineTo(cx + 66, cy); ctx.moveTo(cx, cy - 66); ctx.lineTo(cx, cy + 66); ctx.stroke();
}

function drawDoor(ctx, world) {
  const d = hotspotById('door');
  ctx.fillStyle = world.flags.ended ? '#2a1c10' : '#4a2f1d';
  ctx.fillRect(d.x, d.y, d.w, d.h);
  ctx.strokeStyle = '#2c1c0e'; ctx.lineWidth = 3;
  for (let i = 1; i < 4; i += 1) {
    ctx.beginPath(); ctx.moveTo(d.x + 14, d.y + i * 100); ctx.lineTo(d.x + d.w - 14, d.y + i * 100); ctx.stroke();
  }
  ctx.strokeStyle = '#241608'; ctx.strokeRect(d.x, d.y, d.w, d.h);
  ctx.fillStyle = P.brass;
  ctx.beginPath(); ctx.arc(d.x + d.w - 26, d.y + d.h / 2, 9, 0, Math.PI * 2); ctx.fill();
  if (world.flags.lanternLit) {
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.arc(d.x + d.w - 26, d.y + d.h / 2, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = P.brass;
    ctx.beginPath(); ctx.arc(d.x + d.w - 26, d.y + d.h / 2, 9, 0, Math.PI * 2); ctx.fill();
  }
  if (world.flags.ended) {
    const glow = ctx.createLinearGradient(d.x, 0, d.x + d.w, 0);
    glow.addColorStop(0, 'rgba(255,214,140,0.95)'); glow.addColorStop(1, 'rgba(255,190,110,0.55)');
    ctx.fillStyle = glow; ctx.fillRect(d.x + 6, d.y + 6, d.w - 12, d.h - 12);
  }
}

function drawRug(ctx, world) {
  const r = hotspotById('rug');
  ctx.fillStyle = P.rugRed; rr(ctx, r.x, r.y, r.w, r.h, 10); ctx.fill();
  ctx.strokeStyle = P.rugGold; ctx.lineWidth = 4; rr(ctx, r.x + 10, r.y + 10, r.w - 20, r.h - 20, 6); ctx.stroke();
  ctx.fillStyle = P.rugGold;
  ctx.beginPath(); ctx.arc(r.x + r.w / 2, r.y + r.h / 2, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.rugRed;
  ctx.beginPath(); ctx.arc(r.x + r.w / 2, r.y + r.h / 2, 7, 0, Math.PI * 2); ctx.fill();
  if (world.flags.rugLifted) {
    ctx.fillStyle = 'rgba(20,12,6,0.55)';
    ctx.beginPath(); ctx.moveTo(r.x + r.w - 70, r.y + r.h); ctx.lineTo(r.x + r.w, r.y + 18); ctx.lineTo(r.x + r.w, r.y + r.h); ctx.closePath(); ctx.fill();
  }
}

function drawTrunk(ctx, world) {
  const t = hotspotById('trunk');
  ctx.fillStyle = P.trunkBrown; rr(ctx, t.x, t.y, t.w, t.h, 8); ctx.fill();
  ctx.fillStyle = '#6e4a26'; rr(ctx, t.x, t.y, t.w, 34, 8); ctx.fill();
  ctx.strokeStyle = '#2c1c0e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(t.x + 60, t.y); ctx.lineTo(t.x + 60, t.y + t.h); ctx.moveTo(t.x + t.w - 60, t.y); ctx.lineTo(t.x + t.w - 60, t.y + t.h); ctx.stroke();
  ctx.fillStyle = world.flags.trunkOpen ? P.brass : '#7a5a1e';
  ctx.fillRect(t.x + t.w / 2 - 14, t.y + 22, 28, 22);
  if (world.flags.trunkOpen) {
    ctx.fillStyle = '#f5ead2';
    ctx.beginPath(); ctx.moveTo(t.x + 30, t.y + 6); ctx.lineTo(t.x + t.w - 30, t.y + 6); ctx.lineTo(t.x + t.w - 44, t.y - 26); ctx.lineTo(t.x + 44, t.y - 26); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8e2f32'; ctx.fillRect(t.x + t.w / 2 - 22, t.y - 20, 44, 12);
  }
}

function drawLanternTable(ctx, world) {
  const l = hotspotById('lantern');
  const tx = l.x - 10, tw = l.w + 20;
  ctx.fillStyle = '#4a2f1d'; ctx.fillRect(tx, 540, tw, 16);
  ctx.fillRect(tx + 16, 556, 14, 44); ctx.fillRect(tx + tw - 30, 556, 14, 44);
  if (world.flags.lanternLit) {
    const glow = ctx.createRadialGradient(l.x + l.w / 2, 460, 10, l.x + l.w / 2, 460, 260);
    glow.addColorStop(0, 'rgba(255,205,110,0.5)'); glow.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  }
  const cx = l.x + l.w / 2;
  ctx.fillStyle = P.brassDark; ctx.fillRect(cx - 34, 500, 68, 10);
  ctx.fillStyle = world.flags.lanternLit ? '#ffe9a8' : '#c9b18c';
  rr(ctx, cx - 28, 440, 56, 60, 8); ctx.fill();
  ctx.strokeStyle = P.brassDark; ctx.lineWidth = 4; rr(ctx, cx - 28, 440, 56, 60, 8); ctx.stroke();
  ctx.fillStyle = P.brassDark; ctx.fillRect(cx - 20, 424, 40, 16);
  ctx.beginPath(); ctx.arc(cx, 424, 16, Math.PI, 0); ctx.stroke();
  if (world.flags.lanternLit) {
    ctx.fillStyle = '#ffdf6b';
    ctx.beginPath(); ctx.moveTo(cx, 448); ctx.quadraticCurveTo(cx + 12, 468, cx, 486); ctx.quadraticCurveTo(cx - 12, 468, cx, 448); ctx.fill();
  }
}

function drawPortrait(ctx, world) {
  const p = hotspotById('portrait');
  ctx.fillStyle = P.brassDark; ctx.fillRect(p.x - 8, p.y - 8, p.w + 16, p.h + 16);
  ctx.fillStyle = '#2c4a5a'; ctx.fillRect(p.x, p.y, p.w, p.h);
  ctx.fillStyle = P.skin; ctx.beginPath(); ctx.arc(p.x + p.w / 2, p.y + 78, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d8d2c4'; ctx.beginPath(); ctx.arc(p.x + p.w / 2, p.y + 74, 36, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#20242c';
  ctx.beginPath(); ctx.arc(p.x + p.w / 2 - 13, p.y + 76, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(p.x + p.w / 2 + 13, p.y + 76, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath(); ctx.moveTo(p.x + p.w / 2 - 46, p.y + p.h); ctx.lineTo(p.x + p.w / 2 - 30, p.y + 122); ctx.lineTo(p.x + p.w / 2 + 30, p.y + 122); ctx.lineTo(p.x + p.w / 2 + 46, p.y + p.h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.brass; ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('ADA · KEEPER', p.x + p.w / 2, p.y + p.h - 12);
  if (world.flags.keyFound) {
    ctx.fillStyle = '#1c2438'; ctx.beginPath(); ctx.arc(p.x + 26, p.y + 40, 8, 0, Math.PI * 2); ctx.fill();
  }
}

function drawCat(ctx, world) {
  const c = hotspotById('cat');
  const bx = c.x + 10, by = c.y + c.h - 8;
  ctx.fillStyle = '#2b2b33';
  ctx.beginPath(); ctx.ellipse(bx + 34, by - 18, 34, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(bx + 62, by - 42, 17, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(bx + 50, by - 56); ctx.lineTo(bx + 54, by - 72); ctx.lineTo(bx + 62, by - 58); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(bx + 66, by - 58); ctx.lineTo(bx + 74, by - 72); ctx.lineTo(bx + 78, by - 56); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8b93a';
  ctx.beginPath(); ctx.arc(bx + 56, by - 44, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(bx + 68, by - 44, 3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2b2b33'; ctx.lineWidth = 6; ctx.beginPath();
  ctx.moveTo(bx + 4, by - 6); ctx.quadraticCurveTo(bx - 16, by - 30, bx + 2, by - 44); ctx.stroke();
  if (world.flags.lanternLit) {
    ctx.fillStyle = 'rgba(255,205,110,0.25)';
    ctx.beginPath(); ctx.arc(bx + 62, by - 42, 22, 0, Math.PI * 2); ctx.fill();
  }
}

function drawMira(ctx, world, t) {
  const x = world.miraX;
  const feet = WALK.floorY;
  const bob = world.walking ? Math.sin(t / 90) * 3 : Math.sin(t / 700) * 1.2;
  const hipY = feet - 46 + bob * 0.4;
  ctx.fillStyle = '#241608';
  ctx.beginPath(); ctx.ellipse(x, feet + 4, 34, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#241608'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  const step = world.walking ? Math.sin(t / 90) * 12 : 0;
  ctx.beginPath(); ctx.moveTo(x - 4, hipY + 6); ctx.lineTo(x - 12 + step, feet); ctx.moveTo(x + 6, hipY + 6); ctx.lineTo(x + 14 - step, feet); ctx.stroke();
  ctx.fillStyle = P.coat;
  ctx.beginPath(); ctx.moveTo(x - 20, hipY + 8); ctx.lineTo(x - 14, hipY - 34); ctx.lineTo(x + 16, hipY - 34); ctx.lineTo(x + 22, hipY + 8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = P.coat; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(x - 12, hipY - 28); ctx.lineTo(x - 26, hipY - 2); ctx.moveTo(x + 14, hipY - 28); ctx.lineTo(x + 28, hipY - 2); ctx.stroke();
  ctx.fillStyle = P.scarf; ctx.fillRect(x - 16, hipY - 36, 34, 9);
  ctx.fillStyle = P.skin; ctx.beginPath(); ctx.arc(x + 2, hipY - 52, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.hair;
  ctx.beginPath(); ctx.arc(x + 2, hipY - 56, 15, Math.PI, 0); ctx.fill();
  ctx.fillRect(x - 13, hipY - 58, 8, 26); ctx.fillRect(x + 9, hipY - 58, 8, 26);
  ctx.fillStyle = '#20242c'; ctx.beginPath(); ctx.arc(x + 7, hipY - 52, 2, 0, Math.PI * 2); ctx.fill();
}

function drawItemIcon(ctx, id, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineWidth = 2;
  if (id === 'watch') {
    ctx.strokeStyle = P.brass; ctx.fillStyle = '#f5ead2';
    ctx.beginPath(); ctx.arc(0, 0, s * 0.42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#241608'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -s * 0.26); ctx.moveTo(0, 0); ctx.lineTo(s * 0.18, 0); ctx.stroke();
  } else if (id === 'candle') {
    ctx.fillStyle = '#f5ead2'; ctx.fillRect(-s * 0.14, -s * 0.2, s * 0.28, s * 0.55);
    ctx.fillStyle = '#ffdf6b'; ctx.beginPath(); ctx.ellipse(0, -s * 0.32, s * 0.09, s * 0.16, 0, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'oil') {
    ctx.fillStyle = '#7a5a1e'; rr(ctx, -s * 0.24, -s * 0.3, s * 0.48, s * 0.65, s * 0.1); ctx.fill();
    ctx.fillStyle = '#d9a441'; ctx.fillRect(-s * 0.1, -s * 0.48, s * 0.2, s * 0.2);
  } else if (id === 'key') {
    ctx.strokeStyle = P.brass; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(-s * 0.14, -s * 0.1, s * 0.2, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s * 0.04, 0); ctx.lineTo(s * 0.42, s * 0.34); ctx.moveTo(s * 0.26, s * 0.18); ctx.lineTo(s * 0.3, s * 0.3); ctx.moveTo(s * 0.36, s * 0.28); ctx.lineTo(s * 0.4, s * 0.4); ctx.stroke();
  } else if (id === 'letter') {
    ctx.fillStyle = '#f5ead2'; ctx.fillRect(-s * 0.32, -s * 0.24, s * 0.64, s * 0.48);
    ctx.strokeStyle = '#8a7a5a'; ctx.beginPath(); ctx.moveTo(-s * 0.32, -s * 0.24); ctx.lineTo(0, s * 0.08); ctx.lineTo(s * 0.32, -s * 0.24); ctx.stroke();
  } else if (id === 'matches') {
    ctx.fillStyle = '#c0392b'; ctx.fillRect(-s * 0.3, -s * 0.26, s * 0.6, s * 0.52);
    ctx.strokeStyle = '#f5ead2'; ctx.beginPath(); ctx.moveTo(-s * 0.14, -s * 0.1); ctx.lineTo(s * 0.14, s * 0.2); ctx.moveTo(s * 0.14, -s * 0.1); ctx.lineTo(-s * 0.14, s * 0.2); ctx.stroke();
  }
  ctx.restore();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) { lines.push(line); line = word; } else { line = next; }
  }
  if (line) lines.push(line);
  return lines;
}

export function render(ctx, world, t) {
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  const wall = ctx.createLinearGradient(0, 0, 0, 620);
  wall.addColorStop(0, world.flags.lanternLit ? '#7a5636' : P.wall);
  wall.addColorStop(1, world.flags.lanternLit ? '#5d3c22' : P.wallDark);
  ctx.fillStyle = wall; ctx.fillRect(0, 0, VIEW.width, 620);
  ctx.fillStyle = P.beam;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(300, 0); ctx.lineTo(0, 150); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(VIEW.width, 0); ctx.lineTo(VIEW.width - 300, 0); ctx.lineTo(VIEW.width, 150); ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.floor;
  ctx.fillRect(0, 500, VIEW.width, 120);
  ctx.fillStyle = P.floorDark;
  for (let y = 522; y < 620; y += 24) ctx.fillRect(0, y, VIEW.width, 2);
  drawWindow(ctx, world.flags.lanternLit);
  drawDoor(ctx, world);
  drawRug(ctx, world);
  drawTrunk(ctx, world);
  drawLanternTable(ctx, world);
  drawPortrait(ctx, world);
  drawCat(ctx, world);
  drawMira(ctx, world, t);
  if (!world.flags.lanternLit) {
    const dark = ctx.createRadialGradient(640, 300, 120, 640, 360, 720);
    dark.addColorStop(0, 'rgba(8,10,24,0)'); dark.addColorStop(1, 'rgba(8,10,24,0.5)');
    ctx.fillStyle = dark; ctx.fillRect(0, 0, VIEW.width, 620);
  }
  if (world.hover) {
    const h = world.hover;
    ctx.strokeStyle = '#ffe9a8'; ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(h.x - 6, h.y - 6, h.w + 12, h.h + 12);
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(20,12,6,0.85)';
    ctx.font = 'bold 16px Georgia, serif';
    const label = `${h.verb} — ${h.label}`;
    const w = ctx.measureText(label).width + 24;
    const lx = Math.min(Math.max(h.x + h.w / 2 - w / 2, 8), VIEW.width - w - 8);
    rr(ctx, lx, h.y - 34, w, 26, 6); ctx.fill();
    ctx.fillStyle = '#ffe9a8'; ctx.textAlign = 'center';
    ctx.fillText(label, lx + w / 2, h.y - 16);
  }
  ctx.fillStyle = 'rgba(20,12,6,0.92)'; ctx.fillRect(0, 0, VIEW.width, 34);
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText("The Lantern Keeper's Attic", 14, 23);
  ctx.textAlign = 'right'; ctx.fillStyle = P.dim; ctx.font = '15px Georgia, serif';
  ctx.fillText(`Clues ${world.clues}/${5}   ·   Steps ${world.steps}`, VIEW.width - 14, 22);
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(20,12,6,0.92)'; ctx.fillRect(0, 620, VIEW.width, 52);
  ctx.fillStyle = P.ink; ctx.font = '16px Georgia, serif';
  const lines = wrapText(ctx, world.dialogue, VIEW.width - 32);
  lines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, 16, 642 + i * 20));
  ctx.fillStyle = '#241608'; ctx.fillRect(0, 672, VIEW.width, 48);
  ctx.fillStyle = P.dim; ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('PACK — click an object, then click the world to use it', 14, 690);
  world.inventory.forEach((id, i) => {
    const x = 330 + i * 150;
    const selected = world.selected === id;
    ctx.fillStyle = selected ? '#8e2f32' : '#3a2a1a';
    rr(ctx, x, 678, 140, 36, 6); ctx.fill();
    ctx.strokeStyle = selected ? '#ffe9a8' : '#6b4a2f'; ctx.lineWidth = 2;
    rr(ctx, x, 678, 140, 36, 6); ctx.stroke();
    drawItemIcon(ctx, id, x + 22, 696, 26);
    ctx.fillStyle = P.ink; ctx.font = '14px Georgia, serif';
    ctx.fillText(ITEMS[id].name, x + 40, 701);
  });
  if (world.flags.ended) {
    ctx.fillStyle = 'rgba(10,6,2,0.82)'; ctx.fillRect(0, 0, VIEW.width, VIEW.height);
    ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 44px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('THE END', VIEW.width / 2, 210);
    ctx.fillStyle = P.ink; ctx.font = 'italic 21px Georgia, serif';
    ENDING_TEXT.forEach((ln, i) => ctx.fillText(ln, VIEW.width / 2, 270 + i * 32));
    ctx.font = '17px Georgia, serif'; ctx.fillStyle = P.dim;
    ctx.fillText(`Solved in ${world.steps} steps — click anywhere to play again`, VIEW.width / 2, 450);
    ctx.textAlign = 'left';
  }
}
