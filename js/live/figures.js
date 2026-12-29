// The Live Figures: what each one shows, its sliders, what can be dragged, and
// the numbers under it. The order on the page is in groups.js. A figure without a board topic (Plumbing) has topic null. All values come from the solvers in js/models/.
//   vars   { key: { label, min, max, step, unit } }    start  first values
//   solve(v)  result     figure(v, r)  SVG     stats(v, r)  four [label, text, kind]
//   drag   { name: (x, y, v, r) => changed values }, for the handle data-drag="name"
//   tidy(v, changed)  keeps the values possible together     look(v, r)  one line on what to see
import { beamSimplePoint } from '../models/beamSimplePoint.js';
import { beamDiagram } from '../models/beamDiagram.js';
import { movingAxles } from '../models/movingAxles.js';
import { mohrPlane } from '../models/mohrPlane.js';
import { hydroGateVertical } from '../models/hydroGateVertical.js';
import { soilPhase } from '../models/soilPhase.js';
import { simpleCurve } from '../models/simpleCurve.js';
import { projectileFromHeight } from '../models/projectileFromHeight.js';
import { figBeamSimplePoint, GEOMETRY } from '../figures/beamSimplePoint.js';
import { figLiveBeam, beamFromX } from '../figures/liveBeams.js';
import { metres as m } from '../figures/parts.js';
import { figLiveMohr, mohrAngle, figLiveGate, gateDepth, figLivePhase, phaseFromY, figLiveCurve, curveAngle, figLiveShot, shotFrom } from '../figures/liveOthers.js';
import { section, truss, column } from './structures.js';
import { influence, interaction, prestress, footing, consolidation, pipe, traffic, box } from './design.js';
import { torsion, twoSpan, compaction, slope, path, normal } from './more.js';
import { wall, stress, strength, hull, energy, sag } from './soilWater.js';
import { bearing, notch, pump, loan, tangent, seepage } from './waterAndMoney.js';
import { jump, cut, fit, queue } from './jumpAndQueue.js';
import { bank, stability, costs, channel, sway, spin } from './roadsAndTanks.js';
import { cable, haul, sluice, jar, plan, tilt } from './cablesAndGates.js';
import { shake, newton, horn, wave, crane, town } from './signalsAndSprings.js';
import { arch, bolts, stirrups, dam, jet, lot } from './damsAndLots.js';
import { reservoirs, tee, slip, integral, ladder, stopping } from './laddersAndSlides.js';
import { bend, frame, well, bell, carts, sample } from './bendsAndBells.js';
import { corner, tendon, wedge, sewer, hammer, eigen } from './cornersAndWaves.js';
import { camera, pulley, roads, skid, chord, ttest } from './hoistsAndRoads.js';
import { crate, tipgate, jack, piles, floors, level } from './cratesAndPiles.js';
import { brace, grain, quake, creep, dive, blocks } from './postsAndRays.js';
import { tower, steps, strips, narrows, drone, plot } from './cranesAndStrips.js';
import { spans, crank, circle, fin, pushed, barge } from './spansAndBarges.js';
import { curved, coil, joints, surge, slurry, fall } from './springsAndSwings.js';
import { track, leaves, coast, stones, platform, darkest } from './tracksAndTables.js';
import { tongs, thick, portal, oxygen, bendflow, flap } from './tongsAndRivers.js';
import { lift, hook, train, basins, plug, seam } from './ringsAndTrains.js';
import { guy, heat, swing, book, siphon, ditch } from './ropesAndDitches.js';
import { shore, sign, gabion, pair, lights, risk } from './propsAndWells.js';
import { forklift, twopumps, drains, rock, fare, price } from './forksAndFares.js';
import { rope, archdam, spill, kingpost, spline, overload } from './ropesAndRings.js';
import { sunk, lens, lamp, wheel, cross, winch } from './lampsAndPipes.js';
import { ring, rods, lock, flood, orders, boat } from './locksAndBoats.js';
import { hill, bin, twist, post, sector, prop } from './hillsAndPosts.js';
import { gauge, hinge, slide, caisson, rain, bulb } from './gaugesAndRain.js';
import { drift, tank, wet, night, tree, uneven } from './swayAndSlopes.js';
import { n3, range } from './parts.js';
import { brake, springpost, vortex, buoy, lifeline, instep } from './brakesAndBuoys.js';
import { daytanks, suctionlift, throat, submersible, artesian, arrester, pressuretank, roofpressure } from './plumbingSupply.js';
import { ptrap, strap, stack, drainslope, toilettank, septic } from './plumbingDrain.js';
import { liftpit, drainfield, backflow, greasetrap, heater, downspout, flatroof, wellplume, fixtures } from './plumbingMore.js';
import { oneway, twoway, floorbeam, doubly, bldgcolumn, flatplate, stair } from './buildingParts.js';
import { steelbeam, weld, girder, roof, canal, clay, pour, height } from './siteScenes.js';
import { chainhoist, platehole, swungbucket, cranepad, bounce, ownlot } from './hoistsAndHoles.js';

