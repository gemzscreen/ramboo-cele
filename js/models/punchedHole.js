// Round hole punched through a plate.
//   D  punch, t  plate, mm;  ts  shear strength of the plate, sp  allowable compression of the punch, MPa
// Pure function. F, force, kN;  s, compression in the punch, MPa;  Dm, smallest punch, mm.
export function punchedHole({ D, t, ts, sp }) {
  if (!([D, t, ts, sp].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { F: (Math.PI * D * t * ts) / 1000, s: (4 * t * ts) / D, Dm: (4 * t * ts) / sp };
}
