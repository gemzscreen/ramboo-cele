// Trucks that keep an excavator busy.
//   k  buckets for one truck;  c  excavator cycle, s;  T  haul, dump and return, min
// Pure function. load, min;  exact number and count, rounded up.
export function truckFleet({ k, c, T }) {
  if (!([k, c, T].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const load = (k * c) / 60; const exact = (load + T) / load; return { load, cycle: load + T, exact, count: Math.ceil(exact - 1e-9) };
}