const TOS = 'psad.theory-of-structures';

const point = {
  id: 'beam', name: 'Beam with a point load', subject: 'PSAD', topic: TOS,
  hint: 'Drag the load along the beam.',
  vars: { a: range('Load position', 0.5, 5.5, 0.1, 'm'), P: range('Load P', 5, 80, 1, 'kN') },
  start: { a: 2, P: 40 },
  solve: (v) => beamSimplePoint({ L: 6, ...v }),
  figure: (v) => figBeamSimplePoint({ L: 6, ...v }, { reactions: true, diagrams: true, handle: true, scale: { Pref: 80 } }),
  drag: { load: (x) => ({ a: ((x - GEOMETRY.x0) / (GEOMETRY.x1 - GEOMETRY.x0)) * 6 }) },
  stats: (v, r) => [['Reaction at A', `${n3(r.RA)} kN`], ['Reaction at B', `${n3(r.RB)} kN`], ['Max shear', `${n3(r.Vmax)} kN`, 'shear'], ['Max moment', `${n3(r.Mmax)} kN·m`, 'moment']],
  look: () => 'The moment is largest under the load, where the shear changes sign. It peaks when the load is at midspan.',
};

const overhang = {
  id: 'overhang', name: 'Overhanging beam', subject: 'PSAD', topic: TOS,
  hint: 'Drag the load, also past support B.',
  vars: { x: range('Load position', 0, 9, 0.1, 'm'), P: range('Load P', 0, 80, 5, 'kN'), w: range('Uniform load', 0, 20, 1, 'kN/m'), c: range('Overhang', 1, 3, 0.5, 'm') },
  start: { x: 7.5, P: 30, w: 10, c: 2 },
  tidy: (v) => ({ ...v, x: Math.min(v.x, 6 + v.c) }),
  solve: (v) => beamDiagram({ length: 6 + v.c, supports: [0, 6], w: v.w, loads: [{ x: v.x, P: v.P }] }),
  figure: (v, r) => figLiveBeam({ length: 6 + v.c, supports: [0, 6], w: v.w, loads: [{ x: v.x, P: v.P, drag: true }], r, refs: { V: 150, M: 540, up: 0.4 },
    dims: { xs: [0, 6, 6 + v.c], above: ['6.00 m', `${m(v.c)} m`], below: '' }, label: `Beam on supports 6 m apart with a ${m(v.c)} m overhang, ${v.w} kN/m and ${v.P} kN at ${m(v.x)} m from A.` }),
  drag: { load: (x, y, v) => ({ x: beamFromX(x, 6 + v.c) }) },
  stats: (v, r) => [['Reaction at A', `${n3(r.RA)} kN`], ['Reaction at B', `${n3(r.RB)} kN`], ['Sagging moment', `${n3(r.Mmax)} kN·m`, 'moment'], ['Moment at B', `${n3(r.M(6))} kN·m`, 'moment']],
  look: (v, r) => (r.RA < 0 ? 'The reaction at A is negative: the beam would lift off, so A must hold it down.' : 'A load on the overhang pulls the beam up between the supports: the moment at B grows and the sagging moment drops.'),
};

