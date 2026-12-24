// Explosive for each cubic metre of rock on a bench.
//   B  burden, S  spacing, H  height of the bench, J  drilling below the floor, T  stemming at the top, m;  d  hole, mm;  p  density of the explosive, kg/m^3
// Pure function. c, charge length, m;  q, kg per metre of charge;  Q, kg in a hole;  V, rock of a hole, m^3;  F, kg/m^3.
export function blastCharge({ B, S, H, J, T, d, p }) {
  if (!([B, S, H, J, T, d, p].every((x) => Number.isFinite(x) && x > 0) && T < H + J)) throw new RangeError('inputs out of range');
  const c = H + J - T; const q = (Math.PI * d * d * p) / 4e6; const V = B * S * H; return { c, q, Q: q * c, V, F: (q * c) / V };
}
