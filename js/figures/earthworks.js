// Soil consistency scale, retaining wall and infinite slope. Exam figures:
// givens only.
import { metres as m, svgFigure, verticalDimension, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

// Water-content scale from 0 to 80 percent with the two limits.
export function figConsistency({ LL, PL, w, F }) {
  const x0 = 50; const y = 110; const X = (p) => x0 + p * 6.7;
  const mark = (p, label, up) => line('fig-ink', X(p), y - (up ? 40 : 0), X(p), y + (up ? 26 : 62)) + inkText(X(p), up ? y - 50 : y + 82, label, 'middle');
  const out = [rect('fig-soil', X(0), y, X(PL) - X(0), 26), rect('fig-member', X(PL), y, X(LL) - X(PL), 26), rect('fig-water', X(LL), y, X(80) - X(LL), 26)];
  out.push(line('fig-ink', X(0), y + 26, X(80), y + 26), mark(PL, `PL = ${PL}%`, true), mark(LL, `LL = ${LL}%`, true), mark(w, `natural w = ${w}%`, false));
  out.push(dimText(X(0), y + 50, '0'), dimText(X(80), y + 50, '80% water', 'end'));
  out.push(inkText(x0, 30, `Passing No. 200 sieve: ${F}%`));
  return svgFigure({ height: y + 98, label: `Water content scale of the soil: plastic limit ${PL} percent, natural water content ${w} percent, liquid limit ${LL} percent. ${F} percent passes the number 200 sieve.`, body: out.join('') });
}

export function figRetainingWall({ H, gamma, phi, q }) {
  const k = 27; const top = 92; const h = H * k; const bot = top + h; const wx = 200; const end = 560;
  const out = [rect('fig-soil', wx, top, end - wx, h), `<polygon class="fig-wall" points="${wx - 24},${top} ${wx},${top} ${wx},${bot} ${wx - 44},${bot}"/>`];
  for (let x = wx + 14; x <= end - 6; x += 38) out.push(loadArrow(x, top - 36, x, top - 2));
  out.push(`<g class="fig-load">${line('fig-load-top', wx + 14, top - 36, wx + 14 + 38 * Math.floor((end - 20 - wx) / 38), top - 36)}</g>`);
  out.push(inkText((wx + end) / 2, top - 48, `surcharge q = ${q} kPa`, 'middle'), line('fig-ink', wx, top, end, top), ground(100, end, bot));
  out.push(inkText((wx + end) / 2, top + h / 2 - 8, 'dry sand', 'middle'), inkText((wx + end) / 2, top + h / 2 + 18, `γ = ${gamma} kN/m³, φ = ${phi}°`, 'middle'));
  out.push(verticalDimension({ x: wx - 72, ys: [top, bot], labels: [`${m(H)} m`], side: 'left' }));
  return svgFigure({ height: bot + 24, label: `Smooth vertical retaining wall ${m(H)} m high with level dry sand behind it, unit weight ${gamma} kN/m³ and friction angle ${phi} degrees, carrying a uniform surcharge of ${q} kPa.`, body: out.join('') });
}

export function figInfiniteSlope({ H, beta, c, phi, gamma, gsat }) {
  const a = (beta * Math.PI) / 180; const x0 = 70; const x1 = 480; const t = 30 + 12 * H; const rise = (x1 - x0) * Math.tan(a);
  const yTop = 40; const yl = yTop + rise;               // ground at the left end
  const out = [
    `<polygon class="fig-soil" points="${x0},${yl} ${x1},${yTop} ${x1},${yTop + t} ${x0},${yl + t}"/>`,
    `<polygon class="fig-wall" points="${x0},${yl + t} ${x1},${yTop + t} ${x1},${yl + t + 26} ${x0},${yl + t + 26}"/>`,
    line('fig-ink', x0, yl, x1, yTop), line('fig-ink', x0, yl + t, x1, yTop + t),
    verticalDimension({ x: x1 + 22, ys: [yTop, yTop + t], labels: [`${m(H)} m`] }),
    line('fig-guide', x0, yl, x0 + 110, yl), `<path class="fig-arc" d="M${x0 + 84},${yl} A84,84 0 0 0 ${(x0 + 84 * Math.cos(a)).toFixed(1)},${(yl - 84 * Math.sin(a)).toFixed(1)}"/>`, dimText(x0 + 94, yl - 9, `${beta}°`),
    inkText(400, yl + t + 10, 'rock', 'middle'),
    inkText(x0, yl + t + 58, `soil: c = ${c} kPa, φ = ${phi}°`), inkText(x0, yl + t + 84, `γ = ${gamma} kN/m³, saturated ${gsat} kN/m³`),
  ];
  return svgFigure({ height: yl + t + 98, label: `Long slope at ${beta} degrees with soil ${m(H)} m thick, measured vertically, over rock parallel to the ground. Cohesion ${c} kPa, friction angle ${phi} degrees, unit weight ${gamma} kN/m³, saturated ${gsat} kN/m³.`, body: out.join('') });
}