const cantilever = {
  id: 'cantilever', name: 'Cantilever', subject: 'PSAD', topic: TOS,
  hint: 'Drag the load toward the wall or the free end.',
  vars: { a: range('Load position', 0.2, 4, 0.1, 'm'), P: range('Load P', 0, 50, 1, 'kN'), w: range('Uniform load', 0, 20, 1, 'kN/m') },
  start: { a: 3, P: 20, w: 5 },
  solve: (v) => beamDiagram({ length: 4, w: v.w, loads: [{ x: v.a, P: v.P }] }),
  figure: (v, r) => figLiveBeam({ length: 4, supports: null, w: v.w, loads: [{ x: v.a, P: v.P, drag: true }], r, refs: { V: 130, M: 360, up: 0 },
    dims: { xs: [0, v.a, 4], above: [`${m(v.a)} m`, ''], below: 'L = 4.00 m' }, label: `Cantilever 4 m long with ${v.w} kN/m and ${v.P} kN at ${m(v.a)} m from the wall.` }),
  drag: { load: (x) => ({ a: beamFromX(x, 4) }) },
  stats: (v, r) => [['Reaction at the wall', `${n3(r.RA)} kN`], ['Moment at the wall', `${n3(-r.MA)} kN·m`, 'moment'], ['From P alone', `${n3(v.P * v.a)} kN·m`], ['From w alone', `${n3(v.w * 8)} kN·m`]],
  look: () => 'The whole beam hogs, so the tension steel of a concrete cantilever goes on top. Moving the load changes the moment at the wall, not the reaction.',
};

const truckLoads = (v) => [{ x: v.x, P: v.P1, drag: true, side: 'left' }, { x: v.x + v.s, P: v.P2, side: 'right' }].filter((l) => l.x <= v.L + 1e-9);
const truckMax = (v) => Math.max(movingAxles(v).M, movingAxles(v).Msingle);
const truck = {
  id: 'truck', name: 'Truck on a bridge', subject: 'PSAD', topic: TOS,
  hint: 'Drag the heavier axle across the girder.',
  vars: { x: range('Heavier axle at', 0, 20, 0.1, 'm'), P1: range('Heavier axle', 80, 150, 5, 'kN'), P2: range('Lighter axle', 20, 70, 5, 'kN'), s: range('Axle spacing', 2, 3.2, 0.1, 'm'), L: range('Span', 8, 20, 1, 'm') },
  start: { x: 3, P1: 100, P2: 50, s: 3, L: 12 },
  tidy: (v) => ({ ...v, x: Math.min(v.x, v.L) }),
  solve: (v) => beamDiagram({ length: v.L, supports: [0, v.L], loads: truckLoads(v) }),
  figure: (v, r) => figLiveBeam({ length: v.L, supports: [0, v.L], w: 0, loads: truckLoads(v), r, refs: { V: 220, M: 1000, up: 1 },
    dims: { xs: [0, v.L], above: [], below: `L = ${m(v.L)} m` }, label: `Girder with a span of ${m(v.L)} m and axles of ${v.P1} kN and ${v.P2} kN, the heavier one ${m(v.x)} m from A.` }),
  drag: { load: (x, y, v) => ({ x: beamFromX(x, v.L) }) },
  stats: (v, r) => [['Reaction at A', `${n3(r.RA)} kN`], ['Reaction at B', `${n3(r.RB)} kN`], ['Moment now', `${n3(r.Mmax)} kN·m`, 'moment'], ['Largest possible', `${n3(truckMax(v))} kN·m`, 'moment']],
  look: (v) => { const r = movingAxles(v); return r.M >= r.Msingle ? `The moment is largest with the heavier axle ${n3(r.x)} m from A: midspan is then halfway between that axle and the resultant.` : 'Here the heavier axle alone at midspan governs, with the lighter one off the span.'; },
};

