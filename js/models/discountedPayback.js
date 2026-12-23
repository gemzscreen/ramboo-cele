// Years until equal yearly savings pay back a purchase with interest.
//   P  price, A  yearly saving, same unit;  i  percent a year
// Pure function. simple, years without interest;  n, years with it.
export function discountedPayback({ P, A, i }) {
  if (!([P, A, i].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const j = i / 100; if (P * j >= A) throw new RangeError('never paid back'); return { simple: P / A, n: -Math.log(1 - (P * j) / A) / Math.log(1 + j) };
}
