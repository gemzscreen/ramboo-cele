// Flat bar lapped on a gusset with two equal longitudinal fillet welds, LRFD.
//   b, t  bar width and thickness (mm)   w  weld leg (mm)   Pu  factored tension (kN)
//   Fexx  electrode strength (MPa)       Fy  bar yield stress (MPa)
// Pure function. Weld metal 0.60 Fexx on the throat 0.707w, phi = 0.75; bar yielding phi = 0.90.
export function filletLap({ b, t, w, Pu, Fexx, Fy }) {
  if (![b, t, w, Pu, Fexx, Fy].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const throat = 0.707 * w; const perMm = (0.75 * 0.6 * Fexx * throat) / 1000;
  const total = Pu / perMm;
  return { throat, perMm, total, each: total / 2, Ag: b * t, bar: (0.9 * Fy * b * t) / 1000 };
}
