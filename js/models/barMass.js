// Mass of reinforcing bars to order.
//   db  diameter, mm;  n  number of bars;  L  length of each, m;  waste  allowance, %
// Pure function. unit kg for each meter, from a steel density of 7850 kg/m^3; mass in kg.
export function barMass({ db, n, L, waste }) {
  if (![db, n, L, waste].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const unit = (Math.PI * db * db * 7850) / 4e6; const net = unit * n * L; return { unit, net, mass: net * (1 + waste / 100) };
}
