// The order of the Live Figures page: subject, topic, subtopic, figures. Every figure of js/live/figures.js is here exactly once,
// under its own subject (Stage 2 checks it). The board topic in the definition is another matter: it only leads to the practice problems.
//   [topic, [[subtopic, 'id id id'], ...]]
const TREE = {
  PSAD: [
    ['Reinforced concrete', [
      ['One-way slabs and stairs', 'oneway stair'],
      ['Two-way and flat slabs', 'twoway flatplate'],
      ['Beams, singly reinforced', 'floorbeam section'],
      ['Beams, doubly reinforced', 'doubly'],
      ['Shear in beams', 'stirrups'],
      ['Columns', 'bldgcolumn interaction'],
      ['Footings and pile caps', 'footing corner sign plan piles'],
    ]],
    ['Steel and timber', [
      ['I beams', 'steelbeam'],
      ['Columns', 'column'],
      ['Bolts', 'bolts'],
      ['Welds', 'weld'],
      ['Timber joints', 'grain'],
    ]],
    ['Prestressed concrete', [
      ['Stresses in the girder', 'girder prestress'],
      ['Shape of the tendon', 'tendon'],
    ]],
    ['Mechanics of materials', [
      ['Torsion', 'torsion twist'],
      ['Bending', 'bend tee curved hook track'],
      ['Stress and strain', 'mohr gauge platehole rods heat thick'],
      ['Springs', 'coil leaves'],
      ['Buckling and bracing', 'brace springpost'],
    ]],
    ['Theory of structures', [
      ['Beams', 'beam overhang cantilever'],
      ['Continuous and propped beams', 'two-span spans shore joints kingpost cross'],
      ['Moving loads', 'truck influence truss'],
      ['Cables and arches', 'cable arch'],
      ['Frames', 'frame portal hinge'],
    ]],
    ['Statics and dynamics', [
      ['Equilibrium', 'guy ring ladder steps tongs bin'],
      ['Tipping', 'tower forklift crate'],
      ['Friction', 'wedge rope brake'],
      ['Motion and machines', 'haul slide lift hill crank chainhoist'],
    ]],
    ['Wind and earthquake', [
      ['Wind', 'roof tank'],
      ['Earthquake', 'floors sway drift'],
    ]],
  ],
  MSTE: [
    ['Surveying', [
      ['Heights and mapping', 'height level drone'],
      ['Lots and earthwork', 'lot ownlot'],
    ]],
    ['Highways', [
      ['Horizontal curves', 'curve tree bank'],
      ['Vertical curves', 'sag uneven lights'],
      ['Stopping and pavement', 'stopping skid overload'],
    ]],
    ['Transportation', [
      ['Traffic and signals', 'traffic queue wave circle'],
      ['Choice of route', 'roads fare train'],
    ]],
    ['Construction', [
      ['On the site', 'pour crane'],
      ['Schedule and budget', 'path risk orders'],
      ['Safety', 'fall lifeline lamp'],
    ]],
    ['Economics', [
      ['Loans and value', 'loan book'],
      ['Costs and prices', 'costs price'],
    ]],
    ['Mathematics', [
      ['Slopes and rates', 'tangent camera winch'],
      ['Largest and smallest', 'box prop plot darkest'],
      ['Areas and sums', 'integral bounce'],
      ['Differential equations', 'fin oxygen basins shake instep'],
      ['Numerical methods', 'newton chord spline eigen'],
    ]],
    ['Statistics', [
      ['Probability', 'normal sample blocks'],
      ['Data and tests', 'fit ttest'],
    ]],
    ['Physics', [
      ['Motion', 'projectile swing carts boat pulley platform'],
      ['Sound and light', 'horn lens dive'],
    ]],
  ],
  HGE: [
    ['Fluids at rest', [
      ['Gates', 'gate tipgate sector lock'],
      ['Dams', 'dam archdam'],
      ['Pressure', 'jack plug bell'],
      ['Tanks that move', 'spin swungbucket spill'],
    ]],
    ['Buoyancy', [
      ['Floating bodies', 'hull tilt barge post buoy'],
      ['Sinking and uplift', 'caisson sunk'],
    ]],
    ['Pipes and pumps', [
      ['Flow in pipes', 'pipe siphon reservoirs'],
      ['Surge and hammer', 'surge hammer'],
      ['Pumps', 'pump twopumps'],
      ['Jets and whirls', 'jet flap whirl'],
    ]],
    ['Canals and rivers', [
      ['Canals and sewers', 'canal channel sewer bendflow'],
      ['Rivers', 'flood narrows'],
      ['Energy, jumps and weirs', 'energy jump sluice notch'],
    ]],
    ['Water supply and wells', [
      ['Town and house', 'town night rain'],
      ['Wells and ground water', 'well pair coast ditch'],
    ]],
    ['Soil', [
      ['Properties and compaction', 'phase jar compaction'],
      ['Stresses in the ground', 'stress bulb wheel'],
      ['Strength', 'strength'],
      ['Seepage', 'seepage creep'],
    ]],
    ['Foundations', [
      ['Bearing and piles', 'bearing cranepad pushed'],
      ['Settlement', 'clay consolidation drains stones'],
    ]],
    ['Walls and slopes', [
      ['Retaining walls', 'wall stability gabion strips quake'],
      ['Deep cuts', 'cut slurry'],
      ['Slopes', 'slope rock wet seam slip'],
    ]],
  ],
  Plumbing: [
    ['Water supply', [
      ['Tanks and pressure', 'daytanks roofpressure pressuretank fixtures'],
      ['Wells and pumps', 'suctionlift submersible artesian wellplume'],
      ['Inside the pipes', 'throat arrester backflow heater'],
    ]],
    ['Drainage', [
      ['Fixtures and traps', 'toilettank ptrap strap'],
      ['Stacks and drains', 'stack drainslope'],
      ['Treatment on the lot', 'greasetrap liftpit septic drainfield'],
    ]],
    ['Roof drainage', [
      ['Gutters and roof decks', 'downspout flatroof'],
    ]],
  ],
};

// { subject: [{ name, parts: [{ name, ids }], ids }] }
export const LIVE_GROUPS = Object.fromEntries(Object.entries(TREE).map(([subject, topics]) => [subject, topics.map(([name, parts]) => {
  const list = parts.map(([part, ids]) => ({ name: part, ids: ids.split(' ') }));
  return { name, parts: list, ids: list.flatMap((p) => p.ids) };
})]));

// Where a figure sits: { subject, topic, part }, the names on its path.
const PLACES = new Map(Object.entries(LIVE_GROUPS).flatMap(([subject, topics]) => topics.flatMap((t) => t.parts.flatMap((p) => p.ids.map((id) => [id, { subject, topic: t.name, part: p.name }])))));
export const placeOf = (id) => PLACES.get(id);
