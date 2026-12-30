// What the numbers of each Live Figure mean in the real world: does it stand, is it close to the limit, does it fail?
// Keyed by the id of the figure. Each entry takes the slider values and the solved result and returns
// [level, headline, what happens]. The levels are ok, warn (close, or below the usual margin), fail (it breaks, or it
// would not pass the check) and note (nothing can fail here, only something to know).
// Where a figure has no strength of its own, the sentence says which strength is taken. Stage 2 checks every figure.
import { movingAxles } from '../models/movingAxles.js';
import { n3 } from './parts.js';

export const LEVELS = { ok: 'Holds', warn: 'Take care', fail: 'Fails', note: 'Good to know' };
const n0 = (x) => Math.round(x).toLocaleString('en-US');
// The height of a fall that ends at the same speed, in m; the speed is in m/s.
const fall = (u) => n3((u * u) / 19.62);
const people = (Ls) => n0(Math.round((Ls * 86400) / 150 / 100) * 100); // at 150 L a day each
const vonMises = (a, b) => Math.sqrt(a * a - a * b + b * b);
const curveSpeed = (R) => 5 * Math.floor(Math.sqrt(127 * R * (0.08 + 0.14)) / 5);
// Largest design speed (km/h) whose K value, m per percent, is not more than K (AASHTO stopping sight).
const speedFor = (table, K) => { let speed = 20; for (const [V, need] of table) if (K >= need) speed = V; return speed; };
const SAG = [[30, 6], [40, 9], [50, 13], [60, 18], [70, 23], [80, 30], [90, 38], [100, 45], [110, 55]];
const CREST = [[30, 2], [40, 4], [50, 7], [60, 11], [70, 17], [80, 26], [90, 39], [100, 52], [110, 74]];
// A demand against a strength: over it, over three quarters of it, or below.
const against = (x, strength, over, close, fine) => (x > strength ? ['fail', ...over] : x > 0.75 * strength ? ['warn', ...close] : ['ok', ...fine]);
const safety = (FS, want, bad, thin, good) => (FS < 1 ? ['fail', ...bad] : FS < want ? ['warn', ...thin] : ['ok', ...good]);

const MEMBERS = {
  L0U1: 'left end post', L4U3: 'right end post', U1L2: 'left diagonal', U3L2: 'right diagonal', U1L1: 'left hanger', U3L3: 'right hanger', U2L2: 'middle post',
  L0L1: 'bottom chord', L1L2: 'bottom chord', L2L3: 'bottom chord', L3L4: 'bottom chord', U1U2: 'top chord', U2U3: 'top chord',
};
const TIE = 200; const STRUT = 150; // kN, taken for the truss

// A prestressed girder of 40 MPa concrete, from the stresses at its two faces in MPa, compression positive.
function girder(top, bottom) {
  const low = Math.min(top, bottom); const high = Math.max(top, bottom); const face = bottom < top ? 'bottom' : 'top';
  if (high > 34) return ['fail', 'The concrete crushes', `It is pressed with ${n3(high)} MPa, and 40 MPa concrete crushes in a member at about 34. The girder shortens, splits along its length and is lost.`];
  if (low < -3.8) return ['fail', 'The girder cracks', `The ${face} is pulled with ${n3(-low)} MPa and concrete tears at about 3 to 4. ${face === 'bottom' ? 'Water gets in, the tendon rusts, and a rusted tendon can snap years later.' : 'The girder bows upward and cracks at the top, often right after the tendon is pulled.'}`];
  if (high > 24) return ['fail', 'It would not pass the stress check', `It is pressed with ${n3(high)} MPa. Designers allow about 24 for 40 MPa concrete, because it keeps shortening for years under more than that.`];
  if (low < -0.005) return ['warn', 'Small tension, no crack yet', `The ${face} is pulled with ${n3(-low)} MPa. ${face === 'bottom' ? 'Concrete holds this, but an overload could open a crack.' : 'The danger is when the beam carries little load, as just after the tendon is pulled.'}`];
  return ['ok', 'The girder stays closed', 'All the concrete at midspan is pressed together, so no crack can open and no water reaches the tendon.'];
}

