// Flat bar with fillet welds along both sides and across its end, E70 (482 MPa). NSCP 2015 Section 510.2.4.
//   b  width of the bar, l  length of one side weld, z  weld leg, mm;  F  factored pull, kN
// Pure function. u, design strength of the weld along its line, kN/mm;  S, of both side welds, E, of the end weld as if along its line, G, H, the two sums of the code, P, the larger, kN;  n, length of each side weld with no end weld, mm.
export function weldThreeSides({ b, l, z, F }) {
  if (!([b, l, z, F].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const u = (0.75 * 0.6 * 482 * 0.707 * z) / 1000; const S = 2 * l * u; const E = b * u; const G = S + E; const H = 0.85 * S + 1.5 * E; return { u, S, E, G, H, P: Math.max(G, H), n: F / (2 * u) };
}
