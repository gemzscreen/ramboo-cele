// Concrete breakout of one cast-in headed bolt in tension near one edge, cracked concrete (NSCP 2015, Section 417.4.2), phi = 0.70.
//   hef  effective depth, ca  distance to the edge, mm;  fc  MPa
// Pure function. Nb, basic strength far from edges, Nd, design strength near the edge, kN;  he, depth that gives the same design strength far from edges, mm.
export function headedAnchor({ hef, ca, fc }) {
  if (!([hef, ca, fc].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Nb = (10 * Math.sqrt(fc) * hef ** 1.5) / 1000; const ce = Math.min(ca, 1.5 * hef); const A0 = 9 * hef * hef; const A = (ce + 1.5 * hef) * 3 * hef; const ed = 0.7 + (0.3 * ce) / (1.5 * hef); return { Nb, A0, A, ratio: A / A0, ed, Nd: 0.7 * (A / A0) * ed * Nb, he: hef * ((A / A0) * ed) ** (2 / 3) };
}
