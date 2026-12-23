// Cable from a point on a river bank to a point downstream on the other bank, partly under water and partly on land.
//   w  width of the river, m;  L  distance downstream, m;  cw, cl  cost under water and on land, pesos for each meter
// Pure function. x, landing point of the cheapest route, m downstream of the point straight across;  cost, pesos.
export function riverCable({ w, L, cw, cl }) {
  if (!([w, L, cw, cl].every((x) => Number.isFinite(x) && x > 0) && cw > cl && (w * cl) / Math.sqrt(cw * cw - cl * cl) <= L)) throw new RangeError('inputs out of range');
  const x = (w * cl) / Math.sqrt(cw * cw - cl * cl); const total = (s) => cw * Math.hypot(w, s) + cl * (L - s); return { x, total, cost: total(x) };
}
