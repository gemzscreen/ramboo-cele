// Live Figures added in v1.119.0: beam over three spans with load patterns, crank and piston, entry of a roundabout, cooling rod, pile pushed sideways, crane barge.
// The format of a definition is in figures.js.
import { spanPattern } from '../models/spanPattern.js';
import { crankTurn } from '../models/crankTurn.js';
import { circleEntry } from '../models/circleEntry.js';
import { coolingRod } from '../models/coolingRod.js';
import { pushedPile } from '../models/pushedPile.js';
import { craneBarge } from '../models/craneBarge.js';
import { figLiveSpans, spanCenter, spanLoad, figLiveCrank, crankPin, figLiveCircle, entryPoint, figLiveFin, finPoint, finEnd, figLivePushed, pushTop, pushToe, figLiveBarge, bargeLoad, bargeSide } from '../figures/liveSpansAndBarges.js';
import { n3, range } from './parts.js';

export const spans = {
  id: 'spans', name: 'Beam over three spans', subject: 'PSAD', topic: 'psad.theory-of-structures',
  hint: 'Drag support C to change the center span, or the live load up. Then try the three patterns.',
  vars: { L: range('Center span', 4, 12, 0.5, 'm'), W: range('Live load', 5, 40, 1, 'kN/m'), p: range('Live load on: 1 all, 2 center, 3 outer spans', 1, 3, 1, '') },
  start: { L: 8, W: 20, p: 1 },
  solve: (v) => spanPattern({ L1: 6, L2: v.L, wo: 10 + (v.p === 2 ? 0 : v.W), wc: 10 + (v.p === 3 ? 0 : v.W) }), figure: figLiveSpans,
  drag: { span: (x) => ({ L: spanCenter(x) }), load: (x, y) => ({ W: spanLoad(y) }) },
  stats: (v, r) => [['Moment over B and C (top in tension)', `${n3(r.M)} kN·m`, 'moment'], ['Middle of the center span', `${n3(r.mid)} kN·m`, 'shear'], ['Largest in an outer span', r.out > 0 ? `${n3(r.out)} kN·m` : 'none', 'shear'], ['Reaction at A', `${n3(r.A)} kN`]],
  look: (v, r) => `The outer spans are 6 m long, and the dead load is 10 kN/m everywhere. The live load of ${v.W} kN/m stands on ${v.p === 1 ? 'all spans' : v.p === 2 ? 'the center span only' : 'the two outer spans only'}. A load on one span bends its neighbors the other way. So the center span has its largest downward bending when only it carries live load, and the outer spans have theirs when the center span is free of it. The supports B and C see more moment with all spans loaded than with either of these two patterns. The worst case for B is not among the three: live load on the two spans beside it only. That is why a designer checks several patterns and reinforces each place for its worst one. The bending line is drawn on the side that is in tension. ${r.mid < 0 ? 'Now the center span is so short or so lightly loaded that its top is in tension along its whole length.' : `The moment over B and the moment in the middle of the center span add up to wL²/8 = ${n3(r.M + r.mid)} kN·m, where w is the whole load on the center span.`}`,
};

export const crank = {
  id: 'crank', name: 'Crank and piston', subject: 'PSAD', topic: 'psad.engineering-mechanics',
  hint: 'Drag the crank pin around, or outward for a longer crank.',
  vars: { q: range('Angle of the crank', 0, 359, 1, '°'), r: range('Crank', 20, 80, 1, 'mm'), N: range('Turns per minute', 100, 1500, 20, 'rpm') },
  start: { q: 60, r: 50, N: 600 },
  solve: (v) => crankTurn({ ...v, l: 200 }), figure: figLiveCrank,
  drag: { pin: (x, y) => crankPin(x, y) },
  stats: (v, r) => [['Speed of the piston', `${n3(Math.abs(r.v))} m/s`, 'moment'], ['Speed of the crank pin', `${n3(r.u)} m/s`, 'shear'], ['Travel of the piston', `${n3(r.x)} mm`], ['The rod leans', `${n3(Math.abs(r.f))}°`]],
  look: (v, r) => `The pin runs around at a steady ${n3(r.u)} m/s, but the piston stops twice in each turn, at 0° and at 180°. ${Math.abs(r.v) < 0.005 * r.u ? 'It stands still now.' : `Now it moves ${r.v > 0 ? 'toward' : 'away from'} the crank at ${n3(Math.abs(r.v))} m/s.`} The curve below shows its speed through the whole turn. With a very long rod it would be a pure sine curve. The rod is 200 mm long and leans up to ${n3((Math.asin(v.r / 200) * 180) / Math.PI)}°, so the largest speed of ${n3(r.top)} m/s comes a little before 90°, and again a little after 270°. The travel of a whole stroke is twice the crank, ${2 * v.r} mm, whatever the length of the rod. The rod cannot stretch, so both of its ends have the same speed along it.`,
};

