// Simply supported one-way slab, strip 1 m wide, fy = 420 MPa, 20 mm cover.
//   L  span, m;  h  thickness, mm;  s, q  added dead load and live load, kPa;  db  bar diameter, mm;  fc  concrete strength, MPa
// Pure function. wu, factored load, kPa;  Mu, kN.m;  d, effective depth, mm;  As, steel needed, mm^2 per m;  gap, spacing of the bars, mm.
export function oneWaySlab({ L, h, s, q, db, fc }) {
  if (!([L, h, s, q, db, fc].every((x) => Number.isFinite(x) && x > 0) && h > 20 + db)) throw new RangeError('inputs out of range');
  const wu = 1.2 * (0.024 * h + s) + 1.6 * q; const Mu = (wu * L * L) / 8; const d = h - 20 - db / 2; const Rn = (Mu * 1e6) / (0.9 * 1000 * d * d); const k = 1 - (2 * Rn) / (0.85 * fc); if (!(k > 0)) throw new RangeError('slab too thin');
  const As = ((0.85 * fc) / 420) * (1 - Math.sqrt(k)) * 1000 * d; const Ab = (Math.PI * db * db) / 4; return { wu, Mu, d, As, a: (As * 420) / (850 * fc), Ab, gap: (1000 * Ab) / As, Amin: 1.8 * h };
}