const mohr = {
  id: 'mohr', name: "Mohr's circle", subject: 'PSAD', topic: 'psad.strength-of-materials',
  hint: 'Drag the point around the circle to turn the plane.',
  vars: { th: range('Angle θ', 0, 180, 1, '°'), sx: range('Stress σx', -80, 120, 5, 'MPa'), sy: range('Stress σy', -80, 120, 5, 'MPa'), txy: range('Shear τxy', -60, 60, 5, 'MPa') },
  start: { th: 0, sx: 80, sy: 20, txy: 30 },
  solve: mohrPlane, figure: figLiveMohr,
  drag: { angle: (x, y, v, r) => ({ th: mohrAngle(x, y, v, r) }) },
  stats: (v, r) => [['Largest stress σ₁', `${n3(r.s1)} MPa`, 'moment'], ['Smallest stress σ₂', `${n3(r.s2)} MPa`, 'moment'], ['Max shear', `${n3(r.tauMax)} MPa`, 'shear'], ['Direction of σ₁', `${n3(r.thetaP)}°`]],
  look: () => 'Turning the plane by θ moves the point by 2θ. The shear is zero on the two principal planes, and largest 45° away from them. Here τ is plotted downward, so both turn the same way.',
};

const gate = {
  id: 'gate', name: 'Force on a gate', subject: 'HGE', topic: 'hge.hydrostatics',
  hint: 'Drag the water surface up and down.',
  vars: { d: range('Water above the hinge', 0, 4.4, 0.1, 'm'), h: range('Gate height', 1, 4, 0.1, 'm'), b: range('Gate width', 1, 4, 0.1, 'm') },
  start: { d: 1.5, h: 2, b: 1.5 },
  solve: hydroGateVertical, figure: figLiveGate,
  drag: { water: (x, y, v) => ({ d: gateDepth(y, v) }) },
  stats: (v, r) => [['Force of the water', `${n3(r.F)} kN`], ['Depth of its line', `${n3(r.ycp)} m`], ['Below the centroid', `${n3(r.e)} m`], ['Force at the stop', `${n3(r.Pstop)} kN`, 'moment']],
  look: () => 'The force always acts below the centroid of the gate. The deeper the gate, the closer the two are, because the pressure becomes more even.',
};

const phaseVars = (v) => ({ Gs: v.Gs, e: v.e, w: v.w });
const phaseTidy = (v) => { const full = Math.floor((v.e / v.Gs) * 1000 + 1e-9) / 10; return { ...v, w: Math.min(v.w, full) }; };
const phase = {
  id: 'phase', name: 'Soil phase diagram', subject: 'HGE', topic: 'hge.soil-properties',
  hint: 'Drag the water line or the top of the soil.',
  vars: { e: range('Void ratio e', 0.3, 1.5, 0.01, ''), w: range('Water content', 0, 50, 0.1, '%'), Gs: range('Specific gravity', 2.6, 2.8, 0.01, '') },
  start: { e: 0.8, w: 18, Gs: 2.7 },
  tidy: phaseTidy,
  solve: (v) => soilPhase(phaseVars(v)), figure: figLivePhase,
  drag: { water: (x, y, v) => ({ w: (phaseFromY(y) / v.Gs) * 100 }), top: (x, y) => ({ e: phaseFromY(y) }) },
  stats: (v, r) => [['Saturation', `${n3(r.S)}%`], ['Porosity', `${n3(r.n)}%`], ['Moist unit weight', `${n3(r.gammaMoist)} kN/m³`], ['Dry unit weight', `${n3(r.gammaDry)} kN/m³`]],
  look: (v, r) => (r.S > 99 ? 'The voids are practically full of water: the soil is saturated. More water would need a larger void ratio.' : 'Adding water fills the voids and raises the moist unit weight. The dry unit weight does not change with water, only with the void ratio and the specific gravity.'),
};