export const circle = {
  id: 'circle', name: 'Entry of a roundabout', subject: 'MSTE', topic: 'mste.transportation-engineering',
  hint: 'Drag the point: right for more traffic in the circle, up for more that wants to enter.',
  vars: { vc: range('Flow in the circle', 0, 1400, 20, 'veh/h'), ve: range('Flow that wants to enter', 20, 1200, 20, 'veh/h') },
  start: { vc: 500, ve: 480 },
  solve: (v) => circleEntry(v), figure: figLiveCircle,
  drag: { point: (x, y) => entryPoint(x, y) },
  stats: (v, r) => [['Capacity of the entry', `${n3(r.c)} veh/h`, 'shear'], ['Degree of saturation', n3(r.x), 'moment'], ['Mean delay', `${n3(r.d)} s`], ['Circle flow that gives 0.85', r.vm > 0 ? `${n3(r.vm)} veh/h` : 'none']],
  look: (v, r) => `A driver enters only through a gap in the circle, and such gaps become rare as the flow there grows. The blue curve is the capacity 1130e<sup>−0.0010v<sub>c</sub></sup> of an entry with one lane. With ${v.vc} vehicles an hour in the circle it is ${n3(r.c)}, and ${v.ve} want to enter. The dashed curve lies at 85% of the capacity. Below it, short queues come and go. Above it, a few busy minutes are enough to build a long queue, and the delay climbs steeply. The delay is the mean for a peak of 15 minutes that starts without a queue. Note that a busy entry can block the next one: its cars are the flow in the circle there.`,
};

export const fin = {
  id: 'fin', name: 'Rod that cools along its length', subject: 'MSTE', topic: 'mste.differential-equations',
  hint: 'Drag the point along the rod, or the end of the rod.',
  vars: { x: range('Distance from the hot end', 0, 1, 0.01, 'm'), L: range('Length of the rod', 0.2, 1, 0.02, 'm'), m: range('Constant m', 1, 8, 0.1, '1/m') },
  start: { x: 0.2, L: 0.6, m: 3 },
  solve: (v) => coolingRod({ q0: 150, m: v.m, L: v.L, x: Math.min(v.x, v.L) }), figure: figLiveFin,
  drag: { point: (x) => ({ x: finPoint(x) }), end: (x) => ({ L: finEnd(x) }) },
  stats: (v, r) => [['Hotter than the air at the point', `${n3(r.q)}°C`, 'moment'], ['At the free end', `${n3(r.qe)}°C`, 'shear'], ['Heat, share of an endless rod', `${n3(r.share)}%`], ['Heat, share of an evenly hot rod', `${n3(r.eff)}%`]],
  look: (v, r) => `The left end is kept 150°C hotter than the air. ${v.x > v.L ? `The point lies beyond the end of the rod, so the end at ${v.L.toFixed(2)} m is shown.` : `At ${v.x.toFixed(2)} m the rod is still ${n3(r.q)}°C hotter than the air.`} Each small piece of the rod gives heat to the air in proportion to its excess temperature θ, and this heat must come through the metal. This gives θ″ = m²θ. A large m means a thin rod, a strong wind or a metal that conducts badly. The free end is insulated, so the curve ends level there. The dashed curve is a rod without an end. Once mL is larger than about 2, a longer rod gives hardly any more heat. Here mL = ${n3(v.m * v.L)}.`,
};

