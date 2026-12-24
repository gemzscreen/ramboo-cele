// Surge tank on a tunnel after a sudden stop of the flow, without friction.
//   L  tunnel, Dt  its diameter, Ds  diameter of the tank, m;  V  speed in the tunnel, m/s;  Z  allowed rise, m
// Pure function. z, largest rise, m;  T, period of the swing, s;  Dn, least diameter of the tank for Z, m.
export function surgeTank({ L, Dt, Ds, V, Z }) {
  if (!([L, Dt, Ds, V, Z].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const s = Math.sqrt(L / 9.81); const z = V * (Dt / Ds) * s; return { s, z, T: 2 * Math.PI * (Ds / Dt) * s, Dn: (Ds * z) / Z };
}
