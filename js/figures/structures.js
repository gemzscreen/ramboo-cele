// Overhanging beam, arch, moving axles, T-sections and portal frame. Exam figures: givens only.
import { metres as m, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const pin = (x, y) => `<polygon class="fig-member" points="${x},${y} ${x - 13},${y + 22} ${x + 13},${y + 22}"/>${ground(x - 20, x + 22, y + 22)}`;
const roller = (x, y) => `<circle class="fig-member" cx="${x}" cy="${y + 11}" r="11"/>${ground(x - 20, x + 22, y + 22)}`;
// Uniform load from x1 to x2, down to the level y.
const spread = (x1, x2, top, y) => {
  const n = Math.max(6, Math.round((x2 - x1) / 40)); let s = line('', x1, top, x2, top);
  for (let i = 0; i <= n; i++) { const x = x1 + (i * (x2 - x1)) / n; s += `${line('', x, top, x, y - 8)}<polygon points="${x},${y - 1} ${x - 4},${y - 9} ${x + 4},${y - 9}"/>`; }
  return `<g class="fig-load fig-udl">${s.replace(/ class=""/g, '')}</g>`;
};

export function figOverhang({ L, c, w, P }) {
  const x0 = 60; const k = 480 / (L + c); const xb = x0 + L * k; const xe = x0 + 480; const y = 116;
  const out = [
    pin(x0, y + 14), roller(xb, y + 14), rect('fig-member', x0 - 6, y, 486, 14), spread(x0, xe, 78, y), `<g class="fig-load"><text x="${x0}" y="66">w = ${w} kN/m</text></g>`,
    loadArrow(xe - 3, 24, xe - 3, y - 1, `P = ${P} kN`, xe - 16, 34, 'end'),
    inkText(x0 - 14, y + 12, 'A', 'end'), inkText(xb - 18, y + 34, 'B', 'end'),
    dimensionLine({ y: y + 72, xs: [x0, xb, xe], above: [`${m(L)} m`, `${m(c)} m`], below: '' }),
  ];
  return svgFigure({ height: y + 92, label: `Beam on a pin at A and a roller at B, ${m(L)} m apart, with an overhang of ${m(c)} m past B. Uniform load of ${w} kN/m over the whole length and ${P} kN at the free end.`, body: out.join('') });
}

export function figArch({ L, h, a, w, P }) {
  const x0 = 80; const x1 = 540; const mid = 310; const rise = Math.max(70, Math.min(150, (460 * h) / L)); const top = 104; const base = top + rise; const xp = x0 + (460 * a) / L;
  const yAt = (x) => top + rise * ((x - mid) / 230) ** 2;
  const out = [
    `<path class="fig-ink-line" d="M${x0},${base} Q${mid},${top - rise} ${x1},${base}"/>`, pin(x0, base), pin(x1, base), `<circle class="fig-hole" cx="${mid}" cy="${top}" r="5"/>`,
    spread(x0, x1, 62, 84), `<g class="fig-load"><text x="${x1}" y="50" text-anchor="end">w = ${w} kN/m of span</text></g>`,
    loadArrow(xp, 20, xp, yAt(xp) - 2, `P = ${P} kN`, xp - 12, 32, 'end'), inkText(mid, top + 28, 'C', 'middle'), inkText(x0 - 18, base + 6, 'A', 'end'), inkText(x1 + 18, base + 6, 'B'),
    line('fig-guide', mid, top + 36, mid, base), dimText(mid + 10, Math.max(top + 54, base - 14), `rise ${m(h)} m`),
    line('fig-dim', x0, base + 48, xp, base + 48), line('fig-dim', x0 - 5, base + 54, x0 + 5, base + 42), line('fig-dim', xp - 5, base + 54, xp + 5, base + 42), dimText(xp + 14, base + 54, `${m(a)} m to P`),
    dimensionLine({ y: base + 78, xs: [x0, x1], above: [], below: `L = ${m(L)} m` }),
  ];
  return svgFigure({ height: base + 110, label: `Three-hinged parabolic arch with hinges at A, B and the crown C, span ${m(L)} m and rise ${m(h)} m. Uniform load of ${w} kN per metre of span and a load of ${P} kN at ${m(a)} m from A.`, body: out.join('') });
}

export function figMovingAxles({ L, P1, P2, s }) {
  const x0 = 90; const k = 460 / L; const y = 130; const xa = x0 + 110; const xb = xa + s * k;
  const out = [
    pin(x0, y + 14), roller(x0 + 460, y + 14), rect('fig-member', x0 - 8, y, 476, 14),
    loadArrow(xa, 62, xa, y - 1, `${P1} kN`, xa + 14, 50, 'end'), loadArrow(xb, 62, xb, y - 1, `${P2} kN`, xb - 14, 50),
    dimensionLine({ y: 88, xs: [xa, xb], above: [''], below: '' }), dimText((xa + xb) / 2, 112, `${m(s)} m`, 'middle'),
    dimensionLine({ y: y + 66, xs: [x0, x0 + 460], above: [], below: `L = ${m(L)} m` }),
  ];
  return svgFigure({ height: y + 98, label: `Two axles of ${P1} kN and ${P2} kN, ${m(s)} m apart, crossing a simple span of ${m(L)} m.`, body: out.join('') });
}

export function figTee({ b, tf, tw, hw, M }) {
  const k = 200 / (hw + tf); const cx = 230; const top = 60; const yf = top + tf * k; const bot = yf + hw * k; const bw = b * k; const ww = tw * k;
  const out = [
    `<path class="fig-member" d="M${cx - bw / 2},${top} H${cx + bw / 2} V${yf} H${cx + ww / 2} V${bot} H${cx - ww / 2} V${yf} H${cx - bw / 2} Z"/>`,
    dimText(cx, top - 26, `${b} mm`, 'middle'), dimensionLine({ y: top - 14, xs: [cx - bw / 2, cx + bw / 2], above: [], below: '' }),
    verticalDimension({ x: cx + bw / 2 + 24, ys: [top, yf, bot], labels: [`${tf} mm`, `${hw} mm`] }),
    dimensionLine({ y: bot + 18, xs: [cx - ww / 2, cx + ww / 2], above: [], below: `${tw} mm` }), inkText(cx + bw / 2 + 130, (top + bot) / 2 + 6, `M = ${M} kN·m`),
  ];
  return svgFigure({ height: bot + 52, label: `T-section with a flange ${b} mm by ${tf} mm on a web ${tw} mm thick and ${hw} mm high, in sagging bending under ${M} kN·m.`, body: out.join('') });
}

export function figTeeBeam({ bf, hf, bw, d, n, db }) {
  const k = 0.32; const cx = 270; const top = 60; const w = bf * k; const web = bw * k; const yf = top + hf * k; const ys = top + d * k; const bot = ys + 24;
  const out = [
    `<path class="fig-wall" d="M${cx - w / 2},${top} H${cx + w / 2} V${yf} H${cx + web / 2} V${bot} H${cx - web / 2} V${yf} H${cx - w / 2} Z"/>`,
    dimText(cx, top - 26, `${bf} mm`, 'middle'), dimensionLine({ y: top - 14, xs: [cx - w / 2, cx + w / 2], above: [], below: '' }),
    verticalDimension({ x: cx + w / 2 + 24, ys: [top, ys], labels: [`d = ${d} mm`] }), verticalDimension({ x: cx - w / 2 - 22, ys: [top, yf], labels: [`${hf} mm`], side: 'left' }),
    dimensionLine({ y: bot + 18, xs: [cx - web / 2, cx + web / 2], above: [], below: `${bw} mm` }), inkText(cx + web / 2 + 18, bot + 6, `${n} – ${db} mm bars`),
  ];
  const each = Math.ceil(n / 2);
  for (let i = 0; i < n; i++) { const row = i < each ? 0 : 1; const inRow = row ? n - each : each; const j = row ? i - each : i; out.push(`<circle class="fig-ink-fill" cx="${cx - web / 2 + 14 + (j * (web - 28)) / Math.max(1, inRow - 1)}" cy="${ys + (row ? -7 : 7)}" r="4.5"/>`); }
  return svgFigure({ height: bot + 52, label: `T-beam with a flange ${bf} mm wide and ${hf} mm thick, a web ${bw} mm wide, effective depth ${d} mm and ${n} bars of ${db} mm in two layers.`, body: out.join('') });
}

export function figPortal({ F, h, b }) {
  const x0 = 150; const k = 180; const top = 60; const bot = top + 150; const xs = [x0, x0 + k, x0 + 2 * k];
  const out = [
    rect('fig-member', x0 - 7, top, 2 * k + 14, 14), ...xs.map((x) => rect('fig-member', x - 7, top + 14, 14, bot - top - 14)), ...xs.map((x) => ground(x - 28, x + 30, bot)),
    loadArrow(x0 - 90, top + 7, x0 - 8, top + 7, `${F} kN`, x0 - 90, top - 8), ...xs.map((x, i) => inkText(x + 14, bot - 14, 'ABC'[i])),
    verticalDimension({ x: xs[2] + 44, ys: [top + 7, bot], labels: [`${m(h)} m`] }), dimensionLine({ y: bot + 40, xs, above: [], below: '' }),
    dimText((xs[0] + xs[1]) / 2, bot + 62, `${m(b)} m`, 'middle'), dimText((xs[1] + xs[2]) / 2, bot + 62, `${m(b)} m`, 'middle'),
  ];
  return svgFigure({ height: bot + 76, label: `One-storey frame with two bays of ${m(b)} m, columns A, B and C ${m(h)} m high fixed at the base, and a horizontal load of ${F} kN at the beam from the left.`, body: out.join('') });
}
