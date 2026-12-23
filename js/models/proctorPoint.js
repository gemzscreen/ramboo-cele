// One point of a Proctor test in the 944 cm^3 mold, and the field check against it.
//   M  soil and mold, kg;  M0  mold, kg;  w  water content, %;  Gs  specific gravity
//   gf  moist unit weight in the field, kN/m^3;  wf  field water content, %
// Pure function. Unit weights in kN/m^3, saturation S and relative compaction RC in percent.
export function proctorPoint({ M, M0, w, Gs, gf, wf, g = 9.81 }) {
  if (![M, M0, w, Gs, gf, wf, g].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(M > M0)) throw new RangeError('the mold must hold soil');
  const moist = ((M - M0) * g) / 0.944; const dry = moist / (1 + w / 100); const e = (Gs * g) / dry - 1;
  if (!(e > 0)) throw new RangeError('no voids');
  const field = gf / (1 + wf / 100);
  return { moist, dry, e, S: (w * Gs) / e, field, RC: (100 * field) / dry };
}
