// Live Figures from real jobs (v1.144.0), asked for by Gemz: steel floor beam, welded bracket, bridge girder, roof in a typhoon, street canal, building on clay, concrete pour, height of a building.
// The format of a definition is in figures.js.
import { steelFloorBeam } from '../models/steelFloorBeam.js';
import { weldedBracket } from '../models/weldedBracket.js';
import { girderStages } from '../models/girderStages.js';
import { stormRoof } from '../models/stormRoof.js';
import { streetCanal } from '../models/streetCanal.js';
import { buildingOnClay } from '../models/buildingOnClay.js';
import { floorPour } from '../models/floorPour.js';
import { sightedHeight } from '../models/sightedHeight.js';
import { figLiveSteelbeam, steelSpan, steelDepth, figLiveWeld, bracketReach, bracketWeld, figLiveGirder, strandLow, figLiveRoof, stormWind, purlinGap, figLiveCanal, canalWidth, canalDepth, figLiveClay, clayFloors, clayBasement, clayBottom, figLivePour, tripTime, figLiveHeight, roofAngle } from '../figures/liveSiteScenes.js';
import { n3, range } from './parts.js';

const n0 = (x) => Math.round(x).toLocaleString('en-US');
const minus = (s) => s.replace('-', '−');
const STEEL = 'psad.steel-beams-columns-and-connections';

export const steelbeam = {
  id: 'steelbeam', name: 'Steel I beam under a floor', subject: 'PSAD', topic: STEEL,
  hint: 'Drag the column for the span, or the bottom flange for the depth.',
  vars: { L: range('Span', 4, 12, 0.1, 'm'), h: range('Depth', 250, 700, 10, 'mm'), tf: range('Flange thickness', 8, 25, 1, 'mm'), s: range('Beams apart', 1.5, 4, 0.1, 'm') },
  start: { L: 8, h: 400, tf: 12, s: 3 },
  solve: steelFloorBeam, figure: figLiveSteelbeam,
  drag: { span: (x) => ({ L: steelSpan(x) }), depth: (x, y) => ({ h: steelDepth(y) }) },
  stats: (v, r) => [['Moment at midspan', `${n3(r.Mu)} kN·m`, 'moment'], ['The beam can take', `${n3(r.strength)} kN·m`, 'shear'], ['Strength in use', `${n3(100 * r.used)}%`], ['Sag under the people', `${n3(r.sag)} mm`]],
  look: (v, r) => `The flanges do most of the work: one is pressed, the other pulled, and the web keeps them apart. More depth gives strength and even more stiffness for little steel. The concrete floor holds the top flange, so the beam cannot twist sideways. Without that hold it would be weaker. ${100 / v.tf > 10.79 ? 'This flange is thin for its width and would buckle a little early, so the strength is reduced. ' : ''}The sag under the people should stay below ${n3(r.allow)} mm, the span over 360. Flanges 200 mm wide, web 8 mm, steel of 248 MPa, 3.9 kPa of floor and 2.4 kPa of people. The beam alone weighs ${n0((r.own * 1000) / 9.81)} kg for each meter.`,
};

export const weld = {
  id: 'weld', name: 'Welded bracket on a column', subject: 'PSAD', topic: STEEL,
  hint: 'Drag the load away from the column, or the end of the weld.',
  vars: { e: range('Load from the middle of the welds', 100, 300, 5, 'mm'), P: range('Factored load', 10, 200, 5, 'kN'), Lw: range('Length of each weld', 100, 400, 10, 'mm'), w: range('Size of the weld (leg)', 5, 12, 1, 'mm') },
  start: { e: 200, P: 80, Lw: 200, w: 6 },
  solve: weldedBracket, figure: figLiveWeld,
  drag: { load: (x) => ({ e: bracketReach(x) }), weld: (x, y) => ({ Lw: bracketWeld(y) }) },
  stats: (v, r) => [['Force at the worst corner', `${n0(r.f)} N/mm`, 'moment'], ['The weld can take', `${n0(r.strength)} N/mm`, 'shear'], ['Strength in use', `${n3(100 * r.used)}%`], ['Leg needed', `${n3(r.need)} mm`]],
  look: (v, r) => `The load pushes the welds down, ${n0(r.direct)} N on each millimeter. It also turns the bracket about the middle of the welds, and that adds ${n0(r.turn)} N at the corners. The two add up like arrows, and the corners beside the load get the most. A longer weld is the best cure, because its ends get a longer arm against the turning. A fillet weld breaks through its throat, 0.707 of the leg. Welds of E70 metal, LRFD, elastic method. The plate and the column need their own checks.`,
};