export const pushed = {
  id: 'pushed', name: 'Pile pushed sideways', subject: 'HGE', topic: 'hge.bearing-capacity',
  hint: 'Drag the push up, or the toe of the pile down.',
  vars: { e: range('Height of the push', 0.5, 5, 0.1, 'm'), L: range('Depth in the sand', 1.5, 4.2, 0.1, 'm'), P: range('Push', 1, 60, 1, 'kN') },
  start: { e: 2, L: 3, P: 20 },
  solve: (v) => pushedPile({ ...v, D: 0.6, g: 17, q: 32 }), figure: figLivePushed,
  drag: { top: (x, y) => ({ e: pushTop(y) }), toe: (x, y) => ({ L: pushToe(y) }) },
  stats: (v, r) => [['Push that makes the sand fail', `${n3(r.H)} kN`, 'shear'], ['Safety', n3(r.FS), 'moment'], ['Largest moment in the pile', +r.FS.toPrecision(3) < 1 ? 'the pile turns over' : `${n3(r.M)} kN·m`], ['Depth for a safety of 3', `${n3(r.Ln)} m`]],
  look: (v, r) => `The pile is 0.6 m wide and stands in dry sand with 17 kN/m³ and 32°. It is short and stiff, so it does not bend much but turns about its toe. By the method of Broms the sand can push back with 3K<sub>p</sub>γz on the width of the pile, more with every meter of depth. Moments about the toe give the largest push H = γDL³K<sub>p</sub>/[2(e + L)] = ${n3(r.H)} kN. The depth counts with its third power, so a little more depth helps a lot. ${+r.FS.toPrecision(3) < 1 ? 'The push is larger than this now.' : `With ${v.P} kN the full pressure of the upper ${n3(r.f)} m of sand balances the push, and the moment is largest at that depth. The sand below must hold this moment.`} A push higher above the ground needs a deeper pile, even if its force is the same.`,
};

export const barge = {
  id: 'barge', name: 'Crane on a barge', subject: 'HGE', topic: 'hge.buoyancy-and-flotation',
  hint: 'Drag the tip of the boom outward, or the side of the barge.',
  vars: { x: range('Boom tip from the center line', 0, 16, 0.5, 'm'), B: range('Width of the barge', 10, 18, 0.5, 'm'), w: range('Load on the hook', 20, 600, 20, 'kN') },
  start: { x: 9, B: 13, w: 300 },
  solve: (v) => { const r = craneBarge({ L: 28, B: v.B, W: 6000, KG: 2, w: v.w, z: 15, x: Math.max(v.x, 1e-9) }); return { ...r, low: (3.5 - r.T) * Math.cos((r.q * Math.PI) / 180) - (v.B / 2) * Math.sin((r.q * Math.PI) / 180) }; }, figure: figLiveBarge,
  drag: { load: (x) => ({ x: bargeLoad(x) }), side: (x) => ({ B: bargeSide(x) }) },
  stats: (v, r) => [['Heel', `${n3(r.q)}°`, 'moment'], ['Metacentric height GM', `${n3(r.GM)} m`, 'shear'], ['Draft', `${n3(r.T)} m`], ['Low edge of the deck', r.low >= 0 ? `${n3(r.low)} m above the water` : 'under water']],
  look: (v, r) => `The figure is drawn as seen by someone on the deck, so the water seems to tilt. The barge is 28 m long and 3.5 m deep, and it weighs 6000 kN with its crane. The tip of the boom is 15 m above the bottom. A load on a rope acts as if it were fixed to this tip, so it raises the center of gravity to ${n3(r.G)} m, however low the load itself hangs. The heeling moment is ${n3(v.w * v.x)} kN·m, and tan θ = wx/[(W + w)GM]. The width of the barge counts most: a wider barge also has a smaller draft T, so BM = B²/(12T) grows with the third power of B. The formula is good for small angles, as long as the deck stays above the water and the bottom below it. Once the deck dips in, the barge loses most of its resistance.`,
};
