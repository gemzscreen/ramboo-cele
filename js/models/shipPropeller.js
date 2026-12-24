// Ship propeller by the momentum of the water (ideal). Speeds measured from the ship; the water passes the propeller at the mean speed.
//   V1  water that comes, V2  water that leaves, m/s;  D  diameter, m;  s  specific gravity of the water
// Pure function. Q, flow, m^3/s;  T, thrust, kN;  P, power given to the water, kW;  n, efficiency, %.
export function shipPropeller({ V1, V2, D, s }) {
  if (!([V1, V2, D, s].every((x) => Number.isFinite(x) && x > 0) && V2 > V1)) throw new RangeError('inputs out of range');
  const V = (V1 + V2) / 2; const Q = (V * Math.PI * D * D) / 4; const T = s * Q * (V2 - V1); return { V, Q, T, P: T * V, n: (100 * V1) / V };
}
