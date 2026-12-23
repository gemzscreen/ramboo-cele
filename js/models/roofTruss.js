// Roof truss of four equal panels, two slopes meeting at the ridge, posts at the lower joints, struts from the middle of each slope down to the middle of the span.
//   p  panel, h  height at the ridge, m;  P  load at each of the three upper joints, kN
// Pure function. R, reaction;  top, rafter next to the support (push), chord, bottom chord (pull), strut (push), post, middle post (pull), kN;  angle, degrees.
export function roofTruss({ p, h, P }) {
  if (!([p, h, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = Math.atan2(h, 2 * p); const R = 1.5 * P; const strut = P / (2 * Math.sin(q)); return { R, angle: (q * 180) / Math.PI, top: R / Math.sin(q), chord: R / Math.tan(q), strut, post: 2 * strut * Math.sin(q), upper: (R / Math.tan(q) - strut * Math.cos(q)) / Math.cos(q) };
}
