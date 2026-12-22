// Air voids in an asphalt core.
//   Wa  mass in air (g)   Ww  mass in water (g)   Gmm  maximum theoretical specific gravity
// Pure function; the core does not soak up water.
export function coreCompaction({ Wa, Ww, Gmm }) {
  if (![Wa, Ww, Gmm].every((x) => Number.isFinite(x) && x > 0) || Ww >= Wa) throw new RangeError('invalid input');
  const Gmb = Wa / (Wa - Ww);
  if (Gmb >= Gmm) throw new RangeError('denser than the voidless mix');
  return { Gmb, air: 100 * (1 - Gmb / Gmm) };
}
