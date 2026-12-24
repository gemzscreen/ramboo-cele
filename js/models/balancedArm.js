// Prestressed cantilever whose parabolic tendon (level at the free end, e above the middle at the wall) balances the dead load.
//   L  length, m;  b, h  section, e  mm;  w  dead load with the beam, kN/m
// Pure function. P, tendon force, kN;  f, even stress, MPa;  wl, live load on the whole length that takes the top at the wall to zero, kN/m.
export function balancedArm({ L, b, h, e, w }) {
  if (!([L, b, h, e, w].every((x) => Number.isFinite(x) && x > 0) && e < h / 2)) throw new RangeError('inputs out of range');
  const P = (1000 * w * L * L) / (2 * e); const f = (1000 * P) / (b * h); return { P, f, wl: (f * b * h * h) / 3e6 / (L * L) };
}
