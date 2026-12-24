// Gate on two hinges, one above the other; only the lower one carries weight. A person hangs on the free end.
//   W  gate, w  person, N;  b  width of the gate, h  between the hinges, m
// Pure function. H, level force at each hinge, B, whole force at the lower hinge, F, force of a wheel under the free end that halves H, N.
export function gateHinges({ W, w, b, h }) {
  if (!([W, w, b, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const M = (W * b) / 2 + w * b; const H = M / h; return { M, H, B: Math.hypot(H, W + w), F: M / 2 / b };
}
