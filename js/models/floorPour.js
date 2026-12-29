// Pouring the concrete of a floor with mixer trucks of 6 m³ and a pump. Trucks are sent off evenly and all are taken as full but the last.
//   A  floor, m²;  t  thickness, mm;  N  trucks;  trip  from leaving the site to being back with a full load, min;  pump  m³/h.  5% waste.
// Pure function. V, concrete to order, m³;  loads;  u, unloading, min;  beat, from truck to truck, gap, pump waiting, min;  need, trucks that keep the pump busy, never more than the loads;  T, whole pour, h.
export function floorPour({ A, t, N, trip, pump }) {
  if (!([A, t, N, trip, pump].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const V = (1.05 * A * t) / 1000; const loads = Math.ceil(V / 6 - 1e-9); const u = 360 / pump; const need = Math.min(loads, Math.ceil((trip + u) / u - 1e-9)); const beat = N >= need ? u : (trip + u) / N; return { V, loads, u, beat, gap: beat - u, need, T: ((loads - 1) * beat + ((V - 6 * (loads - 1)) * 60) / pump) / 60 };
}
