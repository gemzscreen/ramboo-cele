// Splice held by the grip of tightened bolts (slip-critical, NSCP 2015 section 510.3.8).
//   u  friction coefficient;  T  least bolt tension, kN;  ns  slip planes;  P  factored force, kN;  D = 1.13, filler factor 1, phi = 1.00 for standard holes
// Pure function. one, design slip strength of a bolt, kN;  x, bolts not rounded;  n, bolts, whole.
//   With pull N in the direction of the bolts, kN, on those n bolts: k, factor left for slip, and left, strength of the group, kN.
export function slipBolts({ u, T, ns, P, N }) {
  if (!([u, T, ns, P].every((x) => Number.isFinite(x) && x > 0) && N >= 0)) throw new RangeError('inputs out of range');
  const one = u * 1.13 * T * ns; const x = P / one; const n = Math.ceil(x - 1e-9); const k = Math.max(0, 1 - N / (1.13 * T * n)); return { one, x, n, k, all: n * one, left: n * one * k };
}
