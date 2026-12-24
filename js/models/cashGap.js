// Money that a contractor must bring in. Equal cost each month, billed at the end of the month with a markup; the owner holds back a part and pays one month later.
//   C  cost a month, million;  m  markup, h  held back, %;  n  months
// Pure function. b, bill, r, payment, million;  G, money of the contractor in the job at the end of month n, just before the payment that is due then, million;  G1, just after it.
export function cashGap({ C, m, h, n }) {
  if (!([C, m, h, n].every((x) => Number.isFinite(x) && x > 0) && Number.isInteger(n) && h < 100)) throw new RangeError('inputs out of range');
  const b = C * (1 + m / 100); const r = b * (1 - h / 100); const G = n * C - Math.max(0, n - 2) * r; return { b, r, G, G1: n * C - (n - 1) * r };
}
