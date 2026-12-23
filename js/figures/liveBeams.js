// Beams of the Live Figures: loads, reactions, shear and moment diagrams.
import { formatSig } from '../engine/format.js';
import { svgFigure, pointLoad, rollerAt, fixedWall, dimensionLine, GEOMETRY, BEAM_BOTTOM } from './beamParts.js';
import { line } from './parts.js';

const { x0, x1, beamTop, beamHeight } = GEOMETRY;
const n3 = (v) => formatSig(Math.abs(v) < 0.05 ? 0 : v, 3);
const letter = (x, y, text, cls = '') => `<text class="fig-letter${cls}" x="${x}" y="${y}" text-anchor="middle">${text}</text>`;
const pin = (x) => `<polygon class="fig-member" points="${x},${BEAM_BOTTOM} ${x - 13},${BEAM_BOTTOM + 22} ${x + 13},${BEAM_BOTTOM + 22}"/>${line('fig-thin', x - 20, BEAM_BOTTOM + 22, x + 20, BEAM_BOTTOM + 22)}`;

export const beamX = (x, length) => x0 + (x / length) * (x1 - x0);
export const beamFromX = (px, length) => ((px - x0) / (x1 - x0)) * length;

//   length, supports (null: fixed at A), w     r  the result of beamDiagram
//   loads  [{ x, P, drag, side }]  (side of the label)                dims  { xs, above, below } in metres
//   refs  { V, M, up }  largest shear and total moment range on the sliders, and the share of it above the axis
export function figLiveBeam({ length, supports, w, loads, r, dims, refs, label }) {
  const X = (x) => beamX(x, length);
  const out = [];
  if (supports) out.push(pin(X(supports[0])), rollerAt(X(supports[1])), letter(X(supports[0]) - 26, BEAM_BOTTOM + 20, 'A'), letter(X(supports[1]) + 28, BEAM_BOTTOM + 20, 'B'));
  else out.push(fixedWall(x0, 'left'));
  out.push(`<rect class="fig-member" x="${x0 - (supports ? 8 : 0)}" y="${beamTop}" width="${x1 - x0 + (supports ? 16 : 0)}" height="${beamHeight}"/>`);
  if (w > 0) {
    let s = `<line x1="${x0}" y1="76" x2="${x1}" y2="76"/>`;
    for (let i = 0; i <= 12; i++) { const x = x0 + (i * (x1 - x0)) / 12; s += `<line x1="${x}" y1="76" x2="${x}" y2="${beamTop - 7}"/><polygon points="${x},${beamTop - 1} ${x - 4},${beamTop - 8} ${x + 4},${beamTop - 8}"/>`; }
    out.push(`<g class="fig-load fig-udl">${s}</g>`);
  }
  for (const l of loads) out.push(pointLoad({ x: X(l.x), top: 30, label: `${l.P} kN`, handle: l.drag, side: l.side }));

  let y = BEAM_BOTTOM + 34;
  if (supports) {
    for (const [i, R] of [r.RA, r.RB].entries()) {
      const x = X(supports[i]); const up = R >= 0;
      out.push(line('fig-ink', x, y + 34, x, y + 6), `<polygon class="fig-ink-fill" points="${up ? `${x},${y + 2} ${x - 6},${y + 15} ${x + 6},${y + 15}` : `${x},${y + 38} ${x - 6},${y + 25} ${x + 6},${y + 25}`}"/>`,
        `<text class="fig-text" x="${x + (i ? 12 : -12)}" y="${y + 58}" text-anchor="middle">${n3(R)} kN</text>`);
    }
    y += 68;
  } else y += 24;
  out.push(dimensionLine({ y: y + 24, xs: dims.xs.map(X), above: dims.above, below: dims.below }));

  // Shear
  const sV = 46 / refs.V; const yV = y + 122;
  out.push(line('fig-thin', x0, yV, x1, yV), letter(40, yV + 6, 'V', ' fig-shear-text'),
    `<path class="fig-shear" d="M${x0},${yV} ${r.shear.map(([x, v]) => `L${X(x)},${yV - v * sV}`).join(' ')} Z"/>`);
  const at = (value) => X(r.shear.find(([, v]) => v === value)[0]);
  const side = (x) => (x > (x0 + x1) / 2 ? [x - 6, 'end'] : [x + 6, 'start']);
  for (const [v, dy] of [[r.Vmax, -7], [r.Vmin, 20]]) {
    if (Math.abs(v) < 0.05) continue;
    const [x, anchor] = side(at(v));
    out.push(`<text class="fig-text fig-shear-text" x="${x}" y="${yV - v * sV + dy}" text-anchor="${anchor}">${v > 0 ? '+' : ''}${n3(v)}</text>`);
  }

  // Moment
  const sM = 110 / refs.M; const yM = yV + 46 + 42 + 110 * refs.up;
  const xs = [...new Set([...Array.from({ length: 81 }, (_, i) => (i * length) / 80), ...r.breaks, r.xMax, r.xMin])].sort((p, q) => p - q);
  out.push(line('fig-thin', x0, yM, x1, yM), letter(40, yM + 6, 'M', ' fig-moment-text'),
    `<path class="fig-moment" d="M${x0},${yM} ${xs.map((x) => `L${X(x).toFixed(1)},${(yM - r.M(x) * sM).toFixed(1)}`).join(' ')} L${x1},${yM} Z"/>`);
  for (const [M, x, dy] of [[r.Mmax, r.xMax, -9], [r.Mmin, r.xMin, 22]]) {
    if (Math.abs(M) < 0.05) continue;
    const px = X(x); const anchor = px < x0 + 60 ? 'start' : px > x1 - 60 ? 'end' : 'middle';
    out.push(`<text class="fig-text fig-moment-text" x="${px + (anchor === 'start' ? 6 : 0)}" y="${yM - M * sM + dy}" text-anchor="${anchor}">${n3(M)} kN·m</text>`);
  }
  const bottom = yM + 110 * (1 - refs.up) + 30;
  for (const l of loads.filter((k) => k.drag)) out.push(line('fig-guide', X(l.x), BEAM_BOTTOM, X(l.x), bottom - 20));
  return svgFigure({ height: bottom, label: `${label} Largest moment ${n3(r.Mmax)} kN·m, smallest ${n3(r.Mmin)} kN·m.`, body: out.join('') });
}
