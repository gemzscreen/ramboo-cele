// Scrapers that one pusher tractor can keep loading.
//   D  haul distance, m;  v, w  speed loaded and empty, km/h;  f  other time of a scraper with loading, p  time of the pusher for one scraper, min
// Pure function. T, cycle of a scraper, min;  x, ratio;  N, whole scrapers without waiting for the pusher.
export function pusherScrapers({ D, v, w, f, p }) {
  if (!([D, v, w, f, p].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const T = (0.06 * D) / v + (0.06 * D) / w + f; const x = T / p; return { T, x, N: Math.floor(x + 1e-9) };
}
