// Clear height needed below a platform for a lanyard with a shock absorber.
//   Ll  lanyard   dd  its largest stretch   hd  harness ring above the feet   sm  margin   ha  anchor above the platform (m)
// Pure function.
export function fallClearance({ Ll, dd, hd, sm, ha }) {
  if (![Ll, dd, hd, sm, ha].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const below = Ll + dd + hd + sm; const clear = below - ha;
  if (clear <= 0) throw new RangeError('no clearance needed');
  return { below, clear };
}
