// Push of fresh concrete on wall formwork, concrete acting as a liquid.
//   H  height of the pour (m)   L  length of the panel (m)   gc  unit weight (kN/m3)
// Pure function.
export function formPressure({ H, L, gc }) {
  if (![H, L, gc].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const base = gc * H; const perMetre = 0.5 * base * H;
  return { base, perMetre, F: perMetre * L };
}
