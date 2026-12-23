// Compressive strength of a hollow block on its net area.
//   P  kN;  L, t  length and width, mm;  s  solid part, percent
// Pure function. gross, net, mm^2;  fg, fn, MPa.
export function blockNetStrength({ P, L, t, s }) {
  if (!([P, L, t, s].every((x) => Number.isFinite(x) && x > 0) && s <= 100)) throw new RangeError('inputs out of range');
  const gross = L * t; const net = (gross * s) / 100; return { gross, net, fg: (1000 * P) / gross, fn: (1000 * P) / net };
}
