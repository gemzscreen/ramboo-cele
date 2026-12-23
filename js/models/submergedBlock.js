// A solid block weighed in air and hanging under fresh water, then in another liquid.
//   Wa  weight in air, kN;  Ww  force on the sling in fresh water, kN;  s  specific gravity of the liquid
// Pure function. Volume in m^3, forces in kN.
export function submergedBlock({ Wa, Ww, s }) {
  if (![Wa, Ww, s].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(Wa > Ww)) throw new RangeError('the block must weigh more in air than in water');
  const lift = Wa - Ww;
  return { lift, V: lift / 9.81, SG: Wa / lift, Wl: Wa - s * lift };
}
