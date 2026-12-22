// Voids in the mineral aggregate of a compacted asphalt mix.
//   Gmb  bulk specific gravity of the mix   Gsb  bulk specific gravity of the aggregate   Pb  binder, % of the mix
// Pure function.
export function asphaltVma({ Gmb, Gsb, Pb }) {
  if (![Gmb, Gsb, Pb].every((x) => Number.isFinite(x) && x > 0) || Pb >= 100 || Gmb * (1 - Pb / 100) >= Gsb) throw new RangeError('invalid input');
  const Ps = 100 - Pb; const solid = (Gmb * Ps) / Gsb;
  return { Ps, solid, vma: 100 - solid };
}
