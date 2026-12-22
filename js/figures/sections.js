// Concrete cross-sections. Exam figures: givens only.
import { metres as m, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, loadArrow } from './parts.js';

const bar = (x, y, r) => `<circle class="fig-ink-fill" cx="${x}" cy="${y}" r="${r}"/>`;

// Rectangular beam, tension steel only.
export function figRcBeam({ b, d, n, db }) {
  const k = 0.36; const cx = 250; const top = 16;
  const w = b * k; const left = cx - w / 2;
  const ySteel = top + d * k; const bottom = ySteel + 65 * k; // 65 mm below the bars is drawn only
  const inset = 50 * k;
  const out = [rect('fig-member', left, top, w, bottom - top)];
  for (let i = 0; i < n; i++) out.push(bar(left + inset + (i * (w - 2 * inset)) / (n - 1), ySteel, (db / 2) * k + 0.5));
  const xLast = left + w - inset;
  out.push(verticalDimension({ x: left - 24, ys: [top, ySteel], labels: [`d = ${d} mm`], side: 'left' }), line('fig-guide', left - 24, ySteel, left + inset - 8, ySteel));
  out.push(line('fig-dim', xLast + 8, ySteel, left + w + 34, ySteel), dimText(left + w + 40, ySteel + 6, `${n} bars, ${db} mm dia.`));
  out.push(dimensionLine({ y: bottom + 20, xs: [left, left + w], above: [], below: `b = ${b} mm` }));
  return svgFigure({
    height: bottom + 52,
    label: `Rectangular beam section ${b} mm wide with an effective depth of ${d} mm, reinforced near the bottom with ${n} bars of ${db} mm diameter in one layer.`,
    body: out.join(''),
  });
}

// Square tied column with bars spread evenly round the perimeter.
export function figRcColumn({ s, n, db }) {
  const k = 0.4; const cx = 250; const top = 16;
  const w = s * k; const left = cx - w / 2;
  const tie = 40 * k; const inset = tie + 5 + (db / 2) * k;
  const perSide = n / 4;                   // spaces between bars along one face
  const out = [rect('fig-member', left, top, w, w), rect('fig-tie', left + tie, top + tie, w - 2 * tie, w - 2 * tie, 5)];
  for (let i = 0; i <= perSide; i++) {
    for (let j = 0; j <= perSide; j++) {
      if (i % perSide !== 0 && j % perSide !== 0) continue;
      out.push(bar(left + inset + (i * (w - 2 * inset)) / perSide, top + inset + (j * (w - 2 * inset)) / perSide, (db / 2) * k + 0.5));
    }
  }
  out.push(verticalDimension({ x: left - 24, ys: [top, top + w], labels: [`${s} mm`], side: 'left' }));
  out.push(dimensionLine({ y: top + w + 20, xs: [left, left + w], above: [], below: `${s} mm` }));
  out.push(line('fig-dim', left + w - inset + 8, top + inset, left + w + 34, top + inset), dimText(left + w + 40, top + inset + 6, `${n} bars, ${db} mm dia.`));
  out.push(line('fig-dim', left + w - tie, top + w * 0.62, left + w + 34, top + w * 0.62), dimText(left + w + 40, top + w * 0.62 + 6, 'lateral ties'));
  return svgFigure({
    height: top + w + 52,
    label: `Square column section ${s} mm on a side with ${n} longitudinal bars of ${db} mm diameter spread round the perimeter inside lateral ties.`,
    body: out.join(''),
  });
}

// Prestressed beam: elevation with the tendon, and the section at midspan.
export function figPrestressRect({ b, h, L, P, e, w }) {
  const out = [];
  const xa = 60; const xb = 330; const yt = 96; const depth = 60; const yc = yt + depth / 2;
  const tendon = yc + (e / h) * depth;
  out.push(rect('fig-member', xa, yt, xb - xa, depth));
  out.push(`<polygon class="fig-member" points="${xa + 12},${yt + depth} ${xa},${yt + depth + 20} ${xa + 24},${yt + depth + 20}"/>`);
  out.push(`<circle class="fig-member" cx="${xb - 12}" cy="${yt + depth + 10}" r="9"/>`);
  out.push(line('fig-thin', xa - 10, yt + depth + 20, xa + 34, yt + depth + 20), line('fig-thin', xb - 34, yt + depth + 20, xb + 10, yt + depth + 20));
  out.push(line('fig-guide', xa, yc, xb, yc), line('fig-tendon', xa, tendon, xb, tendon));
  out.push('<g class="fig-load fig-udl">');
  out.push(`<line x1="${xa}" y1="54" x2="${xb}" y2="54"/>`);
  for (let i = 0; i <= 9; i++) {
    const x = xa + (i * (xb - xa)) / 9;
    out.push(`<line x1="${x}" y1="54" x2="${x}" y2="${yt - 8}"/><polygon points="${x},${yt - 1} ${x - 4},${yt - 9} ${x + 4},${yt - 9}"/>`);
  }
  out.push(`<text x="${xa}" y="44" text-anchor="start">w = ${w} kN/m</text></g>`);
  out.push(loadArrow(16, tendon, xa - 1, tendon, 'P', 28, tendon + 30), loadArrow(xb + 45, tendon, xb + 1, tendon, 'P', xb + 24, tendon + 30));
  out.push(dimensionLine({ y: yt + depth + 48, xs: [xa + 12, xb - 12], above: [], below: `L = ${m(L)} m` }));
  out.push(dimText(xa - 40, yt + depth + 100, `P = ${P} kN after losses`));

  const k = 0.2; const cx = 498; const top = 54; const sw = b * k; const sh = h * k;
  const mid = top + sh / 2; const right = cx + sw / 2;
  out.push(rect('fig-member', cx - sw / 2, top, sw, sh), line('fig-guide', cx - sw / 2, mid, right + 14, mid));
  out.push(bar(cx, mid + e * k, 5), line('fig-guide', cx + 6, mid + e * k, right + 14, mid + e * k));
  out.push(verticalDimension({ x: cx - sw / 2 - 13, ys: [top, top + sh], labels: [`${h} mm`], side: 'left' }));
  out.push(verticalDimension({ x: right + 13, ys: [mid, mid + e * k], labels: [`${e} mm`] }));
  out.push(dimensionLine({ y: top + sh + 18, xs: [cx - sw / 2, right], above: [], below: `${b} mm` }));
  out.push(inkText(cx, 32, 'Section', 'middle'));
  return svgFigure({
    height: 272,
    label: `Simply supported prestressed beam, span ${m(L)} m, section ${b} mm wide and ${h} mm deep, with a straight tendon ${e} mm below the centroid carrying ${P} kN after losses, under a uniform load of ${w} kN/m.`,
    body: out.join(''),
  });
}
