// One-way analysis of variance for three groups of equal size.
//   n  tests in each group;  a, b, c  means, sa, sb, sc  standard deviations, MPa
// Pure function. B, mean square between the groups, W, within them, MPa^2;  F.
export function threeGroups({ n, a, b, c, sa, sb, sc }) {
  if (!([n, a, b, c, sa, sb, sc].every((x) => Number.isFinite(x) && x > 0) && n >= 2)) throw new RangeError('inputs out of range');
  const m = (a + b + c) / 3; const B = (n * ((a - m) ** 2 + (b - m) ** 2 + (c - m) ** 2)) / 2; const W = (sa * sa + sb * sb + sc * sc) / 3; return { m, B, W, F: B / W, dw: 3 * (n - 1) };
}