const curve = {
  id: 'curve', name: 'Horizontal curve', subject: 'MSTE', topic: 'mste.construction-surveying-and-layout',
  hint: 'Drag PT to turn the forward tangent.',
  vars: { I: range('Angle I', 20, 100, 1, '°'), R: range('Radius R', 100, 500, 10, 'm') },
  start: { I: 60, R: 300 },
  solve: simpleCurve, figure: figLiveCurve,
  drag: { pt: (x, y, v) => ({ I: curveAngle(x, y, v) }) },
  stats: (v, r) => [['Tangent T', `${n3(r.T)} m`], ['Length of curve', `${n3(r.Lc)} m`], ['Long chord', `${n3(r.C)} m`], ['External distance', `${n3(r.E)} m`, 'moment']],
  look: (v, r) => `PT is reached along the curve, so its station is that of PC plus ${n3(r.Lc)} m, not plus the two tangents (${n3(2 * r.T)} m).`,
};

const shot = {
  id: 'projectile', name: 'Projectile', subject: 'MSTE', topic: 'mste.physics-for-engineers',
  hint: 'Drag the tip of the arrow to aim and to change the speed.',
  vars: { v0: range('Speed', 10, 30, 0.5, 'm/s'), th: range('Angle', 0, 85, 1, '°'), h: range('Launch height', 0, 10, 0.5, 'm') },
  start: { v0: 24, th: 35, h: 5 },
  solve: (v) => projectileFromHeight({ v0: v.v0, theta: v.th, h: v.h }), figure: figLiveShot,
  drag: { launch: (x, y, v) => shotFrom(x, y, v) },
  stats: (v, r) => [['Range', `${n3(r.range)} m`], ['Highest point', `${n3(r.maxHeight)} m`], ['Time in the air', `${n3(r.tFlight)} s`], ['Speed at landing', `${n3(r.impactSpeed)} m/s`]],
  look: (v) => (v.h === 0 ? 'From ground level the range is largest at 45°, and two angles that add up to 90° give the same range.' : 'From a height, the best angle is below 45°: its tangent is the launch speed over the landing speed. The landing speed does not depend on the angle.'),
};

export const LIVE_FIGURES = [point, overhang, cantilever, twoSpan, spans, shore, truck, influence, truss, frame, portal, joints, hinge, cross, kingpost, guy, cable, arch, mohr, curved, track, hook, gauge, coil, leaves, torsion, twist, rods, platehole, thick, heat, tee, bend, section, stirrups, interaction, prestress, tendon, footing, sign, corner, plan, piles, column, brace, grain, springpost, bolts, drift, tank, sway, floors, haul, lift, ladder, brake, chainhoist, steps, tower, crate, forklift, bin, tongs, ring, wedge, lot, ownlot, curve, tree, bank, drone, hill, sag, lights, uneven, level, stopping, skid, overload, train, traffic, queue, circle, roads, fare, wave, crane, crank, shot, swing, carts, boat, pulley, rope, slide, box, prop, path, normal, sample, fit, spline, tangent, camera, bounce, instep, plot, integral, fin, oxygen, winch, newton, chord, eigen, platform, fall, lifeline, shake, basins, horn, lens, lamp, darkest, dive, loan, book, costs, price, risk, orders, bell, ttest, blocks, gate, tipgate, sector, lock, jack, plug, dam, archdam, hull, post, barge, buoy, tilt, caisson, sunk, spin, swungbucket, spill, jet, vortex, flap, siphon, pipe, surge, hammer, reservoirs, channel, bendflow, narrows, flood, sewer, energy, jump, sluice, notch, pump, twopumps, town, night, rain, well, coast, pair, ditch, phase, jar, stress, pushed, bulb, cranepad, wheel, seepage, creep, compaction, consolidation, drains, stones, strength, wall, gabion, strips, quake, stability, slurry, cut, bearing, slope, rock, wet, seam, slip,
  daytanks, roofpressure, pressuretank, suctionlift, submersible, artesian, wellplume, throat, arrester, backflow, heater, fixtures, toilettank, ptrap, strap, stack, drainslope, greasetrap, liftpit, septic, drainfield, downspout, flatroof,
  oneway, twoway, floorbeam, doubly, bldgcolumn, flatplate, stair, steelbeam, weld, girder, roof, canal, clay, pour, height];