export const LIVE_VERDICTS = {
  // ---------- PSAD ----------
  hill: (v, r) => (r.top <= 0 ? ['fail', 'The car leaves the road at the top', 'For a moment nobody can steer or brake. If the road bends or a truck comes the other way, the driver can do nothing until the wheels are back on the ground.']
    : r.a >= 9.81 * Math.cos(Math.PI / 6) ? ['fail', 'The car leaves the road on the slopes', 'The top would still hold it, but on the steep parts less of the weight presses on the road, so the wheels lift there first. Slow down before the hill.']
    : v.V > 0.7 * r.Vf ? ['warn', 'Little grip at the top', `At the top the road carries only ${n3((100 * r.top) / r.W)}% of the weight, so braking there is much weaker. In the dip the springs carry ${n3((100 * r.dip) / r.W)}%.`]
      : ['ok', 'The wheels keep their grip', `The road carries ${n3((100 * r.top) / r.W)}% of the weight at the top and ${n3((100 * r.dip) / r.W)}% in the dip. Whether the driver can see over the top in time is another check.`]),
  bin: (v, r) => (r.P > 15 ? ['fail', 'The wall gives way', `It is taken to hold 15 kN and the pipe pushes with ${n3(r.P)}. The wall breaks, the upper pipe drops, and both can roll over whoever stands there.`]
    : r.P > 10 ? ['warn', 'The wall is close to its limit', `The pipe pushes with ${n3(r.P)} kN of the 15 that the wall is taken to hold. A bump from a forklift could be enough.`]
      : ['ok', 'The stack is safe', `Each wall is pushed with ${n3(r.P)} kN and is taken to hold 15.`]),
  twist: (v, r) => ((r.s * Math.min(r.TA, r.TB)) / Math.max(r.TA, r.TB) > 145 ? ['fail', 'The whole shaft yields', `Mild steel yields in shear at about 145 MPa and both parts would go past it, up to ${n3(r.s)}. Neither can help the other. Use a thicker shaft.`]
    : r.s > 145 ? ['fail', 'The shaft yields', `Mild steel yields in shear at about 145 MPa and this shaft would reach ${n3(r.s)}. The part next to the ${v.a <= 1.5 ? 'left' : 'right'} end stays twisted, and the other part has to take more.`]
    : r.s > 99 ? ['warn', 'Over the usual design limit', `The shaft works at ${n3(r.s)} MPa and designers allow about 99. A sudden jam could twist it for good. ${v.a === 1.5 ? 'Use' : 'Move the torque toward the middle or use'} a thicker shaft.`]
      : ['ok', 'The shaft holds', `It works at ${n3(r.s)} MPa, and mild steel yields in shear at about 145.`]),
  post: (v, r) => (r.sunk ? ['fail', 'The marker is under water', 'Boats no longer see it and can hit it. In a flood this happens without anyone noticing. Use a longer post or a float on a chain.']
    : r.q < 25 ? ['warn', 'The post lies almost flat', `It leans at only ${n3(r.q)}°. Its end is just ${n3(r.tip)} m above the water, so a boat at night may run into it.`]
      : r.up && r.tip < 0.5 ? ['warn', 'Little of the post is left to see', `Only ${n3(r.tip)} m stands above the water. A little more rain in the hills and the marker is gone.`]
        : ['ok', 'The marker can be seen', `Its end is ${n3(r.tip)} m above the water. The anchor must hold ${n3(r.T)} N${r.T < 400 ? ', less than the weight of a child' : ''}.`]),
  sector: (v, r) => (r.F > 1500 ? ['fail', 'The hinge fails', `The hinge and its arms are taken to carry 1500 kN and the water pushes with ${n3(r.F)}. If the arms buckle, the gate is swept away and a wall of water runs downstream.`]
    : r.F > 1000 ? ['warn', 'The hinge is close to its limit', `It carries ${n3(r.F)} kN of the 1500 that it is taken to hold. Rust or a dry hinge that grips has broken such gates. Open the gate before the flood comes.`]
      : ['ok', 'The gate holds the water', `The hinge carries ${n3(r.F)} kN of the 1500 that it is taken to hold.`]),
  prop: (v, r) => (r.least > 6 ? ['fail', 'No 6 m pipe can do it', `Even the best prop is ${n3(r.least)} m long, and steel pipes are sold in lengths of 6 m. Splice two pipes or prop the wall from another place.`]
    : r.L > 6 ? ['fail', 'A 6 m pipe does not reach', `This place needs ${n3(r.L)} m. A 6 m pipe reaches if you move its foot toward the best place, ${n3(r.best)} m from the fence.`]
      : r.L < r.least * 1.02 ? ['ok', 'About the shortest prop', `It is ${n3(r.L)} m long. A 6 m pipe leaves ${n3(6 - r.L)} m to cut off, and a shorter prop is also harder to buckle.`]
        : ['warn', 'It reaches, but it is too long', `It is ${n3(r.L - r.least)} m longer than needed. A longer prop bends sideways more easily and wastes steel.`]),
  crate: (v, r) => (r.tips ? ['fail', 'The crate falls on its face', `At ${n3(r.P)} kN the back lifts off the floor before the crate slides. Whoever stands in front of it can be crushed. Push lower.`]
    : v.y > 0.8 * r.top ? ['warn', 'It slides, but it is about to tip', 'A crack in the floor that stops the front edge can tip it over. Push lower, and stop if the crate catches.']
      : ['ok', 'The crate slides safely', `It moves at ${n3(r.P)} kN, about the push of ${r.P <= 0.4 ? 'one person' : r.P <= 0.8 ? 'two people' : 'three or more people'}, and stays upright.`]),
  piles: (v, r) => (r.most > 900 ? v.x === 0 && v.y === 0 ? ['fail', 'All nine piles fail', `Each carries ${n3(r.most)} kN. They are taken to be safe for 600 and to fail at about 900. The column goes down with its cap, and the floors above crack.`]
    : v.x === 0 || v.y === 0 ? ['fail', 'A row of piles fails', `Three edge piles carry ${n3(r.most)} kN each. They are taken to be safe for 600 and to fail at about 900. That side sinks and the cap tilts.`]
    : ['fail', 'A corner pile fails', `It carries ${n3(r.most)} kN. The piles are taken to be safe for 600 and to fail at about 900. The corner sinks, the cap tilts, and the next piles take more than they can.`]
    : r.least < 0 ? ['warn', 'A pile is in tension', `The least loaded pile is pulled up with ${n3(-r.least)} kN. Piles that are not tied into the cap let that corner lift.`]
      : r.most > 600 ? ['warn', 'It would not pass the design check', `The most loaded pile carries ${n3(r.most)} kN, and 600 is taken as safe. It may stand for now, but the margin for an earthquake is used up.`]
        : ['ok', 'The piles share the load', `The most loaded pile carries ${n3(r.most)} kN of the 600 that is taken as safe.`]),
  floors: (v, r) => (r.safe < 1 ? ['fail', 'The building tips over', `The earthquake turns it with ${n3(r.M)} kN·m, more than its weight can hold. Unless piles hold down the back columns, it can fall on its side.`]
    : r.safe < 1.5 ? ['warn', 'The back columns may lift', `The weight holds only ${n3(r.safe)} times the overturning moment. The columns on one side can go into tension, and those on the other side take far more load.`]
      : ['ok', 'It will not overturn', `The weight holds ${n3(r.safe)} times the overturning moment. The columns of the ground floor still have to carry the whole ${n3(r.V)} kN of shear.`]),
  beam: (v, r) => against(r.Mmax, 100,
    ['The floor beam breaks', `The moment is ${n3(r.Mmax)} kN·m and this beam is taken to carry 100. The bottom bars yield, the cracks open wide under the load, and that part of the floor comes down.`],
    ['The beam holds, with little to spare', `It uses ${n3(r.Mmax)}% of a strength taken as 100 kN·m. A heavier machine, or the same load closer to midspan, could break it.`],
    ['The floor beam holds', `It uses ${n3(r.Mmax)}% of a strength taken as 100 kN·m. People below would only see a slight sag.`]),
  overhang: (v, r) => (r.RA < 0
    ? ['fail', 'The canopy tips over', `The back end lifts with ${n3(-r.RA)} kN. Unless column A holds it down with anchored bars, the beam rotates over B and the overhang drops on whoever is below.`]
    : against(Math.max(r.Mmax, -r.Mmin), 150,
      ['The beam breaks', `The largest moment is ${n3(Math.max(r.Mmax, -r.Mmin))} kN·m and the beam is taken to carry 150. ${-r.Mmin > r.Mmax ? 'It opens at the top over support B, and the overhang folds down.' : 'It opens at the bottom between the supports, and the floor falls.'}`],
      ['Close to the limit', `The largest moment is ${n3(Math.max(r.Mmax, -r.Mmin))} kN·m of the 150 that the beam is taken to carry. ${-r.Mmin > r.Mmax ? 'A party crowd at the edge' : 'More load between the supports'} could be enough to break it.`],
      ['The balcony is safe', `The largest moment is ${n3(Math.max(r.Mmax, -r.Mmin))} kN·m, and the beam is taken to carry 150.`])),
  cantilever: (v, r) => against(-r.MA, 150,
    ['The balcony falls', `The moment at the wall is ${n3(-r.MA)} kN·m and the section is taken to carry 150. It breaks at the wall in one piece. A cantilever has no second support to catch it.`],
    ['The balcony is nearly full', `The wall carries ${n3(-r.MA)} kN·m of the 150 it is taken to hold. Keep heavy planters and water tanks away from the edge.`],
    ['The balcony holds', `The wall carries ${n3(-r.MA)} kN·m of the 150 it is taken to hold. This is true only if the main bars are at the top.`]),
  'two-span': (v, r) => { const M = Math.max(r.MB, r.peak1, r.peak2); return M > 200
    ? ['fail', 'The beam breaks', `The largest moment is ${n3(M)} kN·m and the beam is taken to carry 200. ${r.MB >= M ? 'It cracks at the top over the middle column first, and then both spans sag.' : 'The longer span fails at its middle.'}`]
    : Math.min(r.RA, r.RC) < -0.005 ? ['warn', 'One end lifts off', 'The loaded span pushes the other end up. Without anchor bolts there, the deck bangs up and down each time a truck passes.']
      : M > 150 ? ['warn', 'Close to the limit', `The largest moment is ${n3(M)} kN·m of the 200 that the beam is taken to carry. A second layer of tiles or a new wall would use up the rest.`]
        : ['ok', 'The beam holds', `The largest moment is ${n3(M)} kN·m of the 200 that the beam is taken to carry. The middle column still takes ${n3(r.RB)} kN, so check its footing.`]; },
  truck: (v, r) => { const m = movingAxles(v); const worst = Math.max(m.M, m.Msingle); return r.Mmax > 600
    ? ['fail', 'The bridge fails under this truck', `The girder is taken to carry 600 kN·m and the truck now puts ${n3(r.Mmax)} on it. The girder yields near the heavy axle, and the bridge can drop with the truck.`]
    : worst > 600 ? ['warn', 'Safe here, not further on', `The girder holds now, but this truck reaches ${n3(worst)} kN·m near midspan and the girder is taken to carry 600. This is what a weight limit sign is for.`]
      : ['ok', 'The bridge carries the truck', `Even at the worst place the girder feels ${n3(worst)} kN·m, and it is taken to carry 600.`]; },
  influence: (v, r) => (r.M > 250
    ? ['fail', 'The girder breaks at this section', `The load puts ${n3(r.M)} kN·m on a section taken to carry 250. The crane or truck must not stop here.`]
    : r.Mmax > 250 ? ['warn', 'Safe here, not everywhere', `When the load reaches the section it makes ${n3(r.Mmax)} kN·m, and the section is taken to carry 250. The load must not cross.`]
      : ['ok', 'The load can cross', `The worst this load can do to the section is ${n3(r.Mmax)} kN·m, and it is taken to carry 250.`]),
  truss: (v, r) => { const use = ([, F]) => (F > 0 ? F / TIE : -F / STRUT); const top = Object.entries(r.members).reduce((a, b) => (use(b) > use(a) ? b : a)); const [name, F] = top; const k = use(top); const word = `${MEMBERS[name]} ${F > 0 ? 'is pulled' : 'is pressed'} with ${n3(Math.abs(F))} kN`; return k > 1
    ? ['fail', 'The bridge collapses', `The ${word} and is taken to hold ${F > 0 ? `${TIE}. It tears` : `${STRUT}. It buckles sideways`}. A simple truss has no spare member, so losing one brings the whole bridge down with the truck.`]
    : k > 0.75 ? ['warn', 'The bridge is near its limit', `The ${word}, and it is taken to hold ${F > 0 ? TIE : STRUT}. An overloaded truck behind this one, or some rust, would be enough to bring it down.`]
      : ['ok', 'The truck crosses safely', `The hardest working member is the ${MEMBERS[name]}, with ${n3(Math.abs(F))} kN. Members are taken to hold ${TIE} kN in tension and ${STRUT} in compression.`]; },
  frame: (v, r) => { const part = (1000 * v.h) / r.sway; return part < 50
    ? ['fail', 'It would not pass an earthquake check', `The top moves ${n3(r.sway)} mm, or 1/${n0(part)} of the height. Codes stop at about 1/50. Walls and stairs break loose, and the weight above starts to push the leaning columns over.`]
    : part < 400 ? ['warn', 'It stands, but it moves a lot', `The top moves 1/${n0(part)} of the height. Over about 1/400, hollow block walls crack, windows break and doors jam, even though the frame survives.`]
      : ['ok', 'The frame is stiff enough', `The top moves only 1/${n0(part)} of the height. People inside would hardly notice, and the walls stay whole.`]; },
  hinge: (v, r) => { const M = Math.max(Math.abs(r.Ma), Math.abs(r.Mb)); return against(M, 350,
    ['The knee gives way', `The worst knee feels ${n3(M)} kN·m and is taken to carry 350. It opens up, the hinge at the middle drops, and the warehouse roof folds down.`],
    ['The knee is close to its limit', `The worst knee feels ${n3(M)} kN·m of the 350 it is taken to carry. A typhoon from the side could finish it.`],
    ['The warehouse stands', `The worst knee feels ${n3(M)} kN·m of the 350 it is taken to carry. The right foot pushes outward with ${n3(r.Hb)} kN, so its footing must not slide.`]); },
  cable: (v, r) => (r.Tmax > 250
    ? ['fail', 'The cable snaps', `It is pulled with ${n3(r.Tmax)} kN, and a wire rope of about 20 mm is taken to break at 250. A broken rope whips back and can kill. Give it more sag.`]
    : r.Tmax > 250 / 3 ? ['warn', 'Over the working load', `It is pulled with ${n3(r.Tmax)} kN. The rope is taken to break at 250, and designers keep a factor of three for a fixed cable, so it should carry no more than ${n3(250 / 3)}. Lifting ropes need five.`]
      : ['ok', 'The cable is safe', `It is pulled with ${n3(r.Tmax)} kN, less than a third of the 250 kN at which the rope is taken to break.`]),
  arch: (v, r) => { const M = Math.max(r.Mmax, -r.Mmin); return against(M, 800,
    ['The arch breaks', `It bends with ${n3(M)} kN·m and is taken to carry 800. It cracks beside the load, a fourth hinge forms, and an arch with four hinges falls.`],
    ['The arch is close to its limit', `It bends with ${n3(M)} kN·m of the 800 it is taken to carry. One heavy truck on one side is worse for an arch than a full deck.`],
    ['The arch stands', `It bends with ${n3(M)} kN·m of the 800 it is taken to carry. The banks must also resist a thrust of ${n3(r.H)} kN. If they slide apart, the arch drops.`]); },
  mohr: (v, r) => { const s = vonMises(r.s1, r.s2); return s > 150
    ? ['fail', 'It would not pass the stress check', `The combined stress is ${n3(s)} MPa. For ordinary steel that yields at 248, designers allow about 150. It has not broken yet, but the safety margin is gone.`]
    : r.s1 > 3 ? ['ok', 'Steel holds, concrete would crack', `The combined stress is ${n3(s)} MPa, fine for steel. Plain concrete tears at about 3 MPa, so it would crack square to σ₁.`]
      : r.s2 < -21 ? ['ok', 'Steel holds, weak concrete would crush', `Nothing pulls here, but the material is pressed with ${n3(-r.s2)} MPa. Ordinary concrete crushes at about 21 to 35.`]
        : ['ok', 'No tension worth fearing', 'The material is pressed in every direction, or nearly so. Neither steel nor concrete would crack from this.']; },
  gauge: (v, r) => (r.R < 1 ? ['ok', 'Any direction will do', 'The strain is the same in every direction, so the gauge cannot mislead the inspector.']
    : (r.e1 - r.read) / (2 * r.R) > 0.15 ? ['warn', 'The gauge hides the danger', `It reads ${n3(r.read).replace('-', '−')} while the steel really stretches ${n3(r.e1).replace('-', '−')} in another direction. An inspector who trusts this one gauge would call the bridge safer than it is.`]
      : ['ok', 'The gauge tells the truth', 'It points close to the direction of the largest strain. An inspector can trust this reading.']),
  torsion: (v, r) => (r.tau > 230 ? ['fail', 'The shaft twists off', `${n3(r.tau)} MPa is more than mild steel can take in shear, about 230 MPa. The shaft breaks, and the mixer or pump stops at once.`]
    : r.tau > 145 ? ['fail', 'The shaft stays twisted', `Above about 145 MPa mild steel yields. The shaft keeps a permanent twist, shakes when it turns, and soon breaks.`]
      : r.tau > 99 ? ['warn', 'Over the usual design limit', `The steel does not yield yet, but designers allow only about 99 MPa. A sudden jam of the machine could twist it off.`]
        : ['ok', 'The shaft turns safely', `It works at ${n3(r.tau)} MPa and mild steel yields in shear at about 145.`]),
  tee: (v, r) => { const s = Math.max(r.top, r.bottom); return s > 50
    ? ['fail', 'The beam splits', `Taken as a glued timber beam, it breaks at about 50 MPa and feels ${n3(s)}. The bottom fibers tear with a loud crack, and it drops.`]
    : s > 17 ? ['warn', 'It would not pass a design check', `Taken as a glued timber beam, it feels ${n3(s)} MPa. Strong wood is designed for about 17, because knots and years of load weaken it. It may stand for months and then break.`]
      : ['ok', 'The beam is safe', `Taken as a glued timber beam, it feels ${n3(s)} MPa, and strong wood is designed for about 17.`]; },
  bend: (v, r) => (r.max > 2 * r.limit ? ['fail', 'Far too soft to use', `It sags ${n3(r.max)} mm. It would not pass inspection: the ceiling cracks, tiles pop up, doors jam, and the floor bounces when people walk.`]
    : r.max > r.limit ? ['warn', 'It holds but bends too much', `It sags ${n3(r.max)} mm, over the limit of ${n3(r.limit)}. Nobody gets hurt, but the ceiling below cracks and the doors begin to stick.`]
      : ['ok', 'The floor feels solid', `It sags ${n3(r.max)} mm, within the limit of ${n3(r.limit)}. Ceilings and tiles stay whole.`]),
  section: (v, r) => (v.As < (Math.max(0.25 * Math.sqrt(v.fc), 1.4) * v.b * v.d) / 420
    ? ['fail', 'It can snap without warning', 'There is too little steel. When the concrete cracks for the first time, the bars cannot take over, and the beam drops at once. The code does not allow it.']
    : r.epsT < 0.004 ? ['fail', 'It would crush without warning', 'There is too much steel for this depth. In an earthquake the concrete bursts before the bars stretch, so nobody sees big cracks in time to get out. The code does not allow it.']
      : r.epsT < 0.005 ? ['warn', 'Allowed, but not a kind failure', 'The bars stretch less than designers like, so the code lowers φ. The beam would give only a short warning.']
        : ['ok', 'It warns before it fails', `Up to ${n3(r.phiMn)} kN·m it holds. If overloaded, the bars stretch and the beam sags and cracks for all to see, which gives people time to leave.`]),
  stirrups: (v, r) => (r.small ? ['fail', 'The beam is too small', 'More stirrups cannot save it. The concrete between the cracks crushes near the column. Make the beam wider or deeper.']
    : r.phiVn < r.Vud ? ['fail', 'It fails in shear', `The beam can carry ${n3(r.phiVn)} kN near the support and needs ${n3(r.Vud)}. A slanted crack opens beside the column and the floor falls suddenly. Many buildings were lost this way in earthquakes.`]
      : v.s > r.sOk + 0.5 ? ['warn', 'It would not pass inspection', 'It is strong enough on paper, but the stirrups are farther apart than the code allows, so a slanted crack may meet only one of them, or none.']
        : ['ok', 'The stirrups do their job', `The beam can carry ${n3(r.phiVn)} kN near the support and needs ${n3(r.Vud)}. Cracks stay thin.`]),
  interaction: (v, r) => (r.epsT >= 0.005 ? ['ok', 'The column bends before it breaks', 'The far bars stretch a lot, so in an earthquake this column sways and cracks but keeps holding the floor.']
    : r.epsT > 0.0021 ? ['warn', 'Little warning before failure', 'The far bars yield only a little before the concrete crushes. Close ties are what keep this column in one piece in an earthquake.']
      : ['warn', 'This column fails suddenly', `The concrete crushes before the far bars yield. ${r.capped ? 'It is a heavily loaded column of a lower floor. ' : ''}If it goes, the floors above come down, so the code cuts its strength by 35%.`]),
  prestress: (v, r) => girder(r.top, r.bottom),
  tendon: (v, r) => girder(r.top, r.fa - r.fb),
  footing: (v, r) => (r.qmax > 200 ? ['fail', v.e === 0 ? 'The footing sinks' : 'The footing sinks and tilts', v.e === 0 ? `The soil feels ${n3(r.qmax)} kPa everywhere and is taken to carry 200. The whole footing goes down, and the floor above cracks around the column.` : `The soil under one edge feels ${n3(r.qmax)} kPa and is taken to carry 200. That edge goes down first, and the column leans with it.`]
    : r.contact < v.L ? ['warn', 'One edge lifts off', `Only ${n3((100 * r.contact) / v.L)}% of the base touches the soil. The post rocks in strong wind, and each rocking makes it worse.`]
      : ['ok', 'The footing sits firmly', `The soil feels at most ${n3(r.qmax)} kPa and is taken to carry 200, and the whole base is in contact.`]),
  corner: (v, r) => (r.max > 200 && v.x === 0 && v.y === 0 ? ['fail', 'The footing sinks', `The soil feels ${n3(r.max)} kPa everywhere and is taken to carry 200. The whole footing goes down.`] : r.max > 200 ? ['fail', 'The worst corner sinks', `The soil there feels ${n3(r.max)} kPa and is taken to carry 200. The footing tilts toward that corner, and the walls above crack along a diagonal.`]
    : r.lifts ? ['warn', 'Part of the footing lifts', `Only ${n3(r.part)}% of the base presses on the soil. In an earthquake the column would rock on it.`]
      : ['ok', 'The footing sits firmly', `The worst corner feels ${n3(r.max)} kPa and the soil is taken to carry 200.`]),
  plan: (v, r) => (!r.fits ? ['fail', 'This footing cannot be built', 'No trapezoid of this length puts its center under the two columns. Pour it anyway and it tilts toward the heavier column.']
    : Math.min(r.B1, r.B2) < 0.5 ? ['warn', 'One end is too narrow', `It is only ${n3(Math.min(r.B1, r.B2))} m wide at one end. The tip is too thin to hold its bars and may crack off. Shorten the footing beyond that column.`]
      : ['ok', 'Both columns settle together', 'The center of the footing is under the resultant, so the soil feels the same pressure everywhere and the building does not tilt.']),
  column: (v, r) => (r.sl > 200.01 ? ['fail', 'Too slender to use', `KL/r is ${n3(r.sl)}, and it should not exceed 200. A post like this bows when a forklift touches it and folds without warning.`]
    : !r.inelastic ? ['warn', 'It would buckle suddenly', `Up to ${n3(r.phiPn)} kN it stands straight. Past that it bows sideways and folds in a moment, with no cracks to warn anyone. A brace at mid-height helps most.`]
      : ['ok', 'A sturdy column', `It is designed for ${n3(r.phiPn)} kN, the weight of about ${n0(r.phiPn / 12)} small cars.`]),
  bolts: (v, r) => (r.stress > 372 ? ['fail', 'The worst bolt shears off', `It feels ${n3(r.stress)} MPa and an A325 bolt breaks at about 372. Its load jumps to the next bolt, and the bracket unzips one bolt after another.`]
    : r.stress > 279 ? ['fail', 'It would not pass the design check', `The worst bolt feels ${n3(r.stress)} MPa and design allows 279 for an A325 bolt. It may hold today, but the margin for a jolt is gone.`]
      : r.stress > 209 ? ['warn', 'Close to the design limit', `The worst bolt feels ${n3(r.stress)} MPa of the 279 that design allows for an A325 bolt. One loose bolt would overload the rest.`]
        : ['ok', 'The bracket holds', `The worst bolt feels ${n3(r.stress)} MPa of the 279 that design allows for an A325 bolt.`]),
  drift: (v, r) => (r.ds > 1.4 ? ['fail', 'The story could topple', `The weight adds ${n3(100 * (r.ds - 1))}% to the first movement. The code stops at 40%, because beyond it a strong aftershock can push the whole story over. Add walls or stiffer columns.`]
    : r.Q > 0.05 ? ['warn', 'The weight pushes it farther', `The story leans ${n3(r.end)} mm instead of ${n3(v.d)}. Leave this out of the design and the columns are weaker than you think in an earthquake.`]
      : ['ok', 'The story is stiff', 'The weight above adds almost nothing to the lean. The building comes back straight after the shaking.']),
  tank: (v, r) => (r.up > 0 ? ['fail', 'The typhoon blows it over', `The windward feet lift with ${n3(r.up)} kN each. Without anchor bolts and a heavy footing, the tower falls. Fill the tank before a storm.`]
    : -r.up < 0.25 * (r.down + r.up) / 2 ? ['warn', 'It barely stays down', 'The windward feet hardly press on the ground. A gust a little stronger than this one would lift them.']
      : ['ok', 'The tower stands', `All four feet press on the ground, the windward ones with ${n3(-r.up)} kN. Wind of ${n0(3.6 * v.V)} km/h is not enough to turn it over.`]),
  sway: (v, r) => (r.force > 40 ? ['fail', 'It will not survive without damage', `The shaking pushes with ${n3(r.force)}% of the weight of the building. Ordinary buildings are designed for far less. Columns crack and hinge at their ends, and a poorly tied one collapses.`]
    : r.force > 20 ? ['warn', 'Expect cracks and broken walls', `The shaking pushes with ${n3(r.force)}% of the weight. A well detailed building stands, but walls crack, ceilings fall and it needs an inspection before people return.`]
      : ['ok', 'The building rides it out', `The shaking pushes with only ${n3(r.force)}% of the weight. Lamps swing and people are scared, but the frame stays whole.`]),

  // ---------- MSTE ----------
  haul: (v, r) => (r.state === 'rest' ? ['ok', 'Nothing moves', 'Friction holds the load. If the brake of the hoist fails, this cart stays where it is.']
    : r.state === 'down' ? ['fail', 'The cart runs away', 'It slides down the slope and drags the counterweight up. Anyone behind the cart would be hit. Never stand below a load on a slope.']
      : r.v > 2 ? ['warn', 'The counterweight hits hard', `It lands at ${n3(r.v)} m/s, like a drop from ${fall(r.v)} m. Fence off the place where it comes down.`]
        : ['ok', 'The cart climbs gently', `The counterweight lands at ${n3(r.v)} m/s, slow enough to stop with a simple pad.`]),
  ladder: (v, r) => (r.FS < 1 ? ['fail', 'The ladder slides and the person falls', `The foot shoots out while the person is ${n3(v.s)} m along the ladder. Pull the foot closer to the wall, or have somebody hold it.`]
    : r.sMax < 6 ? ['warn', 'Safe here, not at the top', `The ladder slips when the person climbs past ${n3(r.sMax)} m along it. Tie the top or move the foot closer to the wall first.`]
      : ['ok', 'The ladder will not slip', 'The floor grips well enough for the person anywhere on it. Still stay off the top rungs, where there is nothing to hold.']),
  wedge: (v, r) => (!r.holds ? ['fail', 'The wedge shoots out', `Let go and the load of ${n3(v.W)} kN squeezes it out and drops. Hands under that load would be crushed.`]
    : Math.abs(r.Q) < 0.1 * v.W ? ['warn', 'It holds by a hair', 'A small knock, some oil or vibration from traffic could loosen it. Nail or weld it in place.']
      : ['ok', 'The wedge stays in place', 'You can let go. It keeps holding the formwork or the machine by friction alone.']),
  lot: (v, r) => (!r.half ? ['warn', 'An odd lot is hard to use', 'It bends inward at D. A house plan loses that corner, and buyers pay less for a lot like this.']
    : ['note', 'What a mistake costs', `At 10,000 pesos for a square meter this lot is worth about ${n3(r.area / 100)} million pesos. A corner staked wrongly by a few centimeters can still end in a court case with the neighbor.`]),
  curve: (v, r) => { const V = curveSpeed(r.R); return V < 60
    ? ['warn', `A sharp curve, for ${V} km/h`, `Banked at 8%, cars can take it at about ${V} km/h. A bus that comes in much faster would leave the road. Put up signs and a guard rail.`]
    : ['ok', `Comfortable at ${V} km/h`, `Banked at 8%, cars can take this curve at about ${V} km/h without sliding.`]; },
  tree: (v, r) => { const V = curveSpeed(r.R); return V < 40
    ? ['fail', 'Saving the tree makes a bad road', `The radius of ${n3(r.R)} m is good for only ${V} km/h. Trucks would cut the corner and hit the tree anyway. Move the road or the tree.`]
    : V < 60 ? ['warn', `The tree stays, the speed drops`, `The radius of ${n3(r.R)} m is good for about ${V} km/h. That suits a village street, not a highway.`]
      : ['ok', 'Both the tree and the traffic win', `The radius of ${n3(r.R)} m is good for about ${V} km/h.`]; },
  bank: (v, r) => (r.need > v.f ? ['fail', 'The car flies off the road', `At ${n3(v.V)} km/h the tires cannot hold it, and it slides over the outer edge. The highest speed here is ${n3(r.top)} km/h, less in the rain.`]
    : r.need < -v.f ? ['fail', 'The car slides to the inside', 'The road is so steep across that a slow truck slips down or tips over. This happens on oily or wet curves.']
      : r.need > 0.75 * v.f ? ['warn', 'The tires are near their limit', `Rain, a worn tire or a tap on the brake would send the car out. The highest speed here is ${n3(r.top)} km/h.`]
        : ['ok', 'The car takes the curve safely', `The tires have grip to spare. The highest speed here is ${n3(r.top)} km/h.`]),
  sag: (v) => { const K = v.L / (v.g2 - v.g1); const V = speedFor(SAG, K); return V < 60
    ? ['warn', `Too short for fast traffic`, `The curve suits about ${V} km/h. At night, headlights do not reach far enough at a higher speed, and drivers feel pressed into the seat.`]
    : ['ok', `Good for ${V} km/h`, 'Headlights light enough of the road at night. Put the drain at the low point, or the dip becomes a pond in every heavy rain.']; },
  uneven: (v, r) => { const K = Math.min(v.L1 / Math.abs(r.at - v.g1), v.L2 / Math.abs(v.g2 - r.at)); const crest = v.g1 > v.g2; const V = speedFor(crest ? CREST : SAG, K); return v.g1 === v.g2 ? ['ok', 'No curve is needed', 'The two grades are the same, so the road goes straight on.']
    : V < 60 ? ['warn', `Its sharp half is for ${V} km/h`, crest ? `A driver who comes over the top faster than that sees a stopped truck too late.` : 'At a higher speed the headlights do not reach far enough at night.']
      : ['ok', `Good for ${V} km/h`, crest ? 'A driver sees over the top early enough to stop.' : 'Headlights light enough of the road at night.']; },
  stopping: (v, r) => { const u = r.hit / 3.6; return r.hit > 30
    ? ['fail', `Crash at ${n0(r.hit)} km/h`, `For the people in the car that is like falling from ${fall(u)} m. A person on foot who is hit at this speed ${r.hit > 50 ? 'is often killed' : 'may not survive'}.`]
    : r.hit > 0 ? ['fail', `Crash at ${n0(r.hit)} km/h`, `It is a slow hit, like a fall from ${fall(u)} m. The car is damaged, and a person on foot is still badly hurt.`]
      : r.spare < v.V / 3.6 ? ['warn', 'The car stops just in time', `Only ${n3(r.spare)} m are left. A glance at the phone, one more second, would have ended in a crash.`]
        : ['ok', 'The car stops in time', `It stops ${n3(r.spare)} m before the obstacle.`]; },
  level: (v, r) => { const e = Math.abs(r.err); return e > 15 ? ['fail', 'This level run must be repeated', `One setup is already wrong by ${n3(e)} mm. In a sewer of 80 m at a slope of 0.5% that is ${n3((100 * e) / 400)}% of the whole fall, and the next setups can add to it.`]
    : e > 3.4 ? ['warn', 'Too large for good work', `The error is ${n3(e)} mm. Ordinary leveling allows about 12 mm times the root of the kilometers, which is 3.4 mm here.`]
      : ['ok', 'Good leveling', e < 0.05 ? (v.t === 0 ? 'The error is zero because the line of sight is level.' : 'The error is zero, even though the instrument is out of adjustment.') : `The error is ${n3(e)} mm, inside the 3.4 mm that ordinary leveling allows for 80 m.`]; },
  skid: (v, r) => (v.V >= 30 ? ['fail', 'A serious crash', `The car still hit at ${n3(v.V)} km/h, like a fall from ${fall(v.V / 3.6)} m. The skid marks prove that it was doing ${n3(r.U)} km/h, whatever the driver says.`]
    : v.V > 0 ? ['warn', 'A crash that braking softened', `The car was doing ${n3(r.U)} km/h and hit at ${n3(v.V)}. The brakes took away ${n0((100 * r.lost) / (r.U * r.U))}% of the energy.`]
      : ['ok', 'The car stopped in time', `It was doing ${n3(r.U)} km/h, and the marks alone prove it.`]),
  traffic: (v, r) => (r.speed(v.k) < 2 ? ['fail', 'Nothing moves', 'The road is packed bumper to bumper. Even an ambulance cannot get through.'] : v.k > 1.05 * r.kCap ? ['fail', 'This is a traffic jam', `Cars crawl at ${n3(r.speed(v.k))} km/h, and more cars make it worse. A trip of 10 km takes ${n0(600 / r.speed(v.k))} minutes.`]
    : v.k > 0.8 * r.kCap ? ['warn', 'The road is nearly full', 'It still moves. One stalled bus or one hard brake now turns it into a jam that lasts long after the cause is gone.']
      : ['ok', 'The traffic flows', `Cars move at ${n3(r.speed(v.k))} km/h. A trip of 10 km takes ${n0(600 / r.speed(v.k))} minutes.`]),
  queue: (v, r) => (r.x > 1 ? ['fail', 'The queue never clears', 'Some cars wait for two or three greens. Within an hour the line blocks the junction behind it, and the whole area stops.']
    : r.delay > 35 || r.x > 0.85 ? ['warn', 'Drivers lose patience', `The average wait is ${n3(r.delay)} s and the green is ${n3(100 * r.x)}% used. A little more traffic and the queue stops clearing.`]
      : ['ok', 'The junction works well', `The average wait is ${n3(r.delay)} s, and everybody gets through on one green.`]),
  roads: (v, r) => { const lost = ((r.mean - r.least) * v.q * 100) / 60; return r.mean > 1.25 * r.least
    ? ['fail', 'The city wastes hours', `Drivers lose ${n0(lost)} hours in every hour of traffic, because too many use the same road.`]
    : r.mean > 1.05 * r.least ? ['warn', 'Some time is wasted', `With a better split, drivers would save ${n0(lost)} hours in every hour of traffic. A toll or a sign can move them.`]
      : ['ok', 'The roads share the load well', 'No other split would save drivers much time.']; },
  wave: (v, r) => (r.share > 70 ? ['ok', 'A green wave', `${n3(r.share)}% of the cars pass both signals without a stop. Less fuel, less smoke, fewer crashes from behind.`]
    : r.share > 15 ? ['warn', 'Many cars must stop', `Only ${n3(r.share)}% pass without a stop. Start the second green ${n0(r.best)} s after the first and it becomes a green wave.`]
      : ['fail', 'Red light after red light', `Almost everybody stops at the second signal. It costs nothing to fix: start its green ${n0(r.best)} s after the first.`]),
  crane: (v, r) => (!(r.use <= 100) ? ['fail', 'The crane tips over', 'It falls toward the load. The boom lands across the site and the operator may not get out. Bring the load closer before lifting.']
    : r.use > 75 ? ['warn', 'Over the safe load', `It uses ${n3(r.use)}% of the tipping load, and the usual limit is 75%. A gust of wind or a soft spot under an outrigger turns it over.`]
      : ['ok', 'A safe lift', `It uses ${n3(r.use)}% of the tipping load. At this reach the crane may lift ${n3(r.Pa)} kN.`]),
  projectile: (v, r) => ['note', `Keep people ${n0(Math.ceil(r.range / 5) * 5)} m away`, `A bolt thrown like this comes down at ${n0(3.6 * r.impactSpeed)} km/h, like a drop from ${fall(r.impactSpeed)} m. A hard hat may not be enough.`],
  carts: (v, r) => (!r.meet ? ['ok', 'No collision', 'The left cart never catches the right one.']
    : v.e >= 0.7 ? ['note', 'A hard bounce', 'The carts jump apart like steel balls. In a car, passengers would feel a much larger jolt than in one that crumples.']
      : ['note', 'The metal takes the hit', `${n3((100 * r.lost) / r.before)}% of the energy goes into bending and heat. Cars are built to crumple this way, so that the people inside feel less.`]),
  pulley: (v, r) => (v.h === 0 ? ['note', 'It has not moved yet', 'Let the heavier load go down and see how fast it gets.'] : r.v > 3 ? ['warn', 'The load comes down too fast', `It moves at ${n3(r.v)} m/s, like a drop from ${fall(r.v)} m. On a site it would break the floor or a foot. A hoist needs a brake.`]
    : r.v > 1 ? ['warn', 'The load needs a brake', `It moves at ${n3(r.v)} m/s after ${n3(v.h)} m and keeps gaining speed. Do not try to stop the rope by hand.`]
      : ['ok', 'Slow enough to handle', `It moves at only ${n3(r.v)} m/s after ${n3(v.h)} m.`]),
  slide: (v, r) => { const g = (1000 * v.k * r.most) / (100 * 9.81); return g > 5
    ? ['warn', 'The stop is too hard', `The spring pushes back with up to ${n3(g)} times the weight of the block. Goods break, and a person in a cart would be hurt. A softer, longer spring helps.`]
    : ['ok', 'The spring stops it', `It pushes back with up to ${n3(g)} times the weight of the block. Packed goods survive that, but a passenger would still be shaken.`]; },
  box: (v, r) => { const part = (100 * r.V(v.x)) / r.Vmax; return part < 70
    ? ['warn', 'Wasted material', `This box holds only ${n0(part)}% of what the same sheet could hold. A factory would lose money on every box.`]
    : ['ok', part > 99 ? 'The best use of the sheet' : 'A good use of the sheet', `This box holds ${n0(part)}% of the most that the sheet can give.`]; },
  path: (v, r) => (r.critical.length > 3 ? ['warn', 'Every trade can delay the project', `${r.critical.length} of 5 activities have no float. One late delivery or one rainy day moves the turnover past day ${r.T}, and each late day is charged to the contractor.`]
    : ['note', `Turnover on day ${r.T}`, `A delay in ${r.critical.join(', ')} delays the whole project and costs liquidated damages. The others have some days to spare.`]),
  normal: (v, r) => { const out = n0(10 * (100 - r.between)); return r.between >= 95
    ? ['ok', 'Nearly all pass', `If these are the limits of a specification, about ${out} of 1,000 pieces are rejected.`]
    : r.between >= 70 ? ['warn', 'Too many rejects', `If these are the limits of a specification, about ${out} of 1,000 pieces are rejected. The supplier must work more evenly.`]
      : ['fail', 'The batch would not be accepted', `If these are the limits of a specification, about ${out} of 1,000 pieces are rejected.`]; },
  sample: (v, r) => { const pass = 100 * r.atMost; return v.p >= 10
    ? pass > 50 ? ['fail', 'A bad lot gets in', `${v.p} of every 100 pieces are bad, and this check still lets the lot pass ${n0(pass)} times in 100. Those bolts or blocks end up in the building.`]
      : pass > 10 ? ['warn', 'A bad lot can slip through', `${v.p} of every 100 pieces are bad, and the lot still passes ${n0(pass)} times in 100. A larger sample would catch it more often.`]
        : ['ok', 'The check stops a bad lot', `${v.p} of every 100 pieces are bad, and the lot is rejected ${n0(100 - pass)} times in 100.`]
    : pass < 50 ? ['warn', 'A fairly good lot is turned away', `Only ${v.p} of every 100 pieces are bad, and the check rejects the lot ${n0(100 - pass)} times in 100. The site waits for new material.`]
      : ['ok', 'A fairly good lot gets in', `Only ${v.p} of every 100 pieces are bad, and the lot passes ${n0(pass)} times in 100.`]; },
  fit: (v, r) => (r.r === null ? ['note', 'Nothing depends on x', 'Every y is the same, so x tells you nothing about it. Look for another cause.'] : Math.abs(r.r) < 0.7 ? ['warn', 'Do not build on this line', 'The points scatter too much. A strength or a settlement read from this line could be far from the real one. Take more measurements.']
    : Math.abs(r.r) < 0.95 ? ['note', 'A rough guide only', 'The line shows the trend, but a single result can still be well off. Leave a margin.']
      : ['ok', 'The line can be trusted', 'The points follow it closely. Reading between them is safe, going far beyond them is not.']),
  tangent: (v, r) => (Math.abs(r.gap) > 0.5 ? ['warn', 'Two far points mislead you', `Taken as a hillside, two points this far apart give a slope of ${n3(r.secant).replace('-', '−')} and the ground has ${n3(r.slope).replace('-', '−')} at the first point. A road laid from it would need extra cutting or filling.`]
    : ['ok', 'Close points tell the truth', 'Taken as a hillside, the slope measured between the two points is almost the real slope of the ground. This is why surveyors take points close together on a bend.']),
  camera: (v, r) => (r.w > 6 ? ['warn', 'The camera must turn quickly', `It turns ${n3(r.w)}° every second, and near the ground the turning changes fastest. Move it back for a steadier picture.`]
    : ['ok', 'Easy to follow', `The camera turns ${n3(r.w)}° every second, slow enough for a person to follow the load.`]),
  integral: (v, r) => { const e = 100 * Math.abs([r.mid, r.trap, r.simpson][v.rule - 1] / r.exact - 1); const lost = n0(100 * e); return e > 5
    ? ['fail', 'This estimate loses money', `The error is ${n3(e)}%. In 10,000 m³ of earthwork that is ${lost} m³ that somebody pays for wrongly. Take more sections.`]
    : e > 1 ? ['warn', 'Too rough for a bill', `The error is ${n3(e)}%. In 10,000 m³ of earthwork that is ${lost} m³, and somebody will dispute it.`]
      : ['ok', 'Good enough to be paid by', `The error is ${e < 0.01 ? 'under 0.01' : n3(e)}%. In 10,000 m³ of earthwork that is ${lost === '0' ? 'less than 1' : lost} m³.`]; },
  newton: (v, r) => (r.n === null ? ['fail', 'No answer after eight steps', 'Design programs use this method for deflections and pipe flows. From a guess like this the program wanders and may stop with an error. Start closer to the root.']
    : r.n > 5 ? ['warn', 'It gets there slowly', `The program needs ${r.n} steps. In a building with thousands of unknowns that is the difference between minutes and hours.`]
      : ['ok', 'The computer finds it at once', `${r.n} ${r.n === 1 ? 'step is' : 'steps are'} enough. Design programs solve cracked concrete and pipe networks this way.`]),
  chord: (v, r) => (r.error > 0.1 ? ['warn', 'Too rough to build from', `The answer is off by ${n3(r.error)}. If it were a depth in meters, the footing would be dug ${n0(100 * r.error)} cm wrong.`]
    : r.error > 0.01 ? ['warn', 'Nearly there', `The answer is off by ${n3(r.error)}. If it were a depth in meters, that is about ${n0(100 * r.error)} cm. One or two more chords fix it.`]
      : ['ok', 'Good enough to build from', 'If it were a depth in meters, the error would be under 1 cm, less than a shovel can follow.']),
  eigen: (v, r) => (r.small < -0.005 ? ['fail', 'A structure like this falls over', 'Read the matrix as the stiffness of a frame. A negative eigenvalue means that it does not push back in one direction. The smallest nudge makes it buckle.']
    : r.small < 0.3 ? ['warn', 'Almost no resistance one way', 'Read the matrix as the stiffness of a frame. It is nearly free to move along one of the solid lines, like a rack without a diagonal brace.']
      : ['ok', 'Stiff in every direction', 'Read the matrix as the stiffness of a frame. It pushes back whichever way you push, so it is stable.']),
  shake: (v, r) => { const push = (100 * r.G) / v.F; return r.D > 4 ? ['fail', 'Resonance shakes it apart', `The machine moves ${n3(r.D)} times as much as under a slow push. Bolts loosen, pipes crack, and the slab under it breaks up. Change the speed or the springs.`]
    : r.D > 1.5 ? ['warn', 'The floor feels it', `The machine moves ${n3(r.D)} times as much as under a slow push. People nearby complain, and welds tire over the years.`]
      : push > 100 ? ['warn', 'The machine is calm, the floor is not', `The machine moves little, but the floor feels ${n0(push)}% of the push. Softer springs or a faster machine would help.`]
        : ['ok', 'The machine runs smoothly', `The floor feels ${n0(push)}% of the push. ${push < 50 ? 'The springs keep most of the shaking away from it.' : 'Softer springs would keep more of it away.'}`]; },
  horn: (v, r) => (v.v === 0 ? ['ok', 'The truck is parked', 'The tone does not change, so nothing is coming at you.']
    : ['note', 'Your ears tell you it is coming', `A tone that is higher than normal means that it comes closer. At ${n3(v.v)} km/h it covers 100 m in ${n3(100 / r.u)} s. Get off the road.`]),
  loan: (v, r) => (r.total > 2 * v.P ? ['fail', `You pay for it ${n3(1 + r.total / v.P)} times`, `The bank gets ${n3(r.total / v.P)} times the loan in interest alone. Few families can carry this. A shorter term helps most.`]
    : r.total > 0.6 * v.P ? ['warn', 'The interest is heavy', `For every 100 pesos you borrow, you pay back ${n0(100 * (1 + r.total / v.P))}. If payments stop now, the bank can still claim ${n0(r.left)} thousand pesos.`]
      : ['ok', 'A loan you can live with', `For every 100 pesos you borrow, you pay back ${n0(100 * (1 + r.total / v.P))}.`]),
  ring: (v, r) => { const T = Math.max(r.T1, r.T2); return T > 30 ? ['fail', 'A cable breaks', `It is taken to hold 30 kN and carries ${n3(T)}, although the load is only ${n3(v.W)} kN. Lower the ring or use longer cables.`]
    : T > 20 ? ['warn', 'The cables are nearly at their limit', `The larger pull is ${n3(T)} kN of the 30 that a cable is taken to hold. A jerk when the load is lifted could break it.`]
      : ['ok', 'The cables hold the load', `The larger pull is ${n3(T)} kN and each cable is taken to hold 30.`]; },
  rods: (v, r) => (r.st > 250 ? ['fail', 'The far rod yields', `Its stress would be ${r.st < 251 ? r.st.toFixed(1) : n3(r.st)} MPa, over the 250 that the steel can take. It stretches for good, the near rod must take more, and the walkway sags.`]
    : r.st > 150 ? ['warn', 'The far rod works hard', `Its stress is ${n3(r.st)} MPa of 250. A design would keep it below about 150, because a hanger that fails drops the walkway.`]
      : ['ok', 'Both rods are safe', `The far rod has the larger stress, ${n3(r.st)} MPa of 250. The near rod helps less, because it is closer to the hinge.`]),
  lock: (v, r) => (r.N > 3000 ? ['fail', 'The gates are crushed', `They are taken to stand a push of 3000 kN and get ${n3(r.N)}. The leaves buckle and the water rushes into the lock. Use a larger angle or a second pair of gates.`]
    : r.N > 2000 ? ['warn', 'The gates are near their limit', `The push is ${n3(r.N)} kN of the 3000 that the gates are taken to stand. A ship that touches them could be enough.`]
      : ['ok', 'The gates hold', `The push is ${n3(r.N)} kN and the gates are taken to stand 3000. To open them, the water must first be made level on both sides.`]),
  flood: (v, r) => (r.y2 > 0.5 ? ['fail', 'The houses are flooded', `The water on the plain is ${n3(r.y2)} m deep and moves at ${n3(r.V2)} m/s. People must leave before this. A house belongs on higher ground or on posts.`]
    : r.y2 > 0 ? ['warn', 'The river is over its bank', `There is ${n3(r.y2)} m of water on the plain. A small car can float in only 0.3 m, so do not drive through it. Leave now if the way is safe.`]
      : 3 - v.y < 0.5 ? ['warn', 'The river is almost full', `Only ${n3(3 - v.y)} m of the bank is left. In a heavy rain a river can rise this much in an hour.`]
        : ['ok', 'The river stays in its channel', `The water can still rise ${n3(3 - v.y)} m before it reaches the houses.`]),
  orders: (v, r) => (v.Q / v.D > 0.25 && r.more < 25 ? ['warn', 'Cheap, but the cement gets old', `The last bags wait ${n3((12 * v.Q) / v.D)} months. Cement in bags should be used within about 3, before it gets damp and weak.`]
    : r.more < 5 ? ['ok', 'A good size for the orders', `You pay at most ₱${n0(Math.max(1, Math.ceil(r.C - r.least)))} a year more than the least possible. Round the size to full trucks.`]
    : r.more < 25 ? ['warn', v.Q < r.best ? 'Too many small orders' : 'Too much cement in the store', `This costs ₱${n0(r.C - r.least)} a year more than the best size.`]
      : ['fail', 'Money is wasted', `This size costs ₱${n0(r.C - r.least)} a year more than the best one, ${v.Q < r.best ? 'most of it for papers and trucks' : 'and cement that waits too long gets hard in the bag'}.`]),
  sunk: (v, r) => (r.F === null ? ['ok', 'The tank sits on dry ground', 'The water table is not above the base, so nothing lifts it. Check again for the rainy season.']
    : r.F < 1 ? ['fail', 'The tank floats out of the ground', `The water lifts with ${n3(r.U)} kN and only ${n3(r.hold)} kN hold the tank. It rises, breaks its pipes and tears the paving above it. Fill it with water at once, or lower the water table.`]
      : r.F < 1.2 ? ['warn', 'The tank barely stays down', `The safety is ${n3(r.F)}, and 1.2 is taken as the least here. ${v.w < 0.05 ? 'The water is already at the ground surface, and little is left to hold the tank while it is empty.' : 'A little more water in the ground could lift the tank while it is empty.'}`]
        : ['ok', 'The tank stays down', `The safety is ${n3(r.F)}, above the 1.2 that is taken as the least here, even with the tank empty.`]),
  lens: (v, r) => (r.i === null ? ['note', 'No image anywhere', 'The rays leave side by side. Turned around, this is how a searchlight makes its beam: the lamp stands at the focal point.']
    : r.i < 0 ? ['note', 'A magnifying glass', `The image is ${n3(r.M)} times as large as the mark. You see it through the lens, but a screen shows nothing.`]
      : r.M > 1.02 ? ['note', 'A projector', `The image is ${n3(r.M)} times as large as the mark. The same light is spread over more area, so the image is dimmer.`]
        : r.M < 0.98 ? ['note', 'A camera', `The image is only ${n3(r.M)} times as large as the mark. This is how a wide road fits on a small sensor.`]
          : ['note', 'A copier at full size', 'The image is as large as the mark, and the screen is as near to the mark as it can ever be: four focal lengths.']),
  lamp: (v, r) => (r.E < 20 ? ['fail', 'Too dark to work', `The worker gets ${n3(r.E)} lux. Holes, nails and edges are easy to miss. Stop the work or bring a second lamp.`]
    : r.E < 50 ? ['warn', 'The light is weak', `The worker gets ${n3(r.E)} lux, and 50 lux is taken as the need for this work. ${v.h < 0.9 * r.best ? 'A higher mast would help.' : 'Bring the lamp nearer or use a stronger one.'}`]
      : ['ok', 'Enough light', `The worker gets ${n3(r.E)} lux, and 50 lux is taken as the need here. Fine work such as reading a plan needs much more.`]),
  wheel: (v, r) => (r.p > 100 ? ['fail', 'The pipe cracks', `The top of the pipe gets ${n3(r.p)} kPa. This pipe is taken to crack at 100 kPa. Water leaks out, washes the soil away and the road sinks.`]
    : r.p > 70 ? ['warn', 'Little is left for a bump', `The pipe gets ${n3(r.p)} kPa of the 100 at which it is taken to crack. A truck that hits a hole in the road adds about 30% to its wheel load. Lay a steel plate over the pipe.`]
      : r.ps + r.over > 100 ? ['warn', 'Safe only while the wheel stays away', `The pipe gets ${n3(r.p)} kPa now, but ${n3(r.ps + r.over)} kPa with the wheel straight above, and it is taken to crack at 100 kPa.`]
      : ['ok', 'The pipe is safe', `The pipe gets ${n3(r.p)} kPa, and it is taken to crack at 100 kPa.`]),
  cross: (v, r) => { const M = Math.max(r.M1, r.M2); const k = r.M1 >= r.M2 ? 1 : 2; const s = Math.min(v.L1, v.L2); const both = Math.abs(r.M1 - r.M2) < 0.05; return Math.min(r.M1, r.M2) > 133 ? ['fail', 'Both beams yield', `The larger moment is ${n3(M)} kN·m. These beams are taken to be 300 mm deep and to yield at 133 kN·m. Both bend for good, and neither can relieve the other.`]
    : M > 133 ? ['fail', `Beam ${k} yields`, `Its moment is ${n3(M)} kN·m. These beams are taken to be 300 mm deep and to yield at 133 kN·m. The beam bends for good, and more of the load moves to the other beam.`]
    : M > 80 || r.y > (1000 * s) / 360 ? ['warn', M > 80 ? 'Below the usual margin' : 'The floor feels soft', M > 80 ? `${both ? 'Each beam' : `Beam ${k}`} carries ${n3(M)} kN·m of the 133 at which it yields. Designers would stop near 80.` : `The beams sink ${n3(r.y)} mm, more than 1/360 of the shorter span. Tiles above may crack.`]
      : ['ok', 'Both beams are safe', `The larger moment is ${n3(M)} kN·m, well below the 133 at which these beams are taken to yield.`]; },
  winch: (v, r) => (r.T0 > 10 ? ['fail', 'The winch cannot start', `At the start the pull is ${n3(r.T0)} kN, and this winch is taken to slip above 10 kN. The block would run back down the shaft.`]
    : r.T0 > 8 ? ['warn', 'The start is the hardest part', `The pull starts at ${n3(r.T0)} kN of the 10 at which this winch is taken to slip. Start slowly, because a jerk adds to it.`]
      : ['ok', 'The winch lifts it', `The pull is largest at the start, ${n3(r.T0)} kN, and this winch is taken to slip only above 10 kN. A motor that delivers 2 kW would need about ${n3(r.all / 120)} minutes for all 60 m, with no losses.`]),
  rope: (v, r) => (r.hold < 12 ? ['fail', 'The rope runs out', `This hand holds only ${n3(r.hold)} kN and the boat pulls with 12. The rope slides around the post and burns the hands. ${r.need <= 3 ? `Make at least ${(Math.ceil(20 * r.need - 1e-9) / 20).toFixed(2)} turns.` : 'Even three turns are not enough for this hand.'}`]
    : r.hold < 18 ? ['warn', 'It holds, but only just', `The rope can hold ${n3(r.hold)} kN and the boat pulls with 12. One wave or some water on the rope can start the slide. Add half a turn.`]
      : ['ok', 'One person holds the boat', `${n3(r.least)} N would be enough, about the weight of ${n3(r.least / 9.81)} kg. The post carries the rest.`]),
  archdam: (v, r) => (r.f > 20 ? ['fail', 'The concrete is crushed', `The ring feels ${n3(r.f)} MPa, and this concrete is taken to crush at 20. The dam breaks and the water rushes down the valley.`]
    : r.f > 5 ? ['warn', 'Too thin for a dam', `The ring feels ${n3(r.f)} MPa. It is taken to crush at 20, and 5 is taken as the most that is allowed because so many people live below. It needs ${(Math.ceil(10 * r.tn - 1e-9) / 10).toFixed(1)} m of thickness.`]
      : ['ok', 'The ring is safe', `The ring feels ${n3(r.f)} MPa of the 5 that are taken as allowed. The rock at both ends must be just as good.`]),
  spill: (v, r) => (r.V > 1e-6 ? ['fail', 'Water runs over the rear wall', `${n3(1000 * r.V)} L land on the road${v.a > 3 ? ', and few trucks can speed up this hard' : ''}. Drivers behind may skid. Fill the tank less, start gently or close the top.`]
    : 1.5 - r.y1 < 0.15 ? ['warn', 'Close to the rim', `The water stands ${n3(1000 * (1.5 - r.y1))} mm below the rim at the rear. The first wave after a jerk can go over it.`]
      : ['ok', 'The water stays in', `The water stands ${n3(1000 * (1.5 - r.y1))} mm below the rim at the rear. The spill would begin at ${n3(r.a0)} m/s².`]),
  kingpost: (v, r) => (r.T > 200 ? ['fail', 'The rods stretch for good', `They pull with ${n3(r.T)} kN, and rods of 800 mm² are taken to yield at 200 kN. The post sinks and the beam must carry more of the load itself. With no help from the post it would bend with ${n3(r.M0)} kN·m. Make the post longer.`]
    : r.s > 30 ? ['fail', 'The beam breaks', `The wood feels ${n3(r.s)} MPa and is taken to break at 30.`]
      : r.s > 10 || r.T > 120 ? ['warn', 'Below the usual margin', r.s > 10 ? `The wood feels ${n3(r.s)} MPa. It is taken to break at 30, and 10 is taken as allowed.` : `The rods pull with ${n3(r.T)} kN of the 200 at which they are taken to yield. Designers would stop near 120.`]
        : ['ok', 'The beam is safe', `The wood feels ${n3(r.s)} MPa of the 10 that are taken as allowed. ${r.s0 > 30 ? 'Without the post it would break.' : `Without the post it would feel ${n3(r.s0)} MPa.`}`]),
  spline: (v, r) => (Math.abs(r.D) < 0.05 ? ['note', 'All three rules agree', 'The points lie on a straight line, so nothing is lost by drawing one.']
    : r.gap < 0.05 ? ['note', 'Either curve will do', `The spline and the parabola differ by only ${n3(1000 * r.gap)} mm at 10 m, which hardly matters for earthwork. The straight line is ${n3(125 * Math.abs(r.D))} mm from the parabola.`]
    : ['note', 'The rule changes the answer', `At 10 m the spline and the parabola differ by ${n3(1000 * r.gap)} mm, and the straight line is ${n3(125 * Math.abs(r.D))} mm from the parabola. On a road 10 m wide, 100 mm is one cubic metre of soil for each metre of road. Measure one more point in between.`]),
  overload: (v, r) => (r.Y < 0.5 * v.n ? ['fail', 'The road breaks up early', `It lasts ${n3(r.Y)} years instead of ${v.n}. Cracks and potholes come first in the lane of the loaded trucks, and the town pays for a new road.`]
    : r.Y < 0.8 * v.n ? ['warn', 'Years are lost', `It lasts ${n3(r.Y)} years instead of ${v.n}. A weighing station that turns heavy trucks away would save the difference.`]
      : ['ok', 'Close to the design life', `It lasts ${n3(r.Y)} of the ${v.n} years.`]),
  forklift: (v, r) => (r.Rr <= 0 ? ['fail', 'The forklift tips over', `At this distance it can hold ${n3(r.Pm)} kN at most. The rear wheels leave the floor and nobody can steer. Bring the load closer or take a larger truck.`]
    : r.d < 3 ? ['warn', 'Safe only while it stands', `Braking at ${n3(r.d)} m/s² lifts the rear wheels, and a hard stop is taken as 3 m/s². ${v.hp <= 0.5 ? 'The load is too heavy or too far out to drive with.' : (9.81 * (36 - v.P * v.a)) / (28 + 0.5 * v.P) >= 3 ? 'Lower the load before you drive.' : 'Lowering the load helps, but it is still too heavy or too far out to drive with.'}`]
      : v.hp > 1 ? ['ok', 'It will not tip forward', `Even a hard stop of 3 m/s² does not lift the rear wheels. Lower the load all the same, because a high load can tip the truck sideways in a turn.`]
        : ['ok', 'Safe to drive', `The rear wheels still carry ${n3(r.Rr)} kN, and even a hard stop of 3 m/s² does not lift them.`]),
  twopumps: (v, r) => (r.more < 25 ? ['warn', 'The second pump hardly helps', `It adds only ${n3(r.more)}%. The main loses much more head when the flow grows. Look at a wider main first.`]
    : r.more < 45 ? ['note', 'Some gain, not double', `The second pump adds ${n3(r.more)}%. It also stands ready when the other one breaks down.`]
      : ['ok', 'The second pump is worth it', `It adds ${n3(r.more)}%, since the main is wide enough for the larger flow.`]),
  drains: (v, r) => (r.U >= 90 ? ['ok', 'Ready for the pavement', `${r.U > 99.9 ? 'Over 99.9' : n3(r.U)}% of the settlement is over after ${v.t} month${v.t === 1 ? '' : 's'}. Without drains it would be ${n3(r.Uv)}%.`]
    : r.t0 <= 24 ? ['warn', 'Not ready yet', `Only ${n3(r.U)}% is over. With these drains 90% comes ${n3(r.t0)} months after the start. Closer drains or some extra fill would save time.`]
      : ['fail', 'Too slow for a road project', `90% comes only after ${n3(r.t0 / 12)} years. A road that is paved now would sink and crack. Put the drains closer together.`]),
  rock: (v, r) => (r.F < 1 ? ['fail', 'The rock slides onto the road', `The safety is ${n3(r.F)}. ${r.need > 0 ? `It needs ${n3(r.need)} kN of bolts in all to reach 1.5.${r.need > 2000 ? ' Drain the water as well.' : ''}` : ''}`]
    : r.F < 1.5 - 1e-9 ? ['warn', 'It stands, but not safely', `The safety is ${n3(r.F)}, and 1.5 is wanted above a road. It needs ${n3(r.need)} kN of bolts in all${v.u > 0 ? ', or fewer if drain holes lower the water pressure' : ''}.`]
      : ['ok', 'The rock stays', `The safety is ${n3(r.F)}. ${v.u > 0 ? 'Keep the drain holes clean all the same.' : 'Check it again with water in the crack, as in a storm.'}`]),
  fare: (v, r) => (r.bus >= 60 ? ['ok', 'Most people take the bus', `Only ${Math.round(r.cars)} cars are needed for each 1000 people, instead of 800 if all of them drove.`]
    : r.bus >= 35 ? ['note', 'People are undecided', `If the bus were 10 minutes faster, about ${Math.round(100 / (1 + Math.exp(-4 - r.Ub - 0.5)) - r.bus)} more people in every 100 would take it. A bus lane can make a real difference.`]
      : ['warn', 'Most people drive', `${Math.round(r.cars)} cars are on the road for each 1000 people. At this fare the bus must take ${n3(r.same)} minutes or less to win half of them.`]),
  price: (v, r) => (r.x > 100 ? ['fail', 'Sales would have to more than double', `Each piece leaves only ${n3(r.m1)} pesos instead of ${n3(r.m0)}. Few markets react this strongly to a cut of ${v.c}%.`]
    : r.x > 25 ? ['warn', 'A risky cut', `A cut of ${v.c}% needs ${n3(r.x)}% more pieces sold only to stay where you are.`]
      : ['ok', 'A cut that can pay', `${n3(r.x)}% more pieces sold are enough. Anything above that is extra profit.`]),
  brace: (v, r) => (r.down ? ['fail', 'The post falls over', `The spring can hold up to ${n3(r.Pc)} kN. The brace must be stiffer than ${n3(v.P / 3)} kN/m, and much stiffer to keep the lean small.`]
    : r.lean > 300 ? ['fail', 'It leans too far', `The load is ${n3((100 * v.P) / r.Pc)}% of the limit. The top has moved more than 300 mm. A real post would be lost by now.`]
    : v.P > 0.5 * r.Pc ? ['warn', 'Too close to the limit', `The lean has grown from ${v.d0} to ${n3(r.lean)} mm. The last bit of load makes it grow very fast.`]
      : ['ok', 'The post stands', `The load is ${n3((100 * v.P) / r.Pc)}% of the limit, and the spring needs only ${n3(r.Fs)} kN.`]),
  grain: (v, r) => (v.N > r.Nm + 1e-9 ? ['fail', 'The strut crushes the beam', `At ${v.q}° the wood takes ${n3(r.Nm)} kN on this seat. Use a strut at least ${Math.ceil(r.dm - 1e-9)} mm deep, or put a steel plate below it.`]
    : v.N > 0.9 * r.Nm ? ['warn', 'Just enough', `${n3((100 * v.N) / r.Nm)}% of the allowed push is used. A small gap in the notch would already be too much.`]
      : ['ok', 'The wood can take it', `${n3((100 * v.N) / r.Nm)}% of the allowed push is used.`]),
  quake: (v, r) => (v.kh === 0 ? (r.F >= 1.5 && r.T >= 1.5 ? ['ok', 'Safe while the ground is still', `Both values are above 1.5: sliding ${n3(r.F)} and overturning ${n3(r.T)}. Now shake it.`] : ['warn', 'Too light even without shaking', `Both values should be 1.5 or more. Sliding has ${n3(r.F)} and overturning ${n3(r.T)}.`])
    : r.T < 1 ? ['fail', 'The wall tips over', `The safety against overturning is only ${n3(r.T)}. A thicker base is needed.`]
      : r.F < 1 ? ['fail', 'The wall slides', `The safety against sliding is ${n3(r.F)}. The wall moves forward a little with every strong shake, and the road behind it drops.`]
        : Math.min(r.F, r.T) < 1.1 ? ['warn', 'It barely holds', `Sliding has ${n3(r.F)} and overturning ${n3(r.T)}. At least 1.1 is usually wanted in an earthquake.`]
          : ['ok', 'It does not slide or tip over', `Sliding has ${n3(r.F)} and overturning ${n3(r.T)}. Because an earthquake is short and rare, 1.1 is usually accepted. The pressure under the front edge needs its own check.`]),
  creep: (v, r) => (r.R >= v.C - 1e-9 ? ['ok', 'The soil stays in place', `The ratio is ${n3(r.R)} and the soil needs ${v.C}. The water could be ${n3(r.hm)} m deep.`]
    : r.R >= 0.8 * v.C ? ['warn', 'The way is a little short', `The ratio is ${n3(r.R)} and the soil needs ${v.C}. A sheet pile of ${n3(r.dn)} m would do.`]
      : ['fail', 'Water may dig a pipe below the dam', `The ratio is only ${n3(r.R)}, and the soil needs ${v.C}. Use a sheet pile of ${n3(r.dn)} m or a longer base.`]),
  dive: (v, r) => (!r.out ? ['note', 'The surface is a mirror', `At ${v.q}° all light goes back into the water. This ray never reaches the air. The lamp is seen only by light that crosses inside the bright circle.`]
    : r.R > 15 ? ['note', 'Near the edge of the circle', `Already ${n3(r.R)}% of the light is sent back. The rest leaves almost flat over the water.`]
      : ['ok', 'The light gets out', `${n3(100 - r.R)}% of the light leaves the water. From above, the lamp also looks closer to the surface than it is.`]),
  blocks: (v, r) => (r.P >= 50 ? ['ok', 'A busy corner', `${n3(r.P)}% of all shortest routes pass here.`]
    : r.P >= 15 ? ['note', 'A fair corner', `About ${Math.round(r.P)} of every 100 drivers would pass the store.`]
      : ['warn', 'A quiet corner', `Only ${n3(r.P)}% of the routes pass here. Move the store closer to the straight way from yard to site.`]),
  tower: (v, r) => (r.Fb < 1 ? ['fail', 'It falls backward without a load', `The counterweight is too heavy for the base. Without a load the safety is only ${n3(r.Fb)}.`]
    : r.F < 1 ? ['fail', 'The crane tips over', `At ${v.r} m it tips at ${n3(r.Pt)} kN, and only ${n3(r.Pt / 1.5)} kN is allowed. Bring the trolley in or split the load.`]
      : r.F < 1.5 ? ['warn', 'Over the allowed load', `It stands, but the safety is ${n3(r.F)}. A gust of wind or a sudden stop could tip it. The dashed curve is the limit with a safety of 1.5.`]
        : r.Fb < 1.5 ? ['warn', 'Weak to the back', `The load is safe, but without a load the safety is only ${n3(r.Fb)}. A storm from the front could push it over.`]
          : ['ok', 'Safe both ways', `The safety is ${n3(r.F)} with the load and ${n3(r.Fb)} without one.`]),
  steps: (v, r) => (r.T > 1 ? ['fail', 'The chain breaks', `It pulls with ${n3(r.T)} kN, and this light chain holds 1 kN. The ladder would slide open. Fix the chain lower or set the feet closer.`]
    : r.T > 0.7 ? ['warn', 'The chain is close to its limit', `It pulls with ${n3(r.T)} kN of the 1 kN that it can hold.`]
    : v.s > 0.75 ? ['warn', 'Too high on the ladder', 'The chain is strong enough, but near the top your hands have nothing to grip. Stay off the top steps.']
      : v.a < 0.4 ? ['warn', 'The feet are too close', 'The chain has little to do, but a small push at the top would tip the ladder over.']
        : ['ok', 'The ladder holds', `The chain needs ${n3(100 * r.T)}% of its 1 kN.`]),
  strips: (v, r) => (r.Fp < 1 ? ['fail', 'The strips slip out', `At least one strip has too little length behind the wedge. The safety is ${n3(r.Fp)}. Use longer strips.`]
    : r.Fb < 1 ? ['fail', 'The strips tear', `The deepest strip pulls with ${n3(r.T)} kN, more than its steel can take. Use more rows.`]
      : Math.min(r.Fp, r.Fb) < 1.5 ? ['warn', 'Below the usual safety', `Slipping out has ${n3(r.Fp)} and yielding ${n3(r.Fb)}. Both should be 1.5 or more.`]
        : v.L < 0.7 * v.H - 1e-9 ? ['note', 'Strong enough, but short', `The strips hold. Designers still use at least 0.7 of the height, ${n3(0.7 * v.H)} m here, so that the whole block does not slide.`]
          : ['ok', 'The wall holds itself', `Slipping out has ${n3(r.Fp)} and yielding ${n3(r.Fb)}. The whole block must also be checked for sliding, overturning and the pressure below it.`]),
  narrows: (v, r) => (r.y1 > 3 ? ['fail', 'The stream leaves its banks', `The water before the bridge is ${n3(r.y1)} m deep, and the banks are 3 m high. The opening must be wider.`]
    : r.choked ? ['warn', 'The bridge holds the water back', `The water rises ${n3(r.rise)} m before the bridge. With an opening of ${n3(r.bm)} m it would not.${r.V2 > 3 ? ` At ${n3(r.V2)} m/s it can also dig out the bed.` : ''}`]
      : r.V2 > 3 ? ['warn', 'No rise, but fast water', `At ${n3(r.V2)} m/s the water can dig out the bed at the bridge walls.`]
        : v.b >= 8 ? ['note', 'No bridge walls in the water', `The stream keeps its full width. This flow needs at least ${n3(r.bm)} m.`]
          : ['ok', 'The water passes freely', `The opening is wider than the ${n3(r.bm)} m that this flow needs.`]),
  drone: (v, r) => (r.t < 2 - 1e-9 ? ['fail', 'The camera cannot keep up', `It would need a photo every ${n3(r.t)} s, and this one takes 2 s to save. Fly slower or higher, or accept less overlap.`]
    : v.p < 60 ? ['warn', 'Too little overlap', 'Below 60% many points show up in only two photos, so parts of the map may have holes or weak heights.']
      : ['ok', 'A good flight', `One photo every ${n3(r.t)} s, and each point shows up in ${n3(r.s)} photos on average.`]),
  plot: (v, r) => (r.extra < 0.5 ? ['ok', 'The best shape', `The lot is within half a percent of the smallest one, ${n3(r.best.S)} m².`]
    : r.extra < 5 ? ['note', 'Close to the best', `The lot is ${n3(r.extra)}% larger than needed. A width of ${n3(r.best.w)} m would be best.`]
      : ['warn', 'The lot is larger than needed', `You buy ${n3(r.S - r.best.S)} m² more than you need. A building ${n3(r.best.w)} m wide needs the least land.`]),
  shore: (v, r) => { const M = Math.max(r.Mp, Math.abs(r.M)); return M > 180 ? ['fail', 'The beam is overloaded', `Its moment is ${n3(M)} kN·m, and this beam may carry 180 kN·m.${v.g > 0 ? ' Close the gap or use a stiffer prop.' : ' Use a stiffer prop or a lighter load.'}`]
    : r.R === 0 ? ['warn', 'The prop does nothing', `The beam sags only ${n3(r.d)} mm and never reaches it. Anyone who counts on this prop is wrong.`]
      : r.d > 8000 / 360 ? ['warn', 'The beam sags too much', `It sags ${n3(r.d)} mm. A strict limit for floors with tiles is L/360 = ${n3(8000 / 360)} mm. Beyond it they may crack.`]
        : r.M < 0 ? ['note', 'It bends upward over the prop', `Over the prop the moment is ${n3(r.M)} kN·m. A concrete beam needs top bars there. A steel beam works both ways, but its lower flange may need bracing.`]
          : ['ok', 'The prop helps', `It takes ${n3(r.R)} kN of the ${n3(8 * v.w)} kN on the beam, and the sag is ${n3(r.d)} mm. Choose a post that can carry this force.`]; },
  sign: (v, r) => (r.tips ? ['fail', 'The sign falls over', `The moment of the wind, ${n3(r.M)} kN·m, is more than the weight can hold. Use a wider block.`]
    : r.q > 150 ? ['fail', 'The soil is overloaded', `The pressure at the edge is ${n3(r.q)} kPa, and the allowable pressure of this soil is 150 kPa.`]
      : r.F < 1.5 ? ['warn', 'Too close to tipping', `The safety is ${n3(r.F)}, and 1.5 is the usual least value.`]
        : r.c < v.B - 1e-9 ? ['note', 'It stands, but one edge lifts', `Only ${n3((100 * r.c) / v.B)}% of the block presses on the soil. For a short gust many designers accept this.`]
          : ['ok', 'The sign stands firm', `The whole block presses on the soil, with ${n3(r.q)} kPa at most.`]),
  gabion: (v, r) => (r.x <= 0 ? ['fail', 'The wall tips over', `Its safety against overturning is ${n3(r.Fo)}. The lowest layer must be wider.`]
    : r.Fs < 1 ? ['fail', 'The wall slides away', `Friction can hold ${n3(0.6 * r.W)} kN, and the sand pushes with ${n3(r.Pa)} kN.`]
      : r.qt > 200 ? ['fail', 'The soil under the toe is overloaded', `The pressure is ${n3(r.qt)} kPa, and the allowable pressure of this soil is 200 kPa.`]
        : r.Fs < 1.5 || r.Fo < 2 ? ['warn', 'Below the usual safety', `Sliding has ${n3(r.Fs)} and overturning ${n3(r.Fo)}. The usual least values are 1.5 and 2.`]
          : r.e < 0 ? ['note', 'Safe, but wider than needed', `The heel presses harder than the toe. A narrower wall would save stone.`]
            : ['ok', 'The wall stands', `Sliding has ${n3(r.Fs)} and overturning ${n3(r.Fo)}. Traffic behind it would lower both.`]),
  pair: (v, r) => (Math.max(r.sa, r.sb) > 10 ? ['fail', 'The water falls below the top of the sand', 'The wells draw too much. Air enters the sand, the flow drops, and the simple formula no longer holds.']
    : v.Qb === 0 ? ['note', 'Only well A is pumped', `Well B still drops ${n3(r.sb)} m. A well that nobody uses is a good place to measure the level.`]
      : r.ab > 0.25 * r.sa ? ['warn', 'The wells steal from each other', `${n3((100 * r.ab) / r.sa)}% of the drawdown in well A comes from well B. Pump less, or drill the next well farther away.`]
        : ['ok', 'The wells hardly disturb each other', `Well B causes only ${n3((100 * r.ab) / r.sa)}% of the drawdown in well A.`]),
  lights: (v, r) => (r.S < r.D ? ['fail', 'The driver cannot stop in time', `The light reaches ${n3(r.S)} m, and stopping takes ${n3(r.D)} m. A curve of ${n3(r.Lm)} m or a lower speed would do.`]
    : r.S < 1.1 * r.D ? ['warn', 'Just enough light', `The light reaches ${n3(r.S)} m and stopping takes ${n3(r.D)} m. Downhill or on a wet road the car needs more.`]
      : v.L > 1.5 * r.Lm ? ['note', 'Longer than the lights need', `${r.Lm > 0 ? `A curve of ${n3(r.Lm)} m would be enough for the lights.` : 'Any curve would do for the lights.'} Comfort and drainage may still ask for more or less.`]
        : ['ok', 'The driver can stop in time', `The light reaches ${n3(r.S)} m, more than the ${n3(r.D)} m needed.`]),
  risk: (v, r) => (r.p >= 50 ? ['fail', 'The money will probably run out', `The cost goes over this budget in ${n3(r.p)}% of the cases. The mean cost alone is ₱${n3(r.m)} million.`]
    : r.p > 20 ? ['warn', 'A risky budget', `The cost goes over it in ${n3(r.p)}% of the cases. With ₱${n3(r.x80)} million it would be 20%.`]
      : r.p === 0 ? ['note', 'More money than the worst case', `Even the highest cost is ₱${v.b.toFixed(1)} million. The rest could be used elsewhere.`]
        : r.p < 5 ? ['note', 'Very safe, but much money is tied up', `The cost goes over it in only ${n3(r.p)}% of the cases. ₱${n3(r.x80)} million would be enough in 8 of 10 cases.`]
        : ['ok', 'A sound budget', `The cost goes over it in only ${n3(r.p)}% of the cases.`]),
  guy: (v, r) => (r.F < 1 ? ['fail', 'The block is pulled out of the ground', `The guy pulls up with ${n3(r.U)} kN, and the block weighs 30 kN. The guy is overloaded too. Move the block farther from the pole.`]
    : r.T > 20 ? ['fail', 'The guy is overloaded', `It carries ${n3(r.T) === '20.0' ? 'just over 20' : n3(r.T)} kN, and this wire rope may carry 20 kN.`]
      : r.T > 15 ? ['warn', 'The guy is close to its limit', `It carries ${n3(r.T)} kN of the 20 kN that are allowed.`]
          : r.q < 45 ? ['note', 'Safe, but it needs much land', `With a flat guy the force is only ${n3(r.T)} kN. In a street, people may trip over it.`]
            : ['ok', 'The pole stands', `The guy carries ${n3(r.T)} kN of the 20 kN that are allowed.`]),
  heat: (v, r) => (r.bows ? ['fail', 'The pipe bows sideways', `At ${n3(r.sb)} MPa it can no longer stay straight. A gap a little over ${n3(Math.max(0, r.d - (r.sb * v.L) / 200))} mm${r.s0 < 4 * r.sb ? ', or a guide in the middle,' : ''} would prevent that.${r.s0 < 4 * r.sb ? '' : ' One guide in the middle would not be enough.'}`]
    : r.s0 > 0.7 * r.sb ? ['warn', 'Close to bowing', `The stress is ${n3(r.s)} MPa, and the pipe bows at ${n3(r.sb)} MPa.`]
      : r.s0 > 0 ? ['ok', 'The pipe stays straight', `It pushes on each wall with ${n3(r.P)} kN, and the walls must be able to take that.`]
        : v.T === 0 ? ['note', 'Nothing has changed yet', 'Make the pipe warmer and watch the gap.']
          : ['ok', 'The gap is large enough', `The pipe needs ${n3(r.d)} mm, and there are ${v.g.toFixed(1)} mm. The gap closes when the pipe is ${n3(r.Tc)} °C warmer.`]),
  swing: (v, r) => (r.F > 60 ? ['fail', 'The rope is overloaded', `It carries ${n3(r.F)} kN, and this rope may carry 60 kN. At rest it would be only ${n3(r.W)} kN.`]
    : v.q > 15 ? ['warn', 'A dangerous swing', `The load sweeps over ${n3(2 * r.x)} m and passes the lowest point at ${n3(r.v)} m/s. Nobody may stand there.`]
      : v.q > 5 ? ['warn', 'Wait until it is quiet', `The load moves ${n3(r.x)} m to each side. It cannot be set down safely.`]
        : ['ok', 'The load is almost quiet', `The rope carries only ${n3(100 * (r.F / r.W - 1))}% more than the weight.`]),
  book: (v, r) => (v.t === 0 ? ['note', 'The machine is new', 'All four values start at the first cost.']
    : v.t > v.n ? ['note', 'Older than its life in the books', `The books keep it at ₱${v.S.toFixed(1)} million. The market now pays about ₱${n3(r.mk)} million.`]
      : r.mk < 0.8 * r.sl ? ['warn', 'The straight line is too kind', `The books say ₱${n3(r.sl)} million, but a buyer pays only ₱${n3(r.mk)} million. A sale now shows a loss.`]
        : r.mk > r.sl ? ['note', 'Worth more than the books say', `With the straight line, a sale now shows a gain of ₱${n3(r.mk - r.sl)} million.`]
          : ['ok', 'The books and the market are not far apart', `The straight line gives ₱${n3(r.sl)} million, and a buyer pays ₱${n3(r.mk)} million.`]),
  siphon: (v, r) => (r.p > 8 ? ['fail', 'The siphon breaks', `The summit would need a suction of ${n3(r.p) === '8.00' ? 'just over 8' : n3(r.p)} m. Bubbles fill the pipe there and the flow stops. Keep the summit below ${n3(r.zm)} m.`]
    : r.p > 6 ? ['warn', 'Close to breaking', `The suction at the summit is ${n3(r.p)} m, and 8 m is the limit. Air that comes out of the water must be removed from time to time.`]
        : ['ok', 'The siphon runs', `It carries ${n3(r.Q)} L/s without a pump. The pipe must be filled once to start it.`]),
  ditch: (v, r) => (r.h >= 3 ? ['fail', 'The field floods', `The rain cannot leave fast enough. Ditches ${n3(r.Lm)} m apart would keep the upper meter of soil dry.`]
    : r.h > 2.005 ? ['warn', 'The roots stand in water', `Only ${n3(3 - r.h)} m of soil stays dry halfway between the ditches. For 1 m, keep them ${n3(r.Lm)} m apart.`]
      : v.L < 0.5 * r.Lm ? ['note', 'More ditches than needed', `They could be ${n3(r.Lm)} m apart and still keep 1 m of soil dry.`]
        : ['ok', 'The field stays dry enough', `Halfway between the ditches ${n3(3 - r.h)} m of soil stays dry.`]),
  lift: (v, r) => (+r.k.toPrecision(3) > 1.9 ? ['fail', 'The ropes slip on the wheel', `The forces have a ratio of ${n3(r.k)}, and the grooves can hold 1.9. ${Math.max(1000 + v.p, v.m) / Math.min(1000 + v.p, v.m) > 1.9 ? 'The heavier side runs away until the safety brake catches it.' : 'The wheel cannot give this acceleration. Start and stop more gently.'}`]
    : r.k > 1.6 ? ['warn', 'Close to slipping', `The ratio of the forces is ${n3(r.k)}, and 1.9 is the limit. A wet or worn wheel holds less.`]
      : Math.abs(1000 + v.p - v.m) <= 100 ? ['ok', 'Well balanced', 1000 + v.p === v.m ? 'The two sides have the same mass, so the motor only has to overcome friction at a steady speed.' : `The two sides differ by only ${Math.abs(1000 + v.p - v.m)} kg, so the motor has little to do at a steady speed.`]
        : r.N < 0 ? ['note', 'The counterweight pulls the car up', `At a steady speed upward the motor must brake with ${n3(-r.N)} kW. Many modern drives send this power back to the building.`]
          : ['ok', 'The ropes hold', `At a steady 2 m/s upward the motor gives ${n3(r.N)} kW. Without the counterweight it would be ${n3(((1000 + v.p) * 9.81 * 2) / 1000)} kW.`]),
  hook: (v, r) => (+r.si.toPrecision(3) > 250 ? ['fail', 'The steel yields inside', `The inner face would reach ${n3(r.si)} MPa, and this steel yields at 250 MPa. The hook starts to open.`]
    : +r.si.toPrecision(3) > 165 ? ['warn', 'Above the allowable stress', `The inner face carries ${n3(r.si)} MPa, and 165 MPa is allowed here. Make the bar deeper.`]
      : r.si < 40 ? ['note', 'Much stronger than needed', `The largest stress is only ${n3(r.si)} MPa. A smaller bar would do.`]
        : ['ok', 'The hook holds', `The inner face carries ${n3(r.si)} MPa, and 165 MPa is allowed here.`]),
  train: (v, r) => (!r.full ? ['warn', 'The top speed is never reached', `The train gets only to ${n3(3.6 * r.u)} km/h. A faster train would gain nothing on this distance.`]
    : r.t2 - r.t1 < 15 ? ['note', 'It hardly runs at top speed', `Only ${n3(r.t2 - r.t1)} s of the ride are at ${v.V} km/h. A higher top speed would save little time.`]
      : r.Vm > 0.7 * v.V ? ['ok', 'The distance suits the speed', `The mean speed is ${n3((100 * r.Vm) / v.V)}% of the top speed.`]
        : ['note', 'The stop costs much time', `The mean speed is only ${n3((100 * r.Vm) / v.V)}% of the top speed.`]),
  basins: (v, r) => { const c = +(r.m2 / 120).toPrecision(3); const best = Math.max(0, v.M / Math.E / 120); return v.t === 0 ? ['note', 'The salt is still in the first basin', 'Drag the time and watch it move on.']
    : c > 0.4 ? ['warn', 'The water tastes salty', `The water that leaves holds ${n3(c)} g of salt in a liter. The taste becomes bad above about 0.4 g.`]
      : v.t < r.tm && best > 0.4 ? ['note', 'It will get worse first', `Now the water that leaves holds ${n3(c)} g/L. At ${n3(r.tm)} h after the start it will reach ${n3(best)} g/L.`]
        : ['ok', 'The water that leaves is fresh enough', `It holds ${n3(c)} g of salt in a liter, and the taste becomes bad above about 0.4 g.`]; },
  plug: (v, r) => (r.P <= 0 ? ['fail', 'The ball floats up and the water runs out', `The water lifts with ${n3(-r.F / 1000)} kN, and the ball weighs only ${n3(r.W / 1000)} kN. Use a heavier ball or a wider hole.`]
    : r.P < 200 ? ['warn', 'The ball hardly holds', `A pull of only ${n3(r.P)} N is enough to lift it. The lower the water, the weaker the hold.`]
      : v.s < 1 ? ['note', 'Once lifted, it stays up', `It takes ${n3(r.P / 1000)} kN to lift the ball. Then water gets below it, and since it is lighter than water, it floats. It closes the hole again only when the water is so low that the ball sits back in it.`]
        : ['ok', 'The hole stays closed', `It takes ${n3(r.P / 1000)} kN to lift the ball. It is heavier than water, so it sinks back when it is let go.`]),
  seam: (v, r) => (v.n * Math.tan((32 * Math.PI) / 180) < 1 ? ['fail', 'The sand face itself slides', `The slope is steeper than the friction angle of 32°. Dry sand needs a little more than 1.6 m outward for each meter down.`]
    : r.FS < 1 ? ['fail', 'The side slides out on the seam', `The fill pushes with ${n3(r.Pa)} kN, and the seam holds only ${n3(r.R)} kN on each meter.`]
      : +r.FS.toPrecision(3) < 1.5 ? ['warn', 'Below the usual safety', `The safety is ${n3(r.FS)}, and 1.5 is wanted. A slope of 1 to ${n3(r.nn)} would do.`]
        : r.FS > 3 ? ['note', 'Flatter than the seam needs', `The safety is ${n3(r.FS)}. A steeper side would save land and fill, but the sand itself needs more than 1 to 1.6.`]
          : ['ok', 'The embankment stands', `The safety against sliding on the seam is ${n3(r.FS)}.`]),
  spans: (v, r) => (r.A < 0 ? ['warn', 'The beam lifts off its end supports', `The center span pulls the ends up with ${n3(-r.A)} kN. The beam must be tied down at A and D, and the numbers here assume that it is.`]
    : r.mid < 0 ? ['note', 'The center span bends upward', 'Its top is in tension from end to end, so it needs steel at the top there too.']
      : v.L < 5 ? ['note', 'A short center span', `The largest moment is the ${n3(r.M)} kN·m over B and C. The center span has only ${n3(r.mid)} kN·m in its middle.`]
        : v.L > 10 ? ['note', 'A long center span', `The moment over B is ${n3(r.M)} kN·m. A shorter center span would make it smaller, and a deeper beam there would carry it better.`]
          : ['ok', 'The spans help each other', `The center span has ${n3(r.mid)} kN·m in its middle. As a separate beam it would have ${n3(r.M + r.mid)} kN·m.`]),
  crank: (v, r) => (+r.mean.toPrecision(3) > 4 ? ['warn', 'Too fast for a small compressor', `The mean speed of the piston is ${n3(r.mean)} m/s, and about 4 m/s is taken as the limit here. The rings would wear out quickly.`]
    : v.q % 180 === 0 ? ['note', 'The piston stands still', 'It turns back here. A push on the piston cannot turn the crank from this position.']
      : Math.abs(r.v) > 0.995 * r.top ? ['note', 'The piston runs at its fastest', 'Near this angle the crank and the rod stand almost square to each other.']
        : ['ok', 'The piston speed is within the limit', `Its mean speed is ${n3(r.mean)} m/s, and about 4 m/s is taken as the limit here.`]),
  circle: (v, r) => (+r.x.toPrecision(3) > 1 ? ['fail', 'The queue grows without end', `${v.ve} vehicles want to enter in an hour, and only ${n3(r.c)} can. Each hour adds ${n3(v.ve - r.c)} to the queue.`]
    : +r.x.toPrecision(3) > 0.85 ? ['warn', 'Close to its limit', `The entry uses ${n3(100 * r.x)}% of its capacity, and a driver waits ${n3(r.d)} s on average. A second lane should be studied.`]
      : r.d > 25 ? ['note', 'Room left, but long waits', `The entry is not above 85% of its capacity, but a driver still waits ${n3(r.d)} s on average.`]
        : r.d > 15 ? ['note', 'Drivers wait a little', `The mean delay is ${n3(r.d)} s.`]
          : ['ok', 'The entry flows well', `The mean delay is only ${n3(r.d)} s.`]),
  fin: (v, r) => (+r.qe.toPrecision(3) > 60 ? ['warn', 'The free end is too hot to touch', `It is ${n3(r.qe)}°C hotter than the air. A longer or thinner handle would be cooler.`]
    : v.m * v.L > 2.5 ? ['note', 'Longer than it needs to be', `The rod already gives off ${r.share >= 99.95 ? 'almost all' : `${n3(r.share)}%`} of the heat of an endless one. Its far end hardly helps.`]
      : ['ok', 'The rod does its work', `It gives off ${n3(r.share)}% of the heat of an endless rod, and its end is ${n3(r.qe)}°C hotter than the air. That can still burn a hand.`]),
  pushed: (v, r) => (+r.FS.toPrecision(3) < 1 ? ['fail', 'The pile is pushed over', `The sand can hold ${n3(r.H)} kN, and the push is ${v.P} kN.`]
    : +r.FS.toPrecision(3) < 3 ? ['warn', 'Below the usual safety', `The safety is ${n3(r.FS)}, and 3 is wanted here. The pile should be ${n3(r.Ln)} m deep.`]
      : r.FS > 8 ? ['note', 'Deeper than it needs to be', `The safety is ${n3(r.FS)}. For this push alone, a depth of ${n3(r.Ln)} m would give a safety of 3.`]
        : ['ok', 'The pile stands', `The safety is ${n3(r.FS)}, and 3 is wanted here.`]),
  barge: (v, r) => (r.low < 0 ? ['fail', 'The deck goes under water', 'Water runs over the low side, and the barge may turn over. Bring the boom in at once.']
    : +r.q.toPrecision(3) > 5 ? ['warn', 'Too much heel for the crane', `The heel is ${n3(r.q)}°, and 5° is taken as the limit here. A leaning crane can lose its load or its boom.`]
      : r.q > 3 ? ['note', 'A clear lean', `The heel is ${n3(r.q)}°. Loose things on the deck must be tied down.`]
        : ['ok', 'The barge stays nearly level', `The heel is ${n3(r.q)}°, and the low edge of the deck is ${n3(r.low)} m above the water.`]),
  tongs: (v, r) => (+r.FS.toPrecision(3) < 1 ? ['fail', 'The block slips out', `The jaws need a friction of ${n3(r.mu)}, and only ${n3(v.m)} is present. Rougher pads or flatter chains would hold it.`]
    : +r.FS.toPrecision(3) < 1.5 ? ['warn', 'The block holds, but with little safety', `The safety against slipping is ${n3(r.FS)}, and at least 1.5 is wanted here. A wet or dusty block could fall.`]
      : v.q > 50 ? ['note', 'A strong grip, but a high pull', `Each chain carries ${n3(r.T)} kN, although the block weighs only 10 kN.`]
        : ['ok', 'The tongs hold the block', `The safety against slipping is ${n3(r.FS)}. Even so, nobody may stand under the block.`]),
  thick: (v, r) => (+r.Y.toPrecision(3) > 250 ? ['fail', 'The inside of the wall yields', `The hoop stress and the pressure together reach ${n3(r.Y)} MPa, more than the 250 MPa of common steel.`]
    : +r.Y.toPrecision(3) > 150 ? ['warn', 'Less safety than usual', `The hoop stress and the pressure together reach ${n3(r.Y)} MPa. The steel yields at 250 MPa, and 150 MPa is taken as the limit here.`]
      : v.t > r.a ? ['note', 'A very thick wall', `The outside carries only ${n3(r.so)} MPa. More steel there helps little.`]
        : ['ok', 'The pipe is safe against yielding', `The hoop stress and the pressure together reach ${n3(r.Y)} MPa, and 150 MPa is taken as the limit here.`]),
  portal: (v, r) => (r.Mk > r.Mm ? ['note', 'The knees carry the most', `They carry ${n3(r.Mk)} kN·m. Deep corners would be a good choice for this frame.`]
    : r.Mm > 2.5 * r.Mk ? ['note', 'The beam carries most of the moment', `Its middle carries ${n3(r.Mm)} kN·m, and the knees only ${n3(r.Mk)} kN·m. Stiffer columns would take more.`]
      : ['ok', 'The knees help the beam', `A simple beam would have ${n3(r.Mk + r.Mm)} kN·m in its middle. The frame has ${n3(r.Mm)} kN·m.`]),
  oxygen: (v, r) => (r.Oc <= 0 ? ['fail', 'Part of the river has no oxygen', 'Fish cannot live there. The sewage must be treated better before it goes in.']
    : +r.Oc.toPrecision(3) < 5 ? ['warn', 'Too little oxygen for fish', `The lowest value is ${n3(r.Oc)} mg/L after ${n3(r.tc)} days. A river for fishing should keep at least 5 mg/L.`]
      : ['ok', 'The river stays healthy', `The lowest value is ${n3(r.Oc)} mg/L after ${n3(r.tc)} days, and at least 5 mg/L is wanted.`]),
  bendflow: (v, r) => (+r.out.toPrecision(3) > 2 ? ['fail', 'Water runs over the outside wall', `It would stand ${n3(r.out)} m high there, and the wall is 2 m high.`]
    : +r.Fr.toPrecision(3) >= 1 ? ['warn', 'The flow is too fast for this formula', `The Froude number is ${n3(r.Fr)}. Slanting waves can rise higher than the ${n3(1000 * r.d)} mm shown.`]
      : +(2 - r.out).toPrecision(3) < 0.3 ? ['warn', 'Little wall left above the water', `Only ${n3(1000 * (2 - r.out))} mm of the outside wall stays dry, and at least 300 mm is wanted here.`]
        : r.d < 0.03 ? ['note', 'The bend hardly matters', `The difference of level is only ${n3(1000 * r.d)} mm.`]
          : ['ok', 'The walls are high enough', `At the outside ${n3(1000 * (2 - r.out))} mm of the wall stays dry, and at least 300 mm is wanted here.`]),
  flap: (v, r) => (r.q > 30 ? ['note', 'The plate swings far out', `It rests at ${n3(r.q)}°. The jet pushes on it with ${n3(r.Fn)} N there, less than the ${n3(r.F)} N on an upright plate.`]
    : r.q < 5 ? ['note', 'The plate hardly moves', `It rests at ${n3(r.q)}°. A light plate would show the speed of the jet better.`]
      : ['ok', 'The plate finds its balance', `It rests at ${n3(r.q)}°. A force of ${n3(r.P)} N at its lower edge would hold it upright.`]),
  curved: (v, r) => (+r.si.toPrecision(3) > 250 ? ['fail', 'The inside of the bar yields', `The formula gives ${n3(r.si)} MPa there, more than the 250 MPa of common steel.`]
    : +r.si.toPrecision(3) > 150 ? ['warn', 'Less safety than usual', `The inside carries ${n3(r.si)} MPa, and 150 MPa is taken as the limit here.`]
      : +(r.si / r.line).toPrecision(3) < 1.1 ? ['note', 'Almost a straight beam', `For this gentle curve the straight-beam formula is only ${n3(100 * (1 - r.line / r.si))}% below the true value.`]
        : ['ok', 'The bar is strong enough', `The inside carries ${n3(r.si)} MPa. The straight-beam formula would show only ${n3(r.line)} MPa.`]),
  coil: (v, r) => (r.left <= 0 ? ['fail', 'The coils touch', 'The spring is closed and acts like a solid block. A thicker wire or smaller coils would keep it open.']
    : +r.tau.toPrecision(3) > 600 ? ['fail', 'The spring does not come back fully', `The shear stress is ${n3(r.tau)} MPa, and 600 MPa is taken as the limit of the spring steel here.`]
      : +r.tau.toPrecision(3) > 400 ? ['warn', 'High stress for many cycles', `The wire carries ${n3(r.tau)} MPa. If the load comes and goes many times, it could break by fatigue.`]
        : +r.y.toPrecision(3) < 5 ? ['note', 'A very stiff spring', `It shortens only ${n3(r.y)} mm. Under a slow machine, such a stiff spring would hardly keep the shaking from the floor.`]
          : ['ok', 'The spring works well', `It shortens ${n3(r.y)} mm, and the wire carries ${n3(r.tau)} MPa. The limit for many cycles is taken as 400 MPa here.`]),
  joints: (v, r) => (+r.s.toPrecision(3) > 250 ? ['fail', 'The beam yields', `Its largest moment of ${n3(r.M)} kN·m would give ${n3(r.s)} MPa, more than the 250 MPa of common steel.`]
    : +r.s.toPrecision(3) > 150 ? ['warn', 'Less safety than usual', `The bending stress is ${n3(r.s)} MPa, and 150 MPa is taken as the limit here.${+r.y.toPrecision(3) > +r.lim.toPrecision(3) ? ` It also sags ${n3(r.y)} mm, more than L/360 = ${n3(r.lim)} mm.` : ''}`]
      : +r.y.toPrecision(3) > +r.lim.toPrecision(3) ? ['warn', 'The beam sags too much', `It sags ${n3(r.y)} mm. L/360, the usual limit for live load, is ${n3(r.lim)} mm.`]
        : r.part > 90 ? ['note', 'Nearly fixed', `The ends carry ${n3(r.part)}% of the moment of a fixed beam. The columns must be able to take it.`]
          : r.part < 25 ? ['note', 'Nearly a simple beam', `The ends carry only ${n3(r.part)}% of the moment of a fixed beam.`]
            : ['ok', 'The beam is safe', `The bending stress is ${n3(r.s)} MPa. The connections take ${n3(r.part)}% of the moment of a fixed beam.`]),
  surge: (v, r) => (+r.z.toPrecision(3) > 8 ? ['fail', 'Water runs over the tank', `It would rise ${n3(r.z)} m, and the wall is only 8 m above the lake. A diameter of ${n3(r.Dn)} m would only just keep it in, and ${n3((r.Dn * 8) / 6)} m would leave two meters dry.`]
    : +r.z.toPrecision(3) > 6 ? ['warn', 'Little wall left above the water', `The water rises ${n3(r.z)} m. Two meters should stay dry here, so 6 m is the limit.`]
      : +r.z.toPrecision(3) < 2 ? ['note', 'A larger tank than needed', `The water rises only ${n3(r.z)} m. For the rise alone, a smaller tank would do.`]
        : ['ok', 'The tank is large enough', `The water rises ${n3(r.z)} m and stays ${n3(8 - r.z)} m below the top.`]),
  slurry: (v, r) => (+r.FS.toPrecision(3) < 1 ? ['fail', 'The trench closes', `The safety is ${n3(r.FS)}. The clay pushes the slurry out of the trench.`]
    : +r.FS.toPrecision(3) < 1.5 ? ['warn', 'Not safe enough', `The safety is ${n3(r.FS)}, and 1.5 is wanted here. Heavier slurry or a shallower trench would help.`]
      : v.H <= r.Hc ? ['note', 'It could stand without slurry', `In theory uncracked clay holds itself up to ${n3(r.Hc)} m, but only for a short time. Cracks at the top make this depth smaller. Nobody may enter such a trench without braces.`]
        : ['ok', 'The slurry holds the trench', `The safety is ${n3(r.FS)}. Without slurry the trench would close below about ${n3(r.Hc)} m.`]),
  fall: (v, r) => (r.left < 0 ? ['fail', 'The worker hits the floor', `The feet need ${n3(1.5 + r.y)} m below the harness, and only ${n3(v.f)} m are there.`]
    : +r.a.toPrecision(3) > 30 ? ['warn', 'Too far to the side', `The line stands ${n3(r.a)}° from the vertical, and 30° is a common limit. The worker would swing at ${n3(r.v)} m/s${+r.left.toPrecision(3) < 1 ? `, with only ${n3(r.left)} m left under the feet` : ''}.`]
      : +r.left.toPrecision(3) < 1 ? ['warn', 'Little space under the feet', `Only ${n3(r.left)} m would be left, and 1 m is wanted here. The line also stretches.`]
        : ['ok', 'A small swing', `The line stands ${n3(r.a)}° from the vertical. The worker would drop ${n3(r.y)} m and reach ${n3(r.v)} m/s.`]),
  track: (v, r) => (+r.p.toPrecision(3) > 450 ? ['fail', 'The ballast is crushed', `The pressure under the sleeper is ${n3(r.p)} kPa, and 450 kPa is taken as the limit of good ballast here.`]
    : +r.y.toPrecision(3) > 6 ? ['warn', 'The track is too soft', `The rail goes down ${n3(r.y)} mm under each wheel, and 6 mm is taken as the limit here. Such a track loses its level soon.`]
      : +r.p.toPrecision(3) > 350 ? ['warn', 'High pressure on the ballast', `The sleeper presses with ${n3(r.p)} kPa. Above 350 kPa the stones wear faster.`]
        : +r.y.toPrecision(3) < 1 ? ['note', 'The rail hardly moves', `The rail goes down only ${n3(r.y)} mm, because the bed is stiff or the wheel is light. On a very stiff bed, shocks from the wheels go straight into the sleepers.`]
          : ['ok', 'The track works well', `The rail goes down ${n3(r.y)} mm, and the ballast carries ${n3(r.p)} kPa.`]),
  leaves: (v, r) => (+r.s.toPrecision(3) > 900 ? ['fail', 'The leaves stay bent', `The bending stress is ${n3(r.s)} MPa, and 900 MPa is taken as the limit of the spring steel here. Past this limit the formulas no longer hold.`]
    : +r.y.toPrecision(3) > 90 ? ['warn', 'Bent past flat', `The spring goes down ${n3(r.y)} mm, more than its first rise of 90 mm. The axle could hit the frame on a rough road.`]
      : +r.s.toPrecision(3) > 500 ? ['warn', 'High stress for many cycles', `The leaves carry ${n3(r.s)} MPa. Bumps add more, and a leaf could break by fatigue.`]
        : +r.y.toPrecision(3) < 15 ? ['note', 'A very hard ride', `The spring goes down only ${n3(r.y)} mm, so it is too stiff for this load and passes most bumps on.`]
          : ['ok', 'The spring works well', `It goes down ${n3(r.y)} mm, and the leaves carry ${n3(r.s)} MPa. The limit for many cycles is taken as 500 MPa here.`]),
  coast: (v, r) => (r.first <= 0 ? ['fail', 'The well ends in salt water', `Even without pumping, the salt water starts ${n3(r.z)} m below the sea level, and the well goes down ${v.b} m.`]
    : r.left <= 0 ? ['fail', 'The well turns salty', `Pumping lifts the salt water to ${n3(r.zw)} m below the sea level, and the well goes down ${v.b} m.`]
      : +r.rise.toPrecision(3) > +(r.first / 3).toPrecision(3) ? ['warn', 'The salt water may break through', `It rises ${n3(r.rise)} m of the ${n3(r.first)} m up to the well. One third, ${n3(r.first / 3)} m, is a common limit.`]
        : +r.left.toPrecision(3) < 10 ? ['warn', 'Little fresh water below the well', `Only ${n3(r.left)} m are left, and 10 m is wanted here.`]
          : ['ok', 'The well stays fresh', `The salt water rises ${n3(r.rise)} m and stays ${n3(r.left)} m below the well.`]),
  stones: (v, r) => (+r.sk.toPrecision(3) > 400 ? ['fail', 'The columns bulge', `Each column would carry ${n3(r.sk)} kPa. In very soft clay a column swells sideways near 400 kPa, taken as the limit here.`]
    : +r.S.toPrecision(3) > 200 ? ['warn', 'The fill settles too much', `It settles ${n3(r.S)} mm, and 200 mm is taken as the limit here. Put the columns closer together or make them wider.`]
      : +r.pc.toPrecision(3) > 35 ? ['note', 'Very many columns', `They take ${n3(r.pc)}% of the ground. At more than about 35%, replacing the clay may cost less.`]
        : ['ok', 'The settlement is small enough', `It settles ${n3(r.S)} mm instead of 300 mm.`]),
  platform: (v, r) => (+r.g.toPrecision(3) > 0.5 ? ['fail', 'The person slips outward', `The shoes would need a friction factor of ${n3(r.g)}, and 0.5 is taken as the most they can give here.`]
    : +r.g.toPrecision(3) > 0.3 ? ['warn', 'Hard to keep standing', `The shoes need a friction factor of ${n3(r.g)}. The person must lean toward the center.`]
      : v.b >= 2.25 ? ['note', 'The person is still at the edge', `Walk toward the center: the speed can grow from ${n3(r.n2)} to about ${n3((v.n * r.I1) / r.I)} rpm.`]
        : ['ok', 'Easy to stand', `The platform turns at ${n3(r.n2)} rpm, ${n3(r.n2 / v.n)} times the speed at the start. The shoes need a friction factor of only ${n3(r.g)}.`]),
  darkest: (v, r) => (+r.E.toPrecision(3) < 1 ? ['fail', 'Too dark to walk', `The darkest point gets only ${n3(r.E)} lx. Even emergency lighting should give about 1 lx.`]
    : +r.E.toPrecision(3) < 5 ? ['warn', 'Too dark for a path', `The darkest point gets ${n3(r.E)} lx, and 5 lx is taken as the limit here. A distance of up to ${n3((r.a + r.b) ** 1.5 / Math.sqrt(5))} m would be enough.`]
      : +r.E.toPrecision(3) > 50 ? ['note', 'Brighter than a path needs', `Even the darkest point gets ${n3(r.E)} lx. The lamps could stand farther apart.`]
        : ['ok', 'Bright enough everywhere', `The darkest point gets ${n3(r.E)} lx. At least 5 lx is wanted here.`]),
  chainhoist: (v, r) => { const F = +r.F.toPrecision(3); return F > 400 ? ['fail', 'Too heavy for one person', `The chain needs a pull of ${n3(r.F)} N, and about 400 N is taken here as the limit for one person. Take wheels that are closer in size, larger wheels or a lighter load.`]
    : F > 250 ? ['warn', 'Hard work for a long lift', `The pull is ${n3(r.F)} N. A person can do this for a short lift only.`]
      : r.n > 50 ? ['warn', 'Easy to pull, but very slow', `The pull is only ${n3(r.F)} N, but ${n3(r.n)} m of chain must be pulled for each meter of lift.`]
        : ['ok', 'One person lifts the load', `A pull of ${n3(r.F)} N lifts ${n3(9.81 * v.W)} kN. The hand pulls ${n3(r.n)} m of chain for each meter of lift.`]; },
  platehole: (v, r) => { const [m, s] = [+r.m.toPrecision(3), +r.s.toPrecision(3)]; return m > 248 ? ['fail', 'The whole section yields', `The mean stress beside the hole is ${n3(r.m)} MPa, above the 248 MPa at which this steel yields. The plate stretches for good and may break.`]
    : s > 248 ? ['warn', 'The steel yields beside the hole', `Hooke’s law gives ${n3(r.s)} MPa at the hole. Under a steady load the stress evens out. Under a changing load, a crack can start here.`]
      : ['ok', 'No steel yields', `The largest stress is ${n3(r.s)} MPa, below 248 MPa. The first yielding comes at ${n3(r.Y)} kN.`]; },
  swungbucket: (v, r) => (!r.holds ? ['fail', 'The water falls out at the top', `The speed is ${v.n} rpm, and the water needs at least ${n3(r.m)} rpm to stay in at the highest point.`]
    : v.n < 1.1 * r.m ? ['warn', 'The water only just stays in', `At ${v.n} rpm the speed is less than 10% above the least speed of ${n3(r.m)} rpm. A tired arm spills the water.`]
      : ['ok', 'The water stays in the bucket', `The speed of ${v.n} rpm is above the ${n3(r.m)} rpm that the highest point needs.`]),
  cranepad: (v, r) => { const c = +r.c.toPrecision(3); return c > v.q ? ['fail', 'The foot can sink and the crane can tip', `The clay gets ${n3(r.c)} kPa and can take ${v.q} kPa. The gravel must be ${n3(r.x)} m thick, or the mat must be larger.`]
    : c > 0.85 * v.q ? ['warn', 'Little is left for a mistake', `The clay gets ${n3(r.c)} kPa of the ${v.q} kPa that it can take. Rain or a heavier lift could be too much.`]
      : ['ok', 'The clay carries the foot', `The clay gets ${n3(r.c)} kPa, and it can take ${v.q} kPa.`]; },
  bounce: (v, r) => (r.hits === Infinity ? ['ok', 'The ball is at rest', `It has travelled ${n3(r.s)} m in ${n3(r.T)} s, with hits without end in this model.`]
    : r.s - r.way < 0.005 ? ['note', 'Almost at rest', `After ${n3(r.t)} s almost the whole way is done. All later bounces add less than 1 cm.`]
    : r.way >= 0.9 * r.s ? ['note', 'Most of the way is done', `After ${n3(r.t)} s the ball has done ${n3((100 * r.way) / r.s)}% of its whole way. All later bounces add only ${n3(r.s - r.way)} m.`]
      : ['note', 'The ball is on its way', `After ${n3(r.t)} s it has travelled ${n3(r.way)} m, and ${n3(r.s - r.way)} m are still to come.`]),
  ownlot: (v, r) => (Math.abs(r.rest) < 0.05 * r.fill ? ['ok', 'The soil of the lot is enough', `The cut gives ${n3(r.got)} m³ of fill, and ${n3(r.fill)} m³ are needed. No truck has to come.`]
    : r.rest > 0 ? ['warn', 'Soil is left over', `The cut gives ${n3(r.rest)} m³ of fill more than the low part needs. It must be hauled away, or the level can be higher.`]
      : ['warn', 'Soil is missing', `The low part needs ${n3(-r.rest)} m³ of fill more than the cut gives. It must be bought, or the level must be lower.`]),
  brake: (v, r) => (+r.P.toPrecision(3) > 400 ? ['fail', 'The load runs down', `The lever needs ${n3(r.P)} N, and one person can push with about 400 N at most. The drum slips and the load falls.`]
    : +r.P.toPrecision(3) > 200 ? ['warn', 'Hard to hold for long', `The lever needs ${n3(r.P)} N. An arm gets tired at more than about 200 N, and a wet band may slip.`]
      : +r.P.toPrecision(3) < 30 ? ['note', 'The brake grabs', `Only ${n3(r.P)} N are needed, so a small push more stops the drum with a jerk.`]
        : ['ok', 'One hand holds the load', `The lever needs ${n3(r.P)} N, and the friction of the band does the rest.`]),
  springpost: (v, r) => (r.falls ? ['fail', 'The post falls', `The spring can only hold less than ${n3(r.Pc)} kN on this post, and the load is ${v.P} kN.`]
    : r.Pc / v.P < 1.5 ? ['fail', 'It would not pass the check', `It still stands, but the load is ${n3((100 * v.P) / r.Pc)}% of the toppling load. A little more load makes the lean much larger.`]
      : r.Pc / v.P < 2.5 || r.D > 10 * v.h ? ['warn', 'The brace is weak', `The top leans ${n3(r.D)} mm, and the toppling load is ${n3(r.Pc / v.P)} times the load. A factor of 2.5 and a lean of up to ${n3(10 * v.h)} mm are wanted here.`]
        : ['ok', 'The post stands safely', `The toppling load is ${n3(r.Pc / v.P)} times the load, and the top leans ${n3(r.D)} mm.`]),
  whirl: (v, r) => (+r.part.toPrecision(3) >= 25 ? ['fail', 'The pump swallows air', `Air takes ${n3(r.part)}% of the outlet. The flow drops, and a pump shakes and wears out.`]
    : +r.part.toPrecision(3) >= 5 ? ['warn', 'Air reaches the outlet', `The core takes ${n3(r.part)}% of the outlet. Put a plate over the outlet or keep the water deeper.`]
      : ['ok', 'Only a thin thread of air', `The core is ${n3(r.core)} mm wide in an outlet of 200 mm.`]),
  buoy: (v, r) => (+r.P.toPrecision(3) > 40 ? ['fail', 'The chain breaks', `It pulls with ${n3(r.P)} kN, and 40 kN is taken as its safe pull here. The buoy drifts away and ships lose their mark.`]
    : r.P > 0 && r.dry < 0.005 ? ['fail', 'The buoy is under water', 'The chain holds, but no ship can see the buoy, and one may run into it.']
      : r.P > 30 ? ['warn', 'Close to the limit of the chain', `It pulls with ${n3(r.P)} kN of the 40 kN taken as safe here. A wave could add the rest.`]
        : r.P > 0 ? ['ok', 'The tight chain holds', `It pulls with ${n3(r.P)} kN, and it can take 40 kN here. The sea may come ${n3(Math.min(r.x, r.free) - v.u)} m higher before the chain is overloaded or the buoy is covered.`]
          : ['ok', 'The buoy follows the tide', 'The chain is loose, so it only keeps the buoy from drifting away.']),
  lifeline: (v, r) => { const T = +r.T.toPrecision(3); return T > 22 ? ['fail', 'The line or a post gives way', `The pull is ${n3(r.T)} kN, and 22 kN is taken as the strength of the anchors here. The worker falls on.`]
    : T > 11 ? ['warn', 'Less than twice the pull', `The pull is ${n3(r.T)} kN. The anchors hold 22 kN here, and they should hold twice the pull. Let the line sag more.`]
      : ['ok', 'The line holds the worker', `The pull is ${n3(r.T)} kN, less than half of the 22 kN that the anchors hold. Check that nothing is in the way of the fall.`]; },
  instep: (v, r) => { const a = +r.acc.toPrecision(3); return a > 2.5 ? ['fail', 'People stop and hold the rail', `The acceleration is ${n3(r.acc)} m/s². Nobody walks on with more than about 2.5 m/s², so the bridge must be closed or changed.`]
    : a > 0.7 ? ['warn', 'The bridge feels unsafe', `The acceleration is ${n3(r.acc)} m/s², and 0.7 m/s² is a common limit of comfort. Many people feel uneasy, though the steel may be far from its strength.`]
      : ['ok', 'Within the comfort limit', `After ${v.t} s the acceleration is ${n3(r.acc)} m/s², and 0.7 m/s² is a common limit of comfort.`]; },
  boat: (v, r) => { const d = Math.abs(r.d); return d <= 10 ? ['ok', 'The boat lands at the pier', `It crosses in ${n3(r.t)} s. The pier is 20 m long, so the boat may land up to 10 m to either side of its middle.`]
    : d <= 60 ? ['warn', 'The boat misses the pier', `It lands ${n3(d)} m ${r.d < 0 ? 'upstream' : 'downstream'} and must work its way back along the bank.`]
      : ['fail', 'The boat lands far away', `It lands ${n3(d)} m ${r.d < 0 ? 'upstream' : 'downstream'}. ${r.best === null ? 'The current is too fast for this boat. Wait until the river is calmer.' : 'Rocks or a bridge there could be dangerous. Aim better before you leave.'}`]; },
  costs: (v, r) => { const d = Math.abs(r.A - r.B); return d < 5 ? ['ok', 'Either choice is fine', 'The two methods cost about the same here. Choose the one that your crew knows.']
    : ['note', `The wrong choice costs ₱${n0(d)} thousand a month`, `For ${n0(v.n)} units, method ${r.A < r.B ? 'A' : 'B'} saves that much. A contractor who guesses can lose the profit of the whole job.`]; },
  bell: (v, r) => (3 - r.x < 1 ? ['fail', 'No room left to work', `The water inside is ${n3(r.x)} m deep, over a diver’s head, and only ${n3(3 - r.x)} m of air is left. Pump in more air.`]
    : r.p > 203 ? ['warn', 'Divers must come up slowly', `The air is at ${n3(r.p)} kPa, over twice the normal pressure. Divers who rush to the surface get the bends, which can cripple or kill.`]
      : ['ok', 'Safe for a short job', `The air is at ${n3(r.p)} kPa and ${n3(3 - r.x)} m of it is left to work in.`]),
  ttest: (v, r) => (r.P <= 5 ? ['ok', 'The better mix is really better', `You can change to mix ${v.m1 >= v.m2 ? 'A' : 'B'} with confidence. Luck would hardly give this result.`]
    : ['warn', 'Do not pay more for it yet', `The difference of ${n3(r.gap)} MPa may be luck. Test more cylinders before you change the mix for a whole building.`]),

  // ---------- HGE ----------
  tipgate: (v, r) => (r.at === Infinity ? ['warn', 'It can never open by itself', 'The water only presses it harder on its stop. In a flood the river goes over the wall, unless somebody comes to turn the gate.']
    : r.at < 0 ? ['fail', 'It cannot hold the water', 'The gate opens before the water reaches its top edge, so the canal behind it never fills. Raise the shaft.']
      : r.M > 1e-9 ? ['note', 'The gate has opened', `The water stands above the opening level of ${n3(r.at)} m, so it runs out by itself. Nobody may stand in the channel below: the wave comes without warning.`]
        : ['ok', 'The gate is shut and holds', `The water can still rise by ${n3(r.at - v.y)} m before the gate opens. That is the safety valve of the town upstream.`]),
  jack: (v, r) => (r.p > 40 ? ['fail', 'This jack is too small for the load', `Carrying this load puts the oil at ${n3(r.p)} MPa, and this jack is taken to hold 40. The seals can burst and the load can drop. Use a larger piston.`]
    : r.can < v.W ? ['warn', 'The load does not move', `This hand can lift ${n3(r.can)} kN and the load is ${v.W}. It takes ${n3(r.need)} N. Do not put a pipe over the lever: it can bend the pin or snap back.`]
      : ['ok', 'The load goes up', `It takes ${n3(r.need)} N at the hand. Put blocks under the load as it rises. Nobody goes under a load that only a jack holds.`]),
  gate: (v, r) => against(r.Pstop, 150,
    ['The stop breaks and the gate bursts open', `The stop feels ${n3(r.Pstop)} kN and is taken to hold 150. The gate swings open at once, and the water floods everything downstream.`],
    ['The stop is close to its limit', `It feels ${n3(r.Pstop)} kN of the 150 it is taken to hold. If the river rises in a storm, the gate goes.`],
    ['The gate stays shut', `The stop feels ${n3(r.Pstop)} kN of the 150 it is taken to hold. Rubber seals keep the leak small.`]),
  dam: (v, r) => (r.x <= 0 || r.over < 1 ? ['fail', 'The dam turns over', 'It rolls over its toe, and the whole lake goes down the valley as one wave. Towns downstream have minutes.']
    : r.slide < 1 ? ['fail', 'The dam slides away', 'The water pushes harder than the rock can hold by friction. The dam moves, breaks into blocks, and the valley is flooded.']
      : r.slide < 1.5 || r.over < 2 || !r.middle ? ['warn', 'It stands, but no engineer would sign it', `${r.slide < 1.5 ? 'The safety against sliding is below 1.5' : r.over < 2 ? 'The safety against turning over is below 2' : 'The heel wants to lift, so water can creep under it'}. A flood or an earthquake could be the end of it.`]
        : ['ok', 'The dam is safe', 'It passes the checks against sliding and turning over, and the whole base presses on the rock.']),
  hull: (v, r) => (r.GM < -0.005 ? ['fail', 'The ferry capsizes', 'The first wave, or passengers who all move to one side, makes it roll over. Too much cargo on the upper deck does this.']
    : r.GM < 0.3 ? ['warn', 'The ferry is tender', `GM is only ${n3(r.GM)} m. It rolls far and comes back slowly. A crowd at one rail could take it over.`]
      : ['ok', 'The ferry comes back upright', `GM is ${n3(r.GM)} m. A wave tilts it, and it rights itself.`]),
  tilt: (v, r) => (r.GM > 0 ? ['ok', 'It stands up again', 'A buoy like this swings back after every wave.']
    : (Math.atan(Math.sqrt((-2 * r.GM) / r.BM)) * 180) / Math.PI < r.most ? ['warn', 'It floats at a slant', 'It does not turn over, but it never stands upright. A light on this buoy would point the wrong way.']
      : ['fail', 'It falls over', 'The buoy lies down on its side with the first small wave. Make it shorter or wider, or put weight at the bottom.']),
  caisson: (v, r) => (r.press > 0 ? ['ok', 'The caisson has landed', `It presses on the bed with ${n0(r.press)} kN in all. Fill it with sand soon, before a storm moves it.`]
    : r.GM < 0 ? ['fail', 'The caisson rolls over', 'While it floats, it turns on its side, and a box worth millions is lost on the way to the site.']
      : r.GM < 0.2 ? ['warn', 'Too shaky to tow', `It floats upright, but its metacentric height is only ${n3(r.GM)} m. Tow it only in calm water.`]
        : r.gap < 0.5 ? ['warn', 'It is about to touch the bed', `Only ${n3(r.gap)} m of water is left under it. Set its position now, because after it lands it is very hard to move.`]
          : ['ok', 'Ready to tow', `It floats upright with ${n3(r.gap)} m of water under it.`]),
  spin: (v, r) => (r.spilled > 0.05 ? ['warn', 'Water is lost over the rim', `${n3(r.spilled)} L are gone. In a plant this would be chemicals on the floor. Fill the drum less or turn it slower.`]
    : r.dry > 0 ? ['note', 'The center runs dry', 'A pipe that draws from the middle would now suck air. Concrete pipes are cast on purpose this way, with a hollow center.']
      : ['ok', 'Everything stays in the drum', 'The water climbs the wall but does not reach the rim.']),
  jet: (v, r) => (r.v < 0.01 ? ['ok', 'Nothing leaks', 'The hole is at or above the water, so the tank stops losing water at this level.'] : ['note', `The leak lands ${n3(r.X)} m away`, `Water leaves the hole at ${n3(r.v)} m/s. A round hole 2 cm wide loses about ${n0(0.62 * Math.sqrt(19.62 * (v.H - v.y)) * 18.85)} liters every minute, and the ground where it lands is slowly dug away.`]),
  pipe: (v, r) => (r.V < 0.6 ? ['warn', 'The pipe slowly clogs', `At ${n3(r.V)} m/s sand and rust settle in the pipe. After some years only a trickle passes.`]
    : r.V > 3 ? ['warn', 'Too fast for a water main', `At ${n3(r.V)} m/s the pipe is noisy and wears out, and shutting a valve quickly can burst it. Most designers stay below 3 m/s.`]
      : ['ok', `Water for about ${people(r.Q)} people`, `At ${n3(r.V)} m/s the pipe stays clean and quiet. Each person is taken to use 150 L a day.`]),
  hammer: (v, r) => (r.p > 2400 ? ['fail', 'The pipe bursts', `The bang adds ${n0(r.p)} kPa. A pipe made for 1,600 kPa is tested to about 2,400, so a joint blows out and the street floods. Shut the valve slowly.`]
    : r.p > 1600 ? ['fail', 'More than the pipe is made for', `The bang adds ${n0(r.p)} kPa to a pipe made for 1,600. It may survive a few times, then a joint starts to leak and one day lets go.`]
      : r.p > 1000 ? ['warn', 'You can hear the pipes bang', `The bang adds ${n0(r.p)} kPa. Most of the strength of a 1,600 kPa pipe is used up, and the supports shake loose.`]
        : ['ok', 'The pipe takes it', `The bang adds ${n0(r.p)} kPa, and the pipe is made for 1,600.`]),
  reservoirs: (v, r) => { const out = [['A', r.QA], ['B', r.QB], ['C', r.QC]].filter(([, Q]) => Q > 0.8); const two = out.length > 1; return !out.length ? ['note', 'Nothing flows', 'All three stand at about the same level, so no town gets water from another.']
    : ['note', two ? `Reservoirs ${out[0][0]} and ${out[1][0]} empty` : `Reservoir ${out[0][0]} empties`, `${out.map(([n, Q]) => `${n} loses ${n0(Q * 3.6)} m³ every hour`).join(' and ')}. ${two ? 'The towns that drink from them must refill them' : 'The town that drinks from it must refill it'} by rain or pump, or the taps run dry.`]; },
  channel: (v, r) => (r.V > 6 ? ['fail', 'The water tears up the lining', `At ${n3(r.V)} m/s it lifts concrete slabs and digs out the bank behind them.`]
    : r.Fr > 1.1 ? ['warn', 'Fast and dangerous', `At ${n3(r.V)} m/s ${v.y * r.V > 1 ? 'a person who falls in cannot stand or climb out' : 'the water digs at anything that is not lined'}. Any pillar in the channel throws the water over the wall.`]
      : r.Fr > 0.9 ? ['warn', 'The surface jumps up and down', 'Near critical flow small bumps make big waves, and the water can spill over the bank. Designers avoid this range.']
        : r.V < 0.6 ? ['warn', 'The channel fills with mud', `At ${n3(r.V)} m/s silt settles and weeds grow. The next flood finds a smaller channel and goes over the bank.`]
          : ['ok', 'The channel works well', `At ${n3(r.V)} m/s it keeps itself clean. ${r.V > 1.2 ? 'The concrete holds, but a bare earth bank would be washed away.' : 'Even a firm earth bank would hold.'}`]),
  sewer: (v, r) => (v.y > 0.9 * v.D ? ['warn', 'The next rain backs up', 'The pipe is practically full. A little more water and the sewage comes up through the floor drains of the lowest houses.']
    : r.V < 0.6 ? ['fail', 'The sewer clogs', `At ${n3(r.V)} m/s solids stay on the bottom. The sewer smells, gas eats the concrete, and one day it blocks. It needs 0.6 m/s to clean itself.`]
      : r.V > 5 ? ['warn', 'The sand wears it out', `At ${n3(r.V)} m/s sand scrapes the bottom of the pipe away. Use a flatter slope with drop manholes.`]
        : ['ok', 'The sewer cleans itself', `At ${n3(r.V)} m/s the solids move on, and there is still room for a rainy day.`]),
  energy: (v, r) => (Math.abs(r.Fr - 1) < 0.1 ? ['warn', 'The water cannot settle', 'Near critical depth the surface waves up and down by itself. A bridge over this stream needs extra height.']
    : r.Fr < 1 ? ['ok', 'A calm stream', `The water moves at ${n3(r.V)} m/s. A pillar in it makes only a small ripple.`]
      : ['warn', 'Water that digs', `The water races at ${n3(r.V)} m/s. Without a concrete apron it digs a hole at the foot of the spillway and undermines it.`]),
  jump: (v, r) => (r.F1 < 1.7 ? ['warn', 'The jump is too weak to help', 'It only makes waves. The water keeps its speed and digs up the river bed downstream.']
    : r.F1 < 4.5 && r.F1 >= 2.5 ? ['warn', 'Waves run down the river', 'This kind of jump jerks back and forth. Its waves travel far and eat the banks. Add blocks on the floor.']
      : r.F1 > 9 ? ['warn', 'Strong but rough', 'It kills most of the energy, but the floor shakes and spray flies. The slab must be thick and well anchored.']
        : r.F1 < 2.5 ? ['ok', 'A gentle jump', 'The water comes out smooth. There was not much energy to destroy.']
          : ['ok', 'The river is protected', `The jump destroys ${n3(r.power)} kW for each meter of width. The water leaves calm, and the river bed stays in place.`]),
  sluice: (v, r) => (r.Fr2 < 1.7 ? ['ok', 'The water leaves quietly', `The gate feels ${n3(r.F)} kN on each meter, and there is little jet to control.`]
    : r.Fr2 > 9 ? ['warn', 'A violent jet', `The water shoots out at ${n3(r.V2)} m/s. The floor behind the gate shakes and needs a thick, anchored slab.`]
      : r.Fr2 >= 2.5 && r.Fr2 < 4.5 ? ['warn', 'Waves run down the canal', `The water shoots out at ${n3(r.V2)} m/s and the jump jerks back and forth. Its waves eat the canal banks.`]
        : r.Fr2 < 2.5 ? ['ok', 'A gentle jet', `The water leaves at ${n3(r.V2)} m/s, and a weak, gentle jump slows it down.`]
          : ['ok', 'The jump calms the jet', `The water shoots out at ${n3(r.V2)} m/s and a steady jump slows it. Keep the jump on the concrete floor, or it digs a hole.`]),
  notch: (v, r) => (v.H < 0.06 ? ['warn', 'Too little water to trust', 'Below about 6 cm the water sticks to the plate instead of springing clear, and the reading is wrong.']
    : ['ok', `Water for about ${people(r.Q)} people`, `A mistake of 1 cm in reading the head changes the flow by ${n3(100 * (r.flow(v.H + 0.01) / r.Q - 1))}%, so read it with care. Each person is taken to use 150 L a day.`]),
  pump: (v, r) => (r.Q === 0 ? ['fail', 'No water comes out', 'The pump turns but cannot lift the water this high. The water inside it heats up, and the seals burn within minutes.']
    : r.Q < 25 ? ['warn', 'The pump works badly', `It gives only ${n3(r.Q)} L/s and wastes most of its electricity as heat and shaking. The bearings wear out early.`]
      : ['ok', `Water for about ${people(r.Q)} people`, `The pump gives ${n3(r.Q)} L/s without strain. Each person is taken to use 150 L a day.`]),
  town: (v, r) => (r.S > 0.02 * r.total && r.now < 0.05 * r.S ? ['warn', 'The tank is nearly empty', 'If a fire starts or the pump stops now, the taps run dry. This is why real tanks keep a reserve.']
    : ['ok', 'The town has water', r.use > 0 && r.now > 0 ? `If the pump stops now, the tank lasts ${n3((1000 * r.now) / r.use / 3600)} hours.` : 'The pump keeps up with the use by itself.']),
  night: (v, r) => (r.day <= 0 ? ['fail', 'The taps run dry', 'Families on this street get no water while the town uses this much. They queue with buckets, or wait until midnight.']
    : r.day < 55 ? ['warn', 'Only a trickle upstairs', `The tap has ${n3(r.day)} kPa. Showers and washing machines do not work, and people fill buckets at night.`]
    : r.day < 140 ? ['warn', 'Weak pressure upstairs', `The tap has ${n3(r.day)} kPa. Taps run and a shower is weak, but a fire truck could not draw safely from this main.`]
      : r.night > 500 ? ['warn', 'Leaks at night', `When nobody uses water the pressure climbs to ${n3(r.night)} kPa. Old pipes and flush valves start to leak.`]
        : ['ok', 'Good pressure in the house', `The tap has ${n3(r.day)} kPa, enough for a shower.`]),
  rain: (v, r) => (r.dry === 0 ? ['ok', 'Water all year', 'The village gets through the dry months on rain alone.']
    : r.dry <= 30 ? ['warn', 'Some dry weeks', `For ${r.dry} days there is not enough water. A few truck deliveries would bridge the gap.`]
      : ['fail', 'The village runs out of water', `For ${r.dry} days a year there is not enough. People must walk to a well or buy water by the drum.`]),
  well: (v, r) => (r.Q < 0.05 ? ['note', 'The pump is off', 'The water in the well stands as high as in the ground around it. Pull the level down to make water flow in.']
    : r.share > 90 ? ['fail', 'The well runs nearly dry', `The water stands ${n3(r.s)} m lower in the well, and ${n3(v.H - r.h(50))} m lower even 50 m away, so nearby wells drop too. The pump starts to suck air and sand.`]
    : r.share > 75 ? ['warn', 'Pumping too hard', `You pay for lifting the water ${n3(r.s)} m more and gain little. Near the sea, salt water would start to come in.`]
      : ['ok', `Water for about ${people(r.Q)} people`, `The water 50 m away drops by ${n3(v.H - r.h(50))} m. Each person is taken to use 150 L a day.`]),
  phase: (v, r) => (r.S > 95 ? (v.e > 0.8 ? ['fail', 'Loose and full of water', 'If this is sand, an earthquake can turn it into a thick liquid. Houses sink and tilt, as in Dagupan in 1990.'] : ['warn', 'The ground is soaked', 'It holds, but trucks bog down in it, and it cannot be compacted before it dries.'])
    : v.e > 1 ? ['warn', 'Very loose ground', 'More than half of it is empty space. A house on it settles, and the first soaking can make it drop.']
      : ['ok', 'Ordinary firm ground', `It is ${n3(r.S)}% full of water. It can be dug, hauled and compacted.`]),
  jar: (v, r) => (v.t === 0 ? ['note', 'Muddy river water', 'Everything floats. Nobody could drink this yet.']
    : r.d !== null && r.d < 20 ? ['ok', 'The water clears', 'Sand and most of the silt are down. What still floats is fine silt and clay. In a water plant it takes a chemical to make clay clump and sink.']
      : ['note', 'Only the coarse grains are down', 'The water still looks brown. A settling pond must hold it much longer, or it passes the mud on to the filters.']),
  stress: (v) => { const more = (v.gamma1 - v.gammaSat1 + 9.81) * v.dw; return more > 20
    ? ['warn', 'The ground sinks', `With the water this deep, the clay feels ${n3(more)} kPa more than when the water stands at the surface. That is like a new two-story building over the whole area. Pumping wells have sunk whole towns near Manila Bay this way.`]
    : ['ok', 'The ground stays quiet', `The clay feels ${n3(more)} kPa more than when the water stands at the surface. If wells pull the water lower, the land starts to sink.`]; },
  bulb: (v, r) => (r.share > 40 ? ['warn', 'Soft soil here would squeeze', `This point feels ${n3(r.s)} kPa more. An old pipe could crack, and soft clay would settle and take the wall down with it.`]
    : r.share > 10 ? ['note', 'A neighbor would feel this', `This point feels ${n3(r.s)} kPa more. A light house next door can crack when a heavy building goes up beside it.`]
      : ['ok', 'Hardly felt here', 'Stress fades with distance. Below a long strip like this, borings go down to about four to six times its width.']),
  seepage: (v, r) => (r.FS < 1 ? ['fail', 'The ground boils and the wall falls in', 'Water lifts the sand beside the wall. The excavation floods from below in minutes, with the workers inside. Drive the piles deeper.']
    : r.FS < 3 ? ['warn', 'Water springs may appear', `The safety against piping is ${n3(r.FS)} and designers want about 3. One loose spot is enough to start a boil. Watch the bottom and keep pumps and sandbags ready.`]
      : ['ok', 'The bottom stays firm', 'Clear water seeps in slowly, and a small pump keeps the pit dry.']),
  compaction: (v, r) => (r.dry < r.target ? ['fail', 'The inspector rejects it', `Only ${n3(r.reached)}% is reached and ${v.RC}% is required. A road on this fill gets ruts and potholes in the first rainy season. ${v.w < v.wopt ? 'Spray water' : 'Let it dry'} and roll again.`]
    : ['ok', 'The fill passes the test', `${n3(r.reached)}% is reached and ${v.RC}% is required. The road on top stays level.`]),
  consolidation: (v, r) => (r.U < 50 ? ['fail', 'Too early to build', `Only ${n3(r.U)}% of the settlement has happened. A house built now would sink with the rest, and its walls and pipes would crack.`]
    : r.U < 90 ? ['warn', 'Still sinking', `${n3(100 - r.U)}% of the settlement is still to come. A warehouse may live with it, but tiled floors and water pipes will not. Wait until ${n3(r.t90)} years after the fill.`]
      : ['ok', 'Safe to build now', `${n3(r.U)}% of the settlement is over. What is left is small.`]),
  strength: (v, r) => (r.used > 98 ? ['fail', 'The soil shears', 'The ground slips along a slanted plane. Under a building this is a foundation failure, and on a hill it is a landslide.']
    : r.used > 67 ? ['warn', 'The usual margin is gone', `${n3(r.used)}% of the strength is used. Some rain that softens the soil could bring the slip.`]
      : ['ok', 'The soil holds', `Only ${n3(r.used)}% of the strength is used.`]),
  wall: (v, r) => against(r.moment, 250,
    ['The wall snaps at its base', `Each meter feels ${n3(r.moment)} kN·m and is taken to carry 250. The wall falls forward, and the soil and the house above follow it.`],
    ['The wall is close to its limit', `Each meter feels ${n3(r.moment)} kN·m of the 250 it is taken to carry. If the weep holes clog and water builds up behind it, it will fall.`],
    ['The wall holds the soil', `Each meter feels ${n3(r.moment)} kN·m of the 250 it is taken to carry. Keep the weep holes open.`]),
  stability: (v, r) => (r.qt === null || r.FSO < 1 ? ['fail', 'The wall falls on its face', 'The soil turns it over its toe. It lies on the road, with the slope on top of it.']
    : r.FSS < 1 ? ['fail', 'The wall slides onto the road', 'It moves forward in one piece, the ground behind it cracks open, and the fence and the house at the edge go with it.']
      : r.FSS < 1.5 || r.FSO < 2 ? ['warn', 'It stands, but it would not pass', `Engineers ask for 1.5 against sliding and 2 against overturning. It has ${n3(r.FSS)} and ${n3(r.FSO)}. Heavy rain or an earthquake can use up the difference.`]
        : r.qh <= 0 ? ['warn', 'The heel lifts off the soil', 'It passes against sliding and overturning, but all the weight sits on the front of the base. The toe digs into the soil and the wall leans forward.']
        : ['ok', 'The wall is safe', `It has ${n3(r.FSS)} against sliding and ${n3(r.FSO)} against overturning, and engineers ask for 1.5 and 2.`]),
  cut: (v, r) => { const P = Math.max(r.upper, r.lower); return against(P, 600,
    ['A strut buckles and the street caves in', `The ${r.upper > r.lower ? 'upper' : 'lower'} strut feels ${n3(P)} kN and is taken to hold 600. When one goes, the next is overloaded, and the pit closes on the workers.`],
    ['The struts are near their limit', `The ${r.upper > r.lower ? 'upper' : 'lower'} strut feels ${n3(P)} kN of the 600 it is taken to hold. One hit by an excavator bucket could start a collapse.`],
    ['Safe to work in the pit', `The harder working strut feels ${n3(P)} kN of the 600 it is taken to hold.`]); },
  bearing: (v, r) => { const q = r.qu / 3; return q < 75
    ? ['fail', 'Too weak for a house', `With a safety factor of 3 it may carry only ${n3(q)} kPa. An ordinary footing would sink and tilt. Use a mat or piles.`]
    : q < 150 ? ['warn', 'Good for a light house only', `With a safety factor of 3 it may carry ${n3(q)} kPa. One or two stories are fine, but do not add a third floor later without a check.`]
      : ['ok', 'Good ground to build on', `With a safety factor of 3 it may carry ${n3(q)} kPa, enough for a building of a few stories. Settlement still has to be checked.`]; },
  slope: (v, r) => safety(r.weak.FS, 1.5,
    ['A landslide', `The ground slips along the plane at ${n3(r.weak.theta)}°, and the block above it lands at the foot of the cut. Nobody should work below it.`],
    ['It stands until the next big rain', `The weakest plane has a factor of ${n3(r.weak.FS)} and engineers ask for 1.5. Water in the soil can take away the difference in one night.`],
    ['The cut stands', `Even the weakest plane has a factor of ${n3(r.weak.FS)}.`]),
  wet: (v, r) => safety(r.FS, 1.5,
    ['The hillside comes down', `The soaked soil slides off the rock and buries the road and the houses below. ${r.dry >= 1 ? `The same slope was stable when dry, with a factor of ${n3(r.dry)}.` : 'Even dry it could not stand.'}`],
    ['It stands, but watch the rain', `The factor is ${n3(r.FS)} and engineers ask for 1.5. Cracks at the top and leaning trees are the signs to leave.`],
    ['The hillside is stable', `The factor is ${n3(r.FS)}. Good drains keep it that way.`]),
  slip: (v, r) => safety(r.worst.FS, 1.5,
    ['The slope slides', 'It turns along a curved surface. The road at the top drops, and the ground at the foot swells up.'],
    ['Not safe enough for houses', `The worst circle has ${n3(r.worst.FS)} and engineers ask for about 1.5. Loading the top with a building or cutting the foot for a road could start the slide.`],
    ['The slope is safe to build near', `Even the worst circle has ${n3(r.worst.FS)}.`]),
  // Plumbing
  daytanks: (v, r) => (r.short > 0.5 ? ['fail', 'The taps run dry', `${n0(r.short)} L were missed since midnight. ${v.c * 1440 < v.n * 150 ? `The street gives ${n0(1440 * v.c)} L a day and the house needs ${n0(150 * v.n)} L.` : 'The pump or the tanks are too small for the busy hours.'}`]
    : r.day.short > 0.5 ? ['warn', 'The taps will run dry later today', v.c * 1440 < v.n * 150 ? `The street gives ${n0(1440 * v.c)} L a day and the house needs ${n0(150 * v.n)} L. The tanks only hide this for some hours.` : 'The pump cannot follow the busy hours. A larger pump or roof tank would carry the house through.']
      : 1440 * v.c < 150 * v.n ? ['warn', 'It lives on the ground tank', `The street gives ${n0(1440 * v.c)} L a day and the house needs ${n0(150 * v.n)} L. Today the tank covers the rest, but it ends the day lower than it began.`]
        : r.day.starts > 24 ? ['warn', 'The pump starts too often', `It starts ${r.day.starts} times a day. Each start heats the motor. A larger roof tank gives it longer rests.`]
          : ['ok', 'Water all day', `The pump starts ${r.day.starts === 1 ? 'once' : `${r.day.starts} times`} a day. If the power fails now, the roof tank still holds ${n0(r.roof)} L.`]),
  suctionlift: (v, r) => (r.NPSHa <= 0 ? ['fail', 'No water comes up', 'The water in the suction pipe turns to vapor and the column breaks. The pump spins dry and burns its seal.']
    : r.NPSHa < r.NPSHr ? ['fail', 'The pump rattles', `It is short of suction by ${n3(r.NPSHr - r.NPSHa)} m. Bubbles form and burst on the wheel and eat holes in it, and the flow drops.`]
      : r.NPSHa < r.NPSHr + 1 ? ['warn', 'Little to spare', `Only ${n3(r.NPSHa - r.NPSHr)} m are left. A dirty strainer or a lower tank is enough to start the rattling. Keep about 1 m in hand.`]
        : v.z <= 0 ? ['ok', 'The pump is flooded', 'The water runs to the pump by itself, so it never has to be filled by hand. This is the best place for it.']
          : ['ok', 'The pump draws well', `There are ${n3(r.NPSHa - r.NPSHr)} m to spare. A foot valve must keep the pipe full, or the pump must be primed at each start, unless it primes itself.`]),
  throat: (v, r) => (r.p2 < 0 ? ['warn', 'The throat sucks', `The pressure is ${n3(-r.p2)} kPa below that of the air. A small hole there would draw air or dirty water in. Injectors for chlorine use this on purpose.`]
    : v.D2 > 95 ? ['note', 'Hardly a throat', `The pressure drops by only ${n3(v.p1 - r.p2)} kPa. That is hard to read, so it would make a poor flow meter.`]
      : ['note', 'Faster water, less pressure', `The pressure falls from ${v.p1} to ${n3(r.p2)} kPa in the throat and mostly comes back behind it. The drop tells the flow.`]),
  submersible: (v, r) => (r.over <= 0 ? ['fail', 'The pump runs dry', `The water would have to fall to ${n3(r.level)} m, below the pump at ${v.d} m. It sucks air, overheats and burns within minutes. Hang it deeper or pump less.`]
    : r.over < 5 ? ['warn', 'The water is close to the pump', `Only ${n3(r.over)} m stand above it. In a dry summer the level falls more and the pump sucks air. Keep 5 m or more.`]
      : v.Q > 10 ? ['ok', 'The well gives the water', `At 16 hours of pumping a day it serves about ${people((v.Q * 2) / 3)} people. All wells within 300 m stand a little lower because of it.`]
        : ['ok', 'The well gives the water', `At 16 hours of pumping a day it serves about ${people((v.Q * 2) / 3)} people, and ${n3(r.over)} m of water stay above the pump.`]),
  artesian: (v, r) => (r.over > 30 ? ['warn', 'It flows with force', `The water pushes with ${n3(r.p)} kPa at the ground. The driller needs heavy mud, a grouted casing and a valve, or the well cannot be closed.`]
    : r.over > 0 ? ['ok', 'Water without a pump', `It would rise ${n3(r.over)} m above the ground. Grout the casing and fit a valve. If many wells are left open, the pressure falls and some stop flowing.`]
      : -r.over > 60 ? ['warn', 'A long lift', `The water stands ${n3(-r.over)} m down. A pump must hang below that, and the electricity costs more than the well in a few years.`]
        : ['note', 'This well needs a pump', `The water stands ${n3(-r.over)} m below the ground. Farther down the valley the same aquifer may flow by itself.`]),
  arrester: (v, r) => (r.peak > 1000 ? ['fail', 'The chamber is too small', `The pressure still climbs to ${n0(r.peak)} kPa, and common house pipe is made for 1,000. Give it more air, or slow the water with a wider pipe.`]
    : r.peak > 600 ? ['warn', 'Softer, but still a knock', `The peak is ${n0(r.peak)} kPa instead of ${n0(300 + r.bang)}. The pipe holds, but hoses and washers wear out sooner.`]
      : ['ok', 'No more banging', `The air holds the peak at ${n0(r.peak)} kPa. Without it the pipe would see ${n0(300 + r.bang)} kPa for a moment.`]),
  pressuretank: (v, r) => (r.starts > 40 ? ['fail', 'The pump burns out', `It starts ${n0(r.starts)} times an hour, far more than a small motor stands. The same happens when a tank has lost its air.`]
    : r.starts > 12 ? ['warn', 'Many starts', `The pump starts ${n0(r.starts)} times an hour. Check the limit of the motor maker: well pumps often allow far fewer. A larger tank helps.`]
      : ['ok', 'The pump can rest', `It starts ${n3(r.starts)} times an hour while water is used at this rate. Well pumps also have a limit for a whole day, given by the maker.`]),
  roofpressure: (v, r) => (r.top < 20 ? ['fail', 'Nothing but a drip upstairs', `The top tap has ${n3(r.top)} kPa while water runs. The heater will not light and the shower does not work.`]
    : r.low0 > 550 ? ['fail', 'Too much pressure downstairs', `The lowest tap has ${n0(r.low0)} kPa, above the usual limit of 550. Hoses burst and valves hammer. The lower floors need a regulator.`]
      : r.top < 55 ? ['warn', 'A weak shower upstairs', `The top tap has ${n3(r.top)} kPa, and even a plain faucet wants about 55. The floors below have more.`]
        : r.top < 103 ? ['note', 'Enough for a plain faucet', `The top tap has ${n3(r.top)} kPa while water runs. The plumbing code asks for at least 103 kPa (15 psi) after losses, or else a tank and booster pump (Section 607.1).`]
        : ['ok', 'Good pressure on every floor', `From ${n3(r.top)} kPa at the top to ${n0(r.low0)} kPa at the bottom, without a pump running.`]),
  ptrap: (v, r) => (r.a >= v.H ? ['fail', 'The trap is dry', `After ${v.days} days without use the water is gone, and the gas of the sewer comes into the room. Pour in a pail of water.`]
    : r.open && v.s > 0 ? ['fail', 'The trap is sucked empty', `The suction of ${v.s} mm is more than the ${n3(r.suck)} mm it can take. The basin gurgles and then the smell comes. The drain needs a vent.`]
      : r.open ? ['fail', 'Gas bubbles through the water', `A push of ${-v.s} mm forces its way through the trap, and it can hold ${n3(r.push)} mm. This happens near the foot of a stack without a relief vent.`]
        : r.left < 25 ? ['warn', 'A weak seal', `Only ${n3(r.left)} mm will be left. One more pull like the common 25 mm and the trap is open.`]
          : ['ok', 'The trap holds', `${n3(r.left)} mm of water stay in it. Vents are sized so that the pressure stays within about 25 mm either way.`]),
  strap: (v, r) => (v.vent ? ['note', 'The vent keeps the seal here', `All ${v.H} mm stay, but plumbing codes still forbid the S-trap, and a vent this close to the trap clogs. Use a P-trap with a vented arm.`]
    : r.left === 0 ? ['fail', 'The trap empties itself', `The hanging water pulls with up to ${v.h} mm, and the seal is ${v.H} mm. Each use of the basin opens the way for the smell and the insects.`]
      : r.left < v.H - 0.01 ? ['warn', 'Part of the seal is lost', `${n3(r.left)} mm of ${v.H} stay after each use. Drying and the pull of other fixtures take the rest.`]
        : ['ok', 'Nothing pulls on the trap', `Without a drop behind it the trap keeps its ${v.H} mm, but the pressure in the stack can still reach it.`]),
  stack: (v, r) => (r.r > 1 / 3 ? ['fail', 'The stack is overloaded', `Water takes ${n3(100 * r.r)}% of the pipe and closes the air core. Below, toilets bubble and spit. Above, the traps are sucked dry.`]
    : r.r > 7 / 24 ? ['warn', 'The air core starts to close', `Water takes ${n3(100 * r.r)}% of the pipe, and 7/24 or 29% is the usual limit. The pressure begins to swing.`]
      : ['ok', 'The air passes freely', `Water takes ${n3(100 * r.r)}% of the pipe. The traps stay quiet if the branches are vented and none joins close to the foot of the stack.`]),
  drainslope: (v, r) => (r.full ? ['fail', 'The pipe runs full', `It can carry ${n3(r.Qf)} L/s at this slope. The water backs up and comes out of the lowest floor drain.`]
    : r.V < 0.6 ? ['fail', 'The solids stay behind', `At ${n3(r.V)} m/s the water runs off and leaves the solids in the pipe. In weeks they become a clog.`]
      : r.y > 0.5 ? ['warn', 'More than half full', `The water is ${n3(100 * r.y)}% of the pipe deep. Little room is left for air, and the next flush can fill it.`]
        : v.S < 2 && v.D < 100 ? ['warn', 'A flat slope for a small pipe', `It cleans itself at this flow, but a smaller flush will not. Codes ask for 2% in pipes this small.`]
          : ['ok', 'The pipe cleans itself', `At ${n3(r.V)} m/s the solids move along, and air can pass above.${v.S < 2 ? ' Still, codes ask for 2%, and allow 1% only from 100 mm up and with approval.' : ''}`]),
  toilettank: (v, r) => (v.V > 6 ? ['warn', 'It uses a lot of water', `Five people who flush five times each send ${n0(25 * v.V)} L a day down this toilet. Modern bowls do the same work with 6 L or less.`]
    : r.ready > 90 ? ['warn', 'A long wait for the next flush', `The tank needs ${n0(r.ready)} s to fill. In a busy toilet the next person flushes a tank that is half full.`]
      : v.V < 4 ? ['note', 'A small flush', `${v.V.toFixed(1)} L are enough for a bowl made for it. In an old bowl the siphon does not start and people flush twice.`]
        : ['ok', 'A good flush', `${v.V.toFixed(1)} L clear the bowl in about ${n3(r.td)} s, and the tank is ready again after ${n0(r.ready)} s.`]),
  septic: (v, r) => (r.clear < 0.005 * v.V ? ['fail', 'The tank is full of sludge', 'Solids go straight through, clog the soil and come up in the yard or in the bathroom. It should have been emptied long ago.']
    : r.hours < 24 ? ['fail', 'The water does not rest', `It stays ${n3(r.hours)} hours, and the solids need about a day to sink. They leave with the water and clog the soil outside. ${v.yr > 0.05 && 24 * v.V >= 24 * r.day ? 'Empty the tank.' : 'The tank is too small.'}`]
      : v.yr >= r.half ? ['warn', 'Time to empty it', 'Sludge and scum fill half of the tank or more. Call the truck before the solids reach the outlet.']
        : v.yr > 5 ? ['warn', 'Have it checked', `By this estimate there is room for ${n3(r.half - v.yr)} more years. Do not trust the estimate alone: the rules of the Sanitation Code ask for a look inside at least once a year.`]
          : ['ok', 'The tank does its work', `The water rests for ${n3(r.hours)} hours. ${r.half > 5 ? 'Look into it at least once a year, and empty it when half is taken or when the scum comes near the outlet.' : `Half of the tank will be taken after ${n3(r.half)} years. Empty it by then.`}`]),
  liftpit: (v, r) => (r.over > 0.5 ? ['fail', 'The pit runs over', `Waste water comes out of the lowest toilets and floor drains. The pump lifts ${v.qp.toFixed(1)} L/s and ${v.qi.toFixed(1)} L/s come in.`]
    : r.te === null ? ['fail', 'The pump cannot keep up', `${v.qi.toFixed(1)} L/s come in and it lifts ${v.qp.toFixed(1)}. After the upper float the level keeps rising until the pit runs over.`]
      : r.starts > 12 ? ['warn', 'The pump starts too often', `It starts ${n3(r.starts)} times an hour, once every ${n3(60 / r.starts)} min. The motor has no time to cool. Set the floats farther apart.`]
        : r.te < 1 ? ['warn', 'The runs are too short', `The pump clears the pit in ${n3(60 * r.te)} s. A run of a minute or more is easier on the motor and flushes the pipe.`]
          : r.tf > 60 ? ['warn', 'The waste water gets old', `It waits up to ${n0(r.tf)} min. It starts to rot, smells and eats the concrete. Set the upper float lower.`]
            : ['ok', 'The pump keeps up', `The pump starts ${n3(r.starts)} times an hour and runs ${n3(r.te)} min each time.`]),
  drainfield: (v, r) => (r.h > 0.45 ? ['fail', 'The water comes up in the yard', `The trench would need ${n3(r.h)} m of standing water, more than its gravel can hold. It takes ${n0(r.need)} m in all, split into several trenches.`]
    : v.g < 1.2 ? ['fail', v.g < 0.6 ? 'Germs reach the ground water' : 'Too close to the ground water', `${v.g < 0.05 ? 'No soil is' : `Only ${v.g.toFixed(1)} m of soil are`} left above the ground water. The rules of the Sanitation Code ask for at least 1.2 m below the trench. ${v.g < 0.6 ? 'The water arrives there almost as it left the tank.' : 'In the wet season the ground water rises still more.'} Find a higher place or treat the water first.`]
      : r.h > 0 ? ['warn', 'The trench is too short', `Water stands ${n3(r.h)} m deep all the time. The soil clogs faster, and in a few years it comes up. Give it ${n0(r.need)} m.`]
        : r.wet > 0.85 ? ['warn', 'Just enough, nothing in reserve', `${n0(100 * r.wet)}% of the bottom is in use from the first day. The soil takes less as the years pass, so make the trench longer.`]
          : ['ok', 'The soil does the cleaning', `${n0(100 * r.wet)}% of the bottom is in use, and the water passes ${v.g.toFixed(1)} m of soil before it meets the ground water.`]),
  backflow: (v, r) => (r.air ? ['ok', 'The breaker saves the main', 'Air comes in at the faucet and the siphon breaks. The dirty water stays in the pail.']
    : r.Q < 0 ? ['fail', 'Dirty water enters the main', `${n3(-r.Q)} L a minute go from the pail into the pipe. The neighbors may drink it when the pressure comes back.`]
      : v.b ? ['ok', 'Protected', 'Clean water runs out. If the main fails, the vacuum breaker lets in air and nothing comes back.']
        : r.H < 2 ? ['warn', 'Close to turning back', `The pressure only has to fall by ${n3(v.p - r.hold)} kPa more. One fire truck down the street is enough.`]
          : ['warn', 'It runs, but nothing protects it', `All is well while the main has pressure. Below ${n3(r.hold)} kPa the pail would empty into it. Fit a vacuum breaker.`]),
  greasetrap: (v, r) => (r.part < 0.5 ? ['fail', 'Most drops of this size go through', `Only ${n3(100 * r.part)}% of these drops are caught. The rest hardens in the building drain. Use a longer tank or less flow.`]
    : r.part < 0.95 ? ['warn', 'Part of the grease escapes', `${n3(100 - 100 * r.part)}% of these drops leave with the water. Smaller drops do worse. The pipe behind will need cleaning.`]
      : v.T > 45 ? ['warn', 'The water is too hot', 'The drops reach the top, but water this hot melts the layer that has already formed and carries grease along. Let it cool first.']
        : ['ok', 'The trap catches these drops', `All drops from ${n3(r.dmin)} µm up reach the top in the ${n3(r.stay)} min that the water stays.`]),
  heater: (v, r) => (r.lost > 0 ? ['fail', v.C ? 'The expansion tank is too small' : 'The relief valve opens', `${n3(r.lost)} L go out through the valve at each heating. If the valve were stuck, the heater could burst. ${v.C ? 'Give it' : 'Fit an expansion tank of'} ${n3(r.need)} L.`]
    : r.p > 550 ? ['warn', 'High pressure at each heating', `The gauge climbs from ${v.p0} to ${n0(r.p)} kPa. About 550 kPa is a common limit for faucets. Use a larger tank${v.p0 > 400 ? ' and a pressure regulator' : ''}.`]
      : v.T > 60 ? ['warn', 'The water can scald', `At ${v.T} °C skin burns in a few seconds or less. The pressure is fine, but a mixing valve is needed before the taps.`]
        : v.T < 50 ? ['note', 'Lukewarm water', `The pressure is fine at ${n0(r.p)} kPa. For long storage, 60 °C is the usual advice, since Legionella bacteria can grow in water below about 50 °C.${v.T >= 49 ? ' It can already scald, so fit a mixing valve before the taps.' : ''}`]
          : ['ok', 'The tank takes the growth', `The gauge moves only from ${v.p0} to ${n0(r.p)} kPa, and the relief valve stays shut.${v.T >= 49 ? ' Fit a mixing valve before the taps: water this hot can scald.' : ''}`]),
  downspout: (v, r) => (r.h > v.G ? ['fail', 'The gutter runs over', `The outlet can take ${n3(r.Qmax)} L/s and ${n3(r.Q)} L/s come in. The rest falls on the wall and into the ceiling. Use a wider outlet or a second one.`]
    : r.Q > r.Qmax / 2 ? ['warn', 'Little room for leaves', `The water is ${n3(r.h)} mm deep in a gutter of ${v.G} mm. Leaves over half of the outlet, or rain above ${n0(r.imax)} mm/h, make it run over.`]
      : ['ok', 'The gutter keeps up', `It would take rain of ${n0(r.imax)} mm/h to fill it. Ten minutes of this rain give ${n3((v.i * v.A) / 6000)} m³ for the tank.`]),
  flatroof: (v, r) => (r.y > 295 ? ['fail', 'The roof is a swimming pool', `The water has reached the top of the parapet and weighs ${n3(r.load)} kPa. Many roofs are made for about 1 kPa of live load, so this one may come down.`]
    : r.load > 1 ? ['fail', 'More than many roofs are made for', `The water weighs ${n3(r.load)} kPa, ${n0(r.load * v.A * 0.102)} tons in all. Many roofs are made for about 1 kPa of live load.`]
      : r.load > 0.6 ? ['warn', 'The load is building up', `${n0(r.y)} mm of water weigh ${n3(r.load)} kPa, ${n0(r.load * v.A * 0.102)} tons in all. A real roof sags and lets still more water gather.`]
        : r.scupper > 0.05 ? ['warn', 'The scupper is working', `It takes ${n3(r.scupper)} L/s, so the drain does not keep up. The roof is safe for now. Clean the drain when the rain stops.`]
          : ['ok', 'The roof stays light', `Only ${n3(r.y)} mm of water stand on it, ${n3(r.load)} kPa.`]),
  wellplume: (v, r) => (r.days < 20 ? ['fail', 'The well is not safe to drink', `The water needs only ${n3(r.days)} days, and many germs are alive when they arrive. Boil the water, and move the well or the tank.`]
    : r.days < 50 ? ['warn', 'The well is too close', `The water needs ${n3(r.days)} days, less than the 50 that are taken as safe. A flood or a hard-working pump shortens it further.`]
      : v.x < 25 ? ['warn', 'Slow soil, but too near', `The water needs ${n0(r.days)} days, but the usual rule asks for 25 m. A crack or an old root can open a shortcut.`]
        : r.days < 60 ? ['warn', 'Barely far enough', `The water needs ${n0(r.days)} days, only just more than the 50 taken as safe. A flood or a hard-working pump uses up that margin.`]
          : ['ok', 'Most germs die on the way', `The water needs ${n0(r.days)} days to the well, more than the 50 taken as safe. Still have the well tested, also for nitrate.`]),
  fixtures: (v, r) => (r.on.filter(Boolean).length > r.m ? ['warn', 'More than planned, for a moment', `${r.on.filter(Boolean).length} run and the pipe is made for ${r.m}. The flow weakens a little for some seconds. The rule allows this 1% of the time.`]
    : r.m >= 0.7 * v.n ? ['note', 'Nearly all of them count', `The pipe must feed ${r.m} of ${v.n} faucets. With few fixtures, or in a rush, chance gives little saving.`]
      : ['ok', 'A smaller pipe is enough', `It is made for ${n3(r.design)} L/s instead of ${n3(r.every)}, and that covers 99% of the time.`]),
  // Building parts and site scenes
  oneway: (v, r) => (r.gap === null ? ['fail', 'The slab is too thin', 'So much steel would be needed that the concrete crushes first. Make it thicker or put the beams closer.']
    : v.h < r.least ? ['warn', 'Strong enough, but it may sag', `The code asks for ${n0(r.least)} mm unless the sag is computed. A thin floor bounces, and tiles and walls on it crack.`]
      : r.gap < 100 ? ['warn', 'The bars are crowded', `Bars every ${n0(r.gap)} mm leave little room for the gravel. A thicker slab or larger bars would be easier to pour.`]
        : ['ok', 'The floor holds', `Bars of 12 mm every ${n0(r.gap)} mm at the top over the beams, and every ${n0(r.gapMid)} mm at the bottom.`]),
  twoway: (v, r) => (v.h < 0.75 * r.least ? ['fail', 'Far too thin for this panel', `It needs about ${n0(r.least)} mm to stay stiff. This floor would sag in the middle and shake when people walk.`]
    : v.h < r.least ? ['warn', 'Thinner than the code asks', `The least is ${n0(r.least)} mm unless the sag is computed. Expect cracked tiles and doors that jam.`]
      : r.ratio >= 2 ? ['note', 'It works as a one-way slab', `The panel is ${n3(r.ratio)} times as long as wide. Main bars go the short way, and the long way gets only the least steel.`]
        : ['ok', 'The floor holds its shape', `${v.h} mm is enough for stiffness. The bars of the short way go in the outer layer.`]),
  floorbeam: (v, r) => (r.n === null ? ['fail', 'Tension steel alone is not enough', `The moment is ${n0(r.Mn)} kN·m and this beam takes ${n0(r.top)}. Make it deeper, or add steel in the pressed side.`]
    : v.h < r.least ? ['warn', 'Strong enough, but it may sag', `The code asks for a depth of ${n0(r.least)} mm unless the sag is computed. Partitions on this beam would crack.`]
      : r.n > 8 ? ['warn', 'Too many bars for this width', `${r.n} bars of 20 mm need more than two layers in a beam 300 mm wide. Use larger bars or a deeper beam.`]
        : ['ok', 'The beam holds the floor', `${r.n} bars of 20 mm at the top beside the columns and ${r.low} at the bottom at midspan.${r.n > 4 ? ' The top bars need two layers, which makes d a little smaller.' : ''}`]),
  doubly: (v, r) => (r.share > 0.06 ? ['fail', 'This beam cannot be built', `Steel would fill ${n3(100 * r.share)}% of the section, and concrete could not flow between the bars. Make the beam deeper or wider.`]
    : r.share > 0.03 ? ['warn', 'Crowded with steel', `Steel fills ${n3(100 * r.share)}% of the section. It can be done with care, but a deeper beam is cheaper.`]
      : r.Ap > 0 ? ['ok', 'Doubly reinforced', `${n0(r.Ap)} mm² at the top help the concrete to push. They also make the beam sag less over the years.`]
        : ['ok', 'Singly reinforced is enough', `The beam uses ${n0((100 * v.Mu) / r.alone)}% of what tension steel alone can give at this size.`]),
  bldgcolumn: (v, r) => (r.used > 1 ? ['fail', 'The column is overloaded', `It is loaded to ${n0(100 * r.used)}% of its design strength. One inner column that fails can bring down all the floors above it.`]
    : r.used > 0.6 ? ['warn', 'Little is left for an earthquake', `${n0(100 * r.used)}% is used by weight alone. An earthquake bends the column as well, so designers want more in hand.`]
      : ['ok', 'The column carries the building', `${n0(100 * r.used)}% is used by weight. The rest is there for the bending in an earthquake.`]),
  flatplate: (v, r) => (r.used > 1 ? ['fail', 'The column punches through', 'The slab drops around the column with little warning, and its weight can break the floor below. Whole buildings have come down this way.']
    : v.h < r.least ? ['warn', 'It holds, but it is too thin', `An inner panel needs ${n0(r.least)} mm unless the sag is computed. The middle of the panel would hang down.`]
      : r.used > 0.7 ? ['warn', 'Little to spare', `${n0(100 * r.used)}% is used before the moment between slab and column is counted. A drop panel or shear studs would help.`]
        : ['ok', 'The slab stays on its column', `${n0(100 * r.used)}% is used. Bottom bars must still pass through the column, to catch the slab if it ever punches.`]),
  stair: (v, r) => (r.gap === null ? ['fail', 'The slab is too thin', 'It would need more steel than the concrete can work with. Make the slab thicker or put a beam at mid height.']
    : v.R > 200 || v.T < 250 ? ['fail', v.R > 200 ? 'Too steep for a building' : 'The treads are too narrow', `The National Building Code allows risers up to 200 mm and treads from 250 mm. People fall on stairs like this, mostly on the way down.`]
      : v.t < r.least ? ['warn', 'The flight may shake', `The slab should be ${n0(r.least)} mm for this span unless the sag is computed.`]
        : r.comfort < 580 || r.comfort > 670 ? ['warn', 'It does not fit the human step', `Two risers and a tread make ${n0(r.comfort)} mm. Between 600 and 650 people walk without thinking.`]
          : ['ok', 'Safe and easy to climb', `12 mm bars every ${n0(r.gap)} mm along the bottom, and ${v.n + 1} equal risers of ${v.R} mm.`]),
  steelbeam: (v, r) => (r.used > 1 ? ['fail', 'The beam bends for good', `The moment is ${n0(100 * r.used)}% of what it can take. The steel yields at midspan and the floor hangs down.`]
    : r.sag > r.allow ? ['fail', 'Strong, but it sags too much', `It goes down ${n3(r.sag)} mm under people and the limit is ${n3(r.allow)}. Ceilings crack and the floor feels like a trampoline. Take a deeper beam.`]
      : r.used > 0.9 || r.sag > 0.9 * r.allow ? ['warn', 'Just enough', 'It passes, with little left for a heavier machine or a new wall. The next deeper beam often weighs hardly more.']
        : ['ok', 'The floor is firm', `${n0(100 * r.used)}% of the strength and ${n0((100 * r.sag) / r.allow)}% of the allowed sag are used. The end connections need their own check.`]),
  weld: (v, r) => (r.used > 1 ? ['fail', 'The weld tears open', `It starts at a corner beside the load and runs along the weld like a zipper. The weld could hold ${n0(r.most)} kN at this place.`]
    : r.used > 0.85 ? ['warn', 'Little to spare', `${n0(100 * r.used)}% is used. A weld with a short gap or a thin spot would already be too weak.`]
      : ['ok', 'The weld holds', `${n0(100 * r.used)}% is used. It could take ${n0(r.most)} kN at this place. Thick plates may need a larger leg than the load alone asks for.`]),
  girder: (v, r) => {
    const low = Math.min(r.b1, r.t1); const high = Math.max(r.b1, r.t1); const top = r.t1 < r.b1;
    if (high > 18) return ['fail', 'Pressed too hard in the yard', `The young concrete is pressed with ${n3(high)} MPa and about 18 is allowed. Pull less, or wait until the concrete is stronger.`];
    if (low < -3.4) return ['fail', 'It cracks in the yard', `The ${top ? 'top' : 'bottom'} is pulled with ${n3(-low)} MPa before it ever leaves for the bridge. ${top ? 'Raise the strands, or pull less.' : 'Its own weight is enough to crack it: pull more, or lower the strands.'}`];
    const later = girder(r.t2, r.b2); if (later[0] === 'fail') return later;
    if (low < -1.37) return ['warn', 'It needs bars in the yard', `The ${top ? 'top' : 'bottom'} is pulled with ${n3(-low)} MPa at midspan. Above about 1.4 the code asks for bonded bars to take this tension.`];
    return later[0] === 'ok' ? ['ok', 'It passes in the yard and under traffic', 'Nothing is pulled hard enough to crack, on the day the strands are cut or years later with trucks on the deck.'] : later;
  },
  roof: (v, r) => (r.used > 1 ? ['fail', 'The roof flies off', `Each screw is pulled with ${n3(r.pull)} kN and lets go at 1.2. The sheet flaps, tears, and becomes a blade in the street. Rain ruins the house.`]
    : r.used > 0.75 ? ['warn', 'It hangs on by little', `The screws let go at ${n0(r.limit)} km/h. Rust or a loose purlin brings that closer. Put the screws nearer to each other.`]
      : r.up <= 0 ? ['ok', 'The sheet stays by its own weight', 'The wind is too weak to lift it here.']
        : ['ok', 'The roof stays on', `The screws would let go at ${n0(r.limit)} km/h. ${v.zone === 1 ? 'Now check the edges and the corners, where the wind pulls harder.' : 'The purlins and the frame must be tied down as well.'}`]),
  canal: (v, r) => (r.over > 0 ? ['fail', 'The street is flooded', `${n3(r.over)} m³/s do not fit. In ten minutes that is ${n0(r.over * 600)} m³ of dirty water on the road and in the houses.`]
    : r.y > 0.85 * v.H ? ['warn', 'Almost to the brim', `Only ${n0(1000 * (v.H - r.y))} mm are left. One plastic bag in a culvert is enough to send the water over.`]
      : r.v > 4 ? ['warn', 'Very fast water', `At ${n3(r.v)} m/s the water wears the lining and can sweep a person away. Cover the canal.`]
        : r.v < 0.6 ? ['warn', 'So slow that mud settles', `At ${n3(r.v)} m/s sand and mud stay on the bed, and the canal loses its depth in a few rains.`]
          : ['ok', 'The canal takes the rain', `${n0(1000 * (v.H - r.y))} mm are free above the water.`]),
  clay: (v, r) => (r.lift ? ['fail', 'The building floats up', `The water pushes with ${n3(r.uplift)} kPa and the building weighs ${n3(r.q)}. Keep pumping until enough floors are built, or tie it down with piles.`]
    : r.uplift > r.q / 1.1 ? ['warn', 'It almost floats', `The water pushes with ${n3(r.uplift)} kPa and the building weighs ${n3(r.q)}. Designers want at least 10% to spare.`]
    : r.S > 200 ? ['fail', 'It sinks too much', `${n0(r.S)} mm is more than pipes, stairs and walls can follow. Use piles down to firm ground, or a deeper basement.`]
      : r.S > 65 ? ['warn', 'It will settle, and may lean', `${n0(r.S)} mm in the coming years. It is seldom even, and a lean cracks the walls. A raft on clay is often held to about 65 to 100 mm.`]
        : r.net < 0 ? ['ok', 'Lighter than the soil that was there', `The basement takes away ${n3(-r.net)} kPa more than the building brings. The clay may even swell a little during the digging.`]
          : ['ok', 'The building stays level', `${n0(r.S)} mm is little for a building on a raft.`]),
  pour: (v, r) => (r.gap > 60 ? ['fail', 'Cold joints in the slab', `The crew waits ${n0(r.gap)} min for each truck. On a hot day the edge has set by then, and the slab leaks and is weak there.`]
    : r.gap > 25 ? ['warn', 'Long waits between trucks', `${n0(r.gap)} min each time. Shade the edge, vibrate the new concrete into the old, or call one more truck.`]
      : r.T > 10 ? ['warn', 'A very long day', `The pour takes ${n3(r.T)} h. Plan two crews and lights, or stop at a proper construction joint.`]
        : r.gap > 0.01 ? ['ok', 'Short waits only', `The pump rests ${n3(r.gap)} min between trucks. Fresh concrete still joins with the last load.`]
          : v.N > r.need ? ['note', 'More trucks than the pump can empty', `${r.need} are enough. The others queue with concrete that grows old: the usual limit is 90 minutes from mixing.`]
            : ['ok', 'The pump never waits', `${v.N === 1 ? 'One truck keeps' : `${v.N} trucks keep`} it busy for ${n3(r.T)} h.`]),
  height: (v, r) => (r.off > 100 ? ['warn', 'Not good enough for a survey', `The height may be off by ${n0(r.off)} mm. Read the angle more carefully${v.a > 45 ? ', or stand farther back so that the line is flatter' : ', or repeat it and take the mean'}.`]
    : v.a > 45 ? ['warn', 'Too close to the building', 'The line is steep, so each small error of the angle counts double or more, and the telescope is hard to look through.']
      : ['ok', 'A good sight', `The height is known within ${n0(r.off)} mm for this error of the angle. A second sight from another place would prove it.`]),
};
