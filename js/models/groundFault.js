// Person who touches a machine with a fault: the current shares between the ground rod of the machine and the person.
//   V  volts;  s  resistance of the ground at the source, e  of the ground rod of the machine, p  of the person with the shoes, ohm
// Pure function. q, both ways together, ohm;  U, voltage on the machine, V;  I, current through the person, mA;  F, whole fault current, A.
export function groundFault({ V, s, e, p }) {
  if (!([V, s, e, p].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = (e * p) / (e + p); const F = V / (s + q); const U = F * q; return { q, F, U, I: (1000 * U) / p };
}