export const girder = {
  id: 'girder', name: 'Bridge girder, from the yard to the traffic', subject: 'PSAD', topic: 'psad.prestressed-concrete-beams',
  hint: 'Drag the strands lower, then load the bridge.',
  vars: { e: range('Strands below the centroid', 0, 420, 5, 'mm'), P: range('Prestress at first', 1000, 4500, 50, 'kN'), w: range('Deck and traffic', 0, 40, 1, 'kN/m'), loss: range('Prestress lost in time', 10, 30, 1, '%'), L: range('Span', 12, 30, 1, 'm') },
  start: { e: 330, P: 2600, w: 16, loss: 20, L: 20 },
  solve: girderStages, figure: figLiveGirder,
  drag: { strand: (x, y) => ({ e: strandLow(y) }) },
  stats: (v, r) => [['Bottom, in the yard', `${minus(n3(r.b1))} MPa`, 'shear'], ['Top, in the yard', `${minus(n3(r.t1))} MPa`], ['Bottom, under traffic', `${minus(n3(r.b2))} MPa`, 'moment'], ['Top, under traffic', `${minus(n3(r.t2))} MPa`]],
  look: (v, r) => `A girder must pass two exams. In the yard the full ${n0(v.P)} kN squeeze the bottom while only its own weight works against them, so the top may crack. Years later ${n0(r.Pe)} kN are left, because the concrete shortens and the steel relaxes, and the deck and the trucks pull at the bottom. Minus means tension. Lower strands help the second exam and hurt the first. The girder is 1.14 m deep with 0.361 m² of concrete. The deck is taken as weight only, though in a real bridge it also helps to carry.`,
};

export const roof = {
  id: 'roof', name: 'Roof in a typhoon', subject: 'PSAD', topic: 'psad.application-of-governing-codes',
  hint: 'Drag the wind, or move the purlins apart.',
  vars: { V: range('Wind speed', 100, 350, 5, 'km/h'), s: range('Purlins apart', 0.4, 1.2, 0.05, 'm'), g: range('Screws apart', 150, 600, 25, 'mm'), zone: range('Part of the roof: 1 middle, 2 edge, 3 corner', 1, 3, 1, ''), open: range('Broken window (0 no, 1 yes)', 0, 1, 1, '') },
  start: { V: 250, s: 0.7, g: 300, zone: 1, open: 0 },
  solve: stormRoof, figure: figLiveRoof,
  drag: { wind: (x) => ({ V: stormWind(x) }), purlin: (x) => ({ s: purlinGap(x) }) },
  stats: (v, r) => [['Pressure of the wind', `${n3(r.q)} kPa`, 'shear'], ['Lift on the sheet', `${minus(n3(r.up))} kPa`, 'moment'], ['Pull on one screw', `${n3(r.pull)} kN`], ['Screws let go at', `${n0(r.limit)} km/h`]],
  look: (v, r) => `Wind that flows over a roof sucks it up. The suction is ${r.out} times the pressure of the wind here, and the air inside pushes with ${r.into} times more. Edges and corners get the worst of it, so roofs begin to peel there. When a window breaks, the wind blows the house up from inside. The pressure grows with the square of the speed. One screw holds ${n3((v.s * v.g) / 1000)} m² of sheet. The strength of a screw with its washer is taken as 1.2 kN; real values depend on the sheet and must come from tests or the maker. The speed is the basic wind speed of the code, on a low house in open country with a roof slope between 7° and 27°.`,
};

export const canal = {
  id: 'canal', name: 'Street canal in heavy rain', subject: 'HGE', topic: 'hge.fluid-flow',
  hint: 'Raise the rain, then widen or deepen the canal.',
  vars: { i: range('Rain', 20, 200, 5, 'mm/h'), A: range('Land that drains to it', 1, 20, 0.5, 'ha'), b: range('Width', 0.5, 3, 0.1, 'm'), H: range('Depth of the canal', 0.5, 2, 0.1, 'm'), S: range('Fall in 1 km', 0.5, 10, 0.5, 'm') },
  start: { i: 80, A: 8, b: 1.2, H: 1, S: 2 },
  solve: streetCanal, figure: figLiveCanal,
  drag: { wall: (x) => ({ b: canalWidth(x) }), bed: (x, y) => ({ H: canalDepth(y) }) },
  stats: (v, r) => [['Water that comes', `${n3(r.Q)} m³/s`, 'moment'], ['The canal can carry', `${n3(r.full)} m³/s`, 'shear'], ['Depth of the water', `${n3(r.y)} m`], ['Speed of the water', `${n3(r.v)} m/s`]],
  look: (v, r) => `In a built-up town about 80% of the rain runs off roofs and streets at once. One hectare gives ${n3(r.Q / v.A)} m³/s in this rain. ${r.over > 0 ? `The canal cannot take ${n3(r.over)} m³/s of it, and that part stays on the street.` : `The canal is ${n3((100 * r.y) / v.H)}% full.`} Depth and fall are cheap ways to gain flow. Garbage and mud do the opposite: they take the depth away and make the bed rough. The canal is lined with concrete (n = 0.015) and nothing blocks it here. High tide or a full river at its end would hold the water back too.`,
};

