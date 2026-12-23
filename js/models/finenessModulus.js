// Fineness modulus of a 500 g sand sample.
//   r1 to r6  grams held on No. 4, 8, 16, 30, 50 and 100
// Pure function. mass is the running total in grams, cum the same in percent.
export function finenessModulus({ r1, r2, r3, r4, r5, r6 }) {
  const held = [r1, r2, r3, r4, r5, r6]; let sum = 0;
  if (!held.every((x) => Number.isFinite(x) && x >= 0) || held.reduce((a, x) => a + x, 0) > 500) throw new RangeError('invalid input');
  const mass = held.map((x) => { sum += x; return sum; }); const cum = mass.map((x) => x / 5);
  return { mass, cum, FM: cum.reduce((a, x) => a + x, 0) / 100 };
}
