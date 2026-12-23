// Three reservoirs joined at J, each by a pipe 1000 m long. Darcy factor 0.02, small losses and velocity heads neglected.
//   zA, zB, zC  water levels, m;  DA, DB, DC  pipe diameters, mm
// Pure function. HJ, level to which water would rise at J, m;  QA, QB, QC, L/s, positive toward J.
export function threeLevels({ zA, zB, zC, DA, DB, DC }) {
  if (!([zA, zB, zC].every(Number.isFinite) && [DA, DB, DC].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const z = [zA, zB, zC]; const K = [DA, DB, DC].map((D) => 1000 * Math.sqrt((Math.PI ** 2 * 9.81 * (D / 1000) ** 5) / (8 * 0.02 * 1000)));
  const flow = (H) => z.map((q, i) => Math.sign(q - H) * K[i] * Math.sqrt(Math.abs(q - H))); let lo = Math.min(...z); let hi = Math.max(...z);
  for (let j = 0; j < 80; j++) { const H = (lo + hi) / 2; if (flow(H).reduce((a, b) => a + b, 0) > 0) lo = H; else hi = H; }
  const HJ = (lo + hi) / 2; const [QA, QB, QC] = flow(HJ); return { HJ, QA, QB, QC };
}
