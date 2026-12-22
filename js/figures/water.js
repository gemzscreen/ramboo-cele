// Hydraulics figures: barge, pipeline, rotating drum. Exam figures: givens only.
import { metres as m, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect } from './parts.js';

const surface = (x, y) => `<polygon class="fig-member" points="${x - 8},${y - 13} ${x + 8},${y - 13} ${x},${y - 2}"/>`;

// Side and end views at the deepest loading allowed (the freeboard is given,
// the draft is not labelled).
export function figBarge({ L, B, H, W, fb }) {
  const k = 34; const top = 56; const h = H * k; const wl = top + fb * k;
  const sx = 60; const sw = 280; const ex = 420; const ew = 110;
  const out = [rect('fig-water', 20, wl, 600, h - fb * k + 34), line('fig-ink', 20, wl, 620, wl)];
  out.push(rect('fig-member', sx, top, sw, h), rect('fig-member', ex, top, ew, h), surface(38, wl));
  out.push(verticalDimension({ x: ex + ew + 18, ys: [top, top + h], labels: [`${m(H)} m`] }));
  out.push(verticalDimension({ x: sx + 70, ys: [top, wl], labels: [''] }), dimText(sx + 82, wl + 22, `least freeboard ${m(fb)} m`));
  out.push(dimensionLine({ y: top + h + 52, xs: [sx, sx + sw], above: [], below: `${m(L)} m` }), dimensionLine({ y: top + h + 52, xs: [ex, ex + ew], above: [], below: `${m(B)} m` }));
  out.push(inkText(sx + sw / 2, 26, `Fully loaded, in seawater`, 'middle'), inkText(ex + ew / 2, 26, 'End view', 'middle'));
  return svgFigure({
    height: top + h + 84,
    label: `Rectangular barge ${m(L)} m long, ${m(B)} m wide and ${m(H)} m deep weighing ${W} kN empty, afloat in seawater with the least freeboard allowed, ${m(fb)} m.`,
    body: out.join(''),
  });
}

export function figPipeline({ D, L, Q, f }) {
  const y = 118; const x0 = 130; const x1 = 510;
  const out = [];
  out.push(rect('fig-wall', 40, y - 44, 90, 74), inkText(85, y - 56, 'pump', 'middle'));
  out.push(rect('fig-water', x1, y - 50, 96, 80), `<path class="fig-hole-open" d="M${x1},${y - 76} V${y + 30} H${x1 + 96} V${y - 76}"/>`, line('fig-ink', x1, y - 50, x1 + 96, y - 50), inkText(x1 + 48, y - 86, 'reservoir', 'middle'));
  out.push(rect('fig-member', x0, y - 11, x1 - x0, 22));
  out.push(line('fig-ink', 285, y, 345, y), `<polygon class="fig-ink-fill" points="358,${y} 344,${y - 6} 344,${y + 6}"/>`);
  out.push(inkText(320, y - 26, `Q = ${Q} L/s`, 'middle'));
  out.push(dimensionLine({ y: y + 52, xs: [x0, x1], above: [], below: `L = ${L} m` }));
  out.push(inkText(320, y + 108, `inside diameter ${D} mm, f = ${f}`, 'middle'));
  return svgFigure({
    height: y + 124,
    label: `Straight pipe ${L} m long and ${D} mm in inside diameter from a pumping station to a reservoir, carrying ${Q} L/s. Darcy friction factor ${f}.`,
    body: out.join(''),
  });
}

// Drawn at rest; the shape of the spinning surface is part of the question.
export function figRotatingDrum({ D, H, d, N }) {
  const k = 78; const cx = 280; const top = 66; const w = D * k; const h = H * k; const bot = top + h; const wl = bot - d * k;
  const left = cx - w / 2; const right = cx + w / 2;
  const out = [rect('fig-water', left, wl, w, bot - wl), line('fig-ink', left, wl, right, wl)];
  out.push(`<path class="fig-hole-open" d="M${left},${top} V${bot} H${right} V${top}"/>`, line('fig-guide', cx, 26, cx, bot + 10));
  out.push(`<path class="fig-arc" d="M${cx - 22},40 A22,8 0 0 0 ${cx + 20},44"/><polygon class="fig-ink-fill" points="${cx + 25},36 ${cx + 13},42 ${cx + 24},50"/>`, inkText(cx + 34, 40, `${N} rev/min`));
  out.push(verticalDimension({ x: right + 24, ys: [top, bot], labels: [`${m(H)} m`] }), verticalDimension({ x: left - 24, ys: [wl, bot], labels: [`${m(d)} m`], side: 'left' }));
  out.push(dimensionLine({ y: bot + 24, xs: [left, right], above: [], below: `${m(D)} m inside` }), dimText(620, bot + 44, 'water shown at rest', 'end'));
  return svgFigure({
    height: bot + 58,
    label: `Open cylindrical drum ${m(D)} m in inside diameter and ${m(H)} m high, holding water ${m(d)} m deep at rest, to be spun about its vertical axis at ${N} revolutions per minute.`,
    body: out.join(''),
  });
}
