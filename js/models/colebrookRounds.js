// Darcy friction factor by repeated substitution in the Colebrook formula, two rounds from f = 0.02.
//   D  pipe, mm;  e  roughness, mm;  R  Reynolds number in units of 100,000
// Pure function. Re;  a, roughness term;  f1, f2, after one and two rounds;  f, final value.
export function colebrookRounds({ D, e, R }) {
  if (!([D, e, R].every((x) => Number.isFinite(x) && x > 0) && e < D)) throw new RangeError('inputs out of range');
  const Re = R * 1e5; const a = e / D / 3.7; const next = (f) => (-2 * Math.log10(a + 2.51 / (Re * Math.sqrt(f)))) ** -2; const f1 = next(0.02); const f2 = next(f1); let f = f2; for (let j = 0; j < 40; j++) f = next(f); return { Re, a, f1, f2, f };
}
