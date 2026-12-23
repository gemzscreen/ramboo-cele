// Small chart of one result against one slider, for the Live Figures page. The dot is where the figure is now.
import { svgFigure, dimText, line } from './parts.js';

export const CHART = { x0: 70, x1: 610, y0: 26, y1: 196 };
export const chartValue = (px, min, max) => min + ((px - CHART.x0) / (CHART.x1 - CHART.x0)) * (max - min);

const short = (y) => (Math.abs(y) >= 1e5 ? `${(y / 1e6).toFixed(2)}M` : Math.abs(y) >= 1000 ? Math.round(y).toLocaleString('en-US') : String(Number(y.toPrecision(3)))).replace('-', '−');

export function figLiveChart({ points, now, xName, yName, xEnds, min, max }) {
  const { x0, x1, y0, y1 } = CHART; const ys = points.map((p) => p[1]).concat(now[1]).filter((y) => y !== null);
  let lo = Math.min(...ys, 0); let hi = Math.max(...ys, 0); if (hi - lo < 1e-9) hi = lo + 1;
  const X = (x) => x0 + ((x - min) / (max - min)) * (x1 - x0); const Y = (y) => y1 - ((y - lo) / (hi - lo)) * (y1 - y0);
  const runs = [[]]; for (const [x, y] of points) if (y === null) runs.push([]); else runs[runs.length - 1].push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`);
  const body = [line('fig-dim', x0, Y(0).toFixed(1), x1, Y(0).toFixed(1)), line('fig-dim', x0, y0, x0, y1), ...runs.filter((r) => r.length > 1).map((r) => `<polyline class="fig-line-shear" points="${r.join(' ')}"/>`),
    dimText(x0 - 8, y0 + 6, short(hi), 'end'), dimText(x0 - 8, y1 + 4, short(lo), 'end'), dimText(x0, y1 + 26, xEnds[0]), dimText(x1, y1 + 26, xEnds[1], 'end'), dimText((x0 + x1) / 2, y1 + 26, xName, 'middle'),
    now[1] === null ? '' : line('fig-guide', X(now[0]).toFixed(1), y0, X(now[0]).toFixed(1), y1) + `<circle class="fig-handle" cx="${X(now[0]).toFixed(1)}" cy="${Y(now[1]).toFixed(1)}" r="8"/>`];
  return svgFigure({ height: y1 + 38, label: `${yName} as ${xName} changes`, body: body.join('') });
}