export const clay = {
  id: 'clay', name: 'Building on soft clay', subject: 'HGE', topic: 'hge.consolidation-and-settlement',
  hint: 'Drag the roof, the basement or the bottom of the clay.',
  vars: { n: range('Storeys', 1, 10, 1, ''), D: range('Depth of the basement', 0, 6, 0.1, 'm'), H: range('Clay below the building', 3, 15, 0.5, 'm'), C: range('Compression index', 0.1, 0.6, 0.01, '') },
  start: { n: 4, D: 0, H: 10, C: 0.3 },
  solve: buildingOnClay, figure: figLiveClay,
  drag: { floors: (x, y, v, r) => ({ n: clayFloors(y, r) }), basement: (x, y, v, r) => ({ D: clayBasement(y, r) }), clay: (x, y, v) => ({ H: clayBottom(y, v) }) },
  stats: (v, r) => [['Building will settle', `${n0(r.S)} mm`, 'moment'], ['Pressure under the raft', `${n0(r.q)} kPa`], ['Pressure added to the clay', `${minus(n3(r.net))} kPa`, 'shear'], ['Basement that balances it', `${n3(r.D0)} m`]],
  look: (v, r) => `The weight of the building slowly squeezes water out of the clay, and the building sinks for years. A basement helps, because the soil that is dug out weighed something too: each meter takes 18 kPa off. ${r.lift ? `But here the water pushes up with ${n3(r.uplift)} kPa, more than the ${n3(r.q)} kPa of the building, so it would float like a boat.` : r.net <= 0 ? 'Here the building weighs no more than the soil it replaced, so almost nothing is added.' : `At the middle of the clay ${n3(r.ds)} kPa are added to the ${n3(r.s0)} kPa that were there.`} The raft is 15 by 20 m, a storey weighs 12 kPa, and the water table is at the ground. One layer and a 2 to 1 spread of the pressure give a first estimate, for clay that never carried more than now.`,
};

export const pour = {
  id: 'pour', name: 'Pouring the concrete of a floor', subject: 'MSTE', topic: 'mste.construction-management-principles-and-methods',
  hint: 'Drag the time that a truck is away, then add trucks.',
  vars: { trip: range('Truck away from the site', 20, 150, 5, 'min'), N: range('Trucks', 1, 12, 1, ''), A: range('Floor', 50, 500, 10, 'm²'), t: range('Slab', 100, 250, 5, 'mm'), pump: range('Pump', 15, 60, 1, 'm³/h') },
  start: { trip: 60, N: 4, A: 200, t: 150, pump: 30 },
  solve: floorPour, figure: figLivePour,
  drag: { trip: (x, y, v) => ({ trip: tripTime(x, v) }) },
  stats: (v, r) => [['Concrete to order', `${n3(r.V)} m³`], ['Pump waits for a truck', `${n3(r.gap)} min`, 'moment'], ['Trucks that keep it busy', `${r.need}`, 'shear'], ['The pour takes', `${n3(r.T)} h`]],
  look: (v, r) => `The order is area times thickness and 5% for waste: ${r.loads} ${r.loads === 1 ? 'load' : 'loads'} of up to 6 m³. The pump empties a truck in ${n3(r.u)} min. A truck is back after ${n3(v.trip + r.u)} min, so ${r.need} ${r.need === 1 ? 'truck keeps' : 'trucks keep'} the pump busy. ${r.gap > 0.01 ? 'With fewer, the crew waits, and the edge of the fresh concrete begins to set.' : 'More trucks than that only queue at the gate.'} Traffic at noon can double the trip, so plan the pour for the night or the early morning. Trucks are taken as evenly spaced.`,
};

export const height = {
  id: 'height', name: 'Height of a building from the street', subject: 'MSTE', topic: 'mste.construction-surveying-and-layout',
  hint: 'Drag the roof line to change the angle.',
  vars: { a: range('Angle up to the roof', 5, 60, 0.1, '°'), D: range('Distance to the wall', 20, 150, 1, 'm'), b: range('Angle down to the foot', 0, 8, 0.1, '°'), m: range('Error of the angle', 0, 10, 0.5, 'minutes') },
  start: { a: 32, D: 50, b: 2, m: 1 },
  solve: sightedHeight, figure: figLiveHeight,
  drag: { roof: (x, y, v, r) => ({ a: roofAngle(x, y, v, r) }) },
  stats: (v, r) => [['Height of the building', `${n3(r.h)} m`, 'moment'], ['Above the instrument', `${n3(r.up)} m`, 'shear'], ['Below the instrument', `${n3(r.down)} m`], ['Error of the height', `${n0(r.off)} mm`]],
  look: (v, r) => `Nobody has to climb the building. The level distance and two angles are enough: h = D(tan a + tan b). At 3 m a storey it has about ${n0(r.h / 3)} storeys. An error of the angle counts more when the line is steep, because the height changes with 1/cos²a. Stand at least as far away as the building is high. The two angles must be read to the same upright line of the wall: a roof that is set back gives a height that is too small.`,
};
