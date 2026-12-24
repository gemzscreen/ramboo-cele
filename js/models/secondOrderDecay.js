// Substance that disappears at a rate proportional to the square of what is left: dC/dt = -k C^2.
//   C0, C1  mg/L;  k  L/(mg h)
// Pure function. t, time from C0 to C1, h;  half, time to one half of C0, h.
export function secondOrderDecay({ C0, C1, k }) {
  if (!([C0, C1, k].every((x) => Number.isFinite(x) && x > 0) && C1 < C0)) throw new RangeError('inputs out of range');
  return { t: (1 / C1 - 1 / C0) / k, half: 1 / (k * C0) };
}
