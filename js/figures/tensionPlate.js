// Flat bar in tension with one row of bolt holes: face view and edge view.
// Exam figure: givens only.
import { svgFigure, verticalDimension, dimText, line, rect, loadArrow } from './parts.js';

export function figTensionPlate({ w, t, n, dh }) {
  const k = 0.6; const x0 = 90; const x1 = 480; const xh = 390; const top = 50;
  const wide = w * k; const thick = t * k; const edge = top + wide + 40;
  const out = [rect('fig-member', x0, top, x1 - x0, wide), line('fig-guide', xh, top - 6, xh, top + wide + 6)];
  for (let i = 0; i < n; i++) out.push(`<circle class="fig-hole" cx="${xh}" cy="${top + (wide * (i + 0.5)) / n}" r="${(dh / 2) * k}"/>`);
  out.push(line('fig-dim', xh - 40, top - 8, xh - 5, top + wide / (2 * n) - 6), dimText(xh - 44, top - 14, `${n} holes, ${dh} mm for net area`, 'end'));
  out.push(loadArrow(x0 - 2, top + wide / 2, 24, top + wide / 2, 'T', 44, top + wide / 2 - 14));
  out.push(verticalDimension({ x: x1 + 22, ys: [top, top + wide], labels: [`${w} mm`] }));
  out.push(rect('fig-member', x0, edge, x1 - x0, thick), dimText(x1 + 22, edge + thick / 2 + 6, `t = ${t} mm`));
  return svgFigure({
    height: edge + thick + 22,
    label: `Flat steel bar ${w} mm wide and ${t} mm thick pulled in tension, with ${n} bolt holes in one row across its width, each taken as ${dh} mm for net area.`,
    body: out.join(''),
  });
}
