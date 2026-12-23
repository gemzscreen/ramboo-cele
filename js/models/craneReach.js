// Mobile crane about to tip over its edge of support. The boom counts with the crane.
//   W  weight of the crane, kN;  a  its line of action behind the edge, m;  P  load, kN;  e  edge from the center of rotation, m
// Pure function. tip, reach from the edge at tipping, m;  safe, with 75 percent of the tipping load, from the edge, m;  R, from the center of rotation, m.
export function craneReach({ W, a, P, e }) {
  if (!([W, a, P, e].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const tip = (W * a) / P; const safe = 0.75 * tip; return { tip, safe, R: safe + e };
}
