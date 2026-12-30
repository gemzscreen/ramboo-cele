// Head-office overhead that a delayed contract carries (allocation by billings).
//   P  billings of the contract, C  of the whole company in the same time, H  overhead of the head office in that time;  D  days of the contract, d  of them delay
// Pure function. a, share of the contract;  r, per day;  X, for the delay, thousand pesos. Other money in million pesos.
export function headOffice({ P, C, H, D, d }) {
  if (!([P, C, H, D, d].every((x) => Number.isFinite(x) && x > 0) && P <= C && d <= D)) throw new RangeError('inputs out of range');
  const a = (H * P) / C; return { a, r: a / D, X: (1000 * a * d) / D };
}
