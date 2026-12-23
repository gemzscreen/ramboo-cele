// Shear and moment along a beam under a uniform load and any number of point loads.
//   length    beam from x = 0 to x = length (m)
//   supports  [xA, xB] for a pin and a roller, or null for a beam fixed at x = 0
//   w         uniform load over the whole length (kN/m)   loads  [{ x, P }] downward (kN)
// Pure function, for the Live Figures. Sagging moment is positive. For the
// fixed beam RA is the reaction and MA the (hogging) moment at the wall.
export function beamDiagram({ length, supports = null, w = 0, loads = [] }) {
  if (!(Number.isFinite(length) && length > 0 && w >= 0)) throw new RangeError('invalid beam');
  if (loads.some(({ x, P }) => !(x >= 0 && x <= length && P >= 0))) throw new RangeError('a load is off the beam');
  if (supports && !(supports[0] >= 0 && supports[1] > supports[0] && supports[1] <= length)) throw new RangeError('invalid supports');
  const total = w * length + loads.reduce((s, l) => s + l.P, 0);
  const about0 = (w * length * length) / 2 + loads.reduce((s, l) => s + l.P * l.x, 0);
  let RA = total; let RB = 0; let MA = -about0; let ups;
  if (supports) {
    const [a, b] = supports;
    RB = (about0 - total * a) / (b - a); RA = total - RB; MA = 0;
    ups = [{ x: a, R: RA }, { x: b, R: RB }];
  } else ups = [{ x: 0, R: RA }];

  // V just left (side -1) or just right (side 1) of x.
  const V = (x, side = 1) => {
    const passed = (p) => p < x || (p === x && side > 0);
    return ups.reduce((s, u) => s + (passed(u.x) ? u.R : 0), 0) - w * x - loads.reduce((s, l) => s + (passed(l.x) ? l.P : 0), 0);
  };
  const M = (x) => MA + ups.reduce((s, u) => s + u.R * Math.max(0, x - u.x), 0) - (w * x * x) / 2 - loads.reduce((s, l) => s + l.P * Math.max(0, x - l.x), 0);

  // The extremes lie at the ends, loads and supports, or where V crosses zero.
  const breaks = [...new Set([0, length, ...ups.map((u) => u.x), ...loads.map((l) => l.x)])].sort((p, q) => p - q);
  const places = [...breaks];
  const shear = [[0, 0]];
  breaks.forEach((x, i) => {
    if (i > 0) shear.push([x, V(x, -1)]);
    shear.push([x, x === length ? 0 : V(x, 1)]);
    const next = breaks[i + 1];
    if (next !== undefined && w > 0) { const zero = x + V(x, 1) / w; if (zero > x && zero < next) places.push(zero); }
  });
  const pick = (list, f, better) => list.reduce((best, x) => (better(f(x), f(best)) ? x : best), list[0]);
  const xMax = pick(places, M, (p, q) => p > q + 1e-9); const xMin = pick(places, M, (p, q) => p < q - 1e-9);
  const vs = shear.map(([, v]) => v);
  return { RA, RB, MA, V, M, breaks, shear, Vmax: Math.max(...vs), Vmin: Math.min(...vs), Mmax: M(xMax), xMax, Mmin: M(xMin), xMin };
}
