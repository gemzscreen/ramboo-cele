// Prestressed square pile lifted level by two slings at 0.207L from its ends, or by one sling at 0.293L with the other end on the ground. Weight 24 kN/m^3, raised by 50 percent.
//   b  side, mm;  L  length, m;  Pe  prestressing force at the centroid, kN
// Pure function. M, largest moment with two slings, kN m;  f, least compression then, MPa;  L1, longest pile without tension with one sling, m.
export function liftedPile({ b, L, Pe }) {
  if (!([b, L, Pe].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const w0 = (24 * b * b) / 1e6; const w = 1.5 * w0; const Me = (w * (0.207 * L) ** 2) / 2; const Mm = (w * L * L) / 8 - (w * L * 0.207 * L) / 2; const M = Math.max(Me, Mm); const fp = (1000 * Pe) / (b * b); const S = b ** 3 / 6; const sb = (1e6 * M) / S; const M0 = (fp * S) / 1e6; return { w0, w, Me, Mm, M, fp, S, sb, f: fp - sb, M0, L1: Math.sqrt((2 * M0) / w) / 0.293 };
}
