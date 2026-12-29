// Pit that collects waste water below the sewer, with a pump on float switches.
//   qi  inflow, qp  pump, L/s;  V  water between the two switches, L;  t  minutes since the pump last stopped
//   The pit has 1.2 m² of floor and 0.3 m of water below the lower switch. 600 L above the upper switch it runs over.
// Pure function. vol  water above the lower switch, L;  level  depth in the pit, m;  tf, te  time to fill and to empty, min;  starts  per hour;  on  pump running;  over  water spilled, L.  te and starts are null when the pump cannot follow.
export function liftPit({ qi, qp, V, t }) {
  if (!([qi, qp, V, t].every((x) => Number.isFinite(x) && x >= 0) && qi > 0 && qp > 0 && V > 0)) throw new RangeError('inputs out of range');
  const tf = V / qi / 60; const ok = qp > qi; const te = ok ? V / (qp - qi) / 60 : null; let vol; let on; let over = 0;
  if (ok) { const s = t % (tf + te); on = s > tf; vol = on ? V - (qp - qi) * 60 * (s - tf) : qi * 60 * s; } else { on = t > tf; const high = on ? V + (qi - qp) * 60 * (t - tf) : qi * 60 * t; vol = Math.min(high, V + 600); over = high - vol; }
  return { vol, level: 0.3 + vol / 1200, tf, te, starts: ok ? 60 / (tf + te) : null, on, over };
}
