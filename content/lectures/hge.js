// HGE lectures, one per PRC topic. Format as in psad.js.
export const HGE_LECTURES = {
  'hge.fluid-properties': {
    idea: [
      'A fluid cannot resist shear at rest; it flows. How much it resists while moving is its viscosity, which links the shear stress to how fast the velocity changes across the flow.',
      'Liquids are close to incompressible, but not fully. Surface tension matters only at small sizes, such as thin tubes and droplets.',
    ],
    formulas: [
      ['Weight and density', 'γ = ρg, SG = ρ/ρ_{water}', 'for water, ρ = 1000 kg/m³ and γ = 9.81 kN/m³'],
      ['Newton’s law of viscosity', 'τ = μ·V/y', 'thin film of thickness y between a moving and a fixed surface'],
      ['Kinematic viscosity', 'ν = μ/ρ', 'm²/s'],
      ['Capillary rise', 'h = 4σ cos θ/(γd)', 'd is the tube diameter; negative (a fall) when θ exceeds 90°'],
      ['Pressure inside a droplet', 'p = 4σ/d', 'a soap bubble has two surfaces, so 8σ/d'],
      ['Bulk modulus', 'E_{B} = −Δp/(ΔV/V)', ''],
      ['Ideal gas', 'ρ = p/(RT)', 'absolute pressure and temperature in kelvin'],
    ],
    watch: [
      'In a problem with fluid on both sides of a plate, add the shear on both faces.',
      'Keep dynamic viscosity (Pa·s) and kinematic viscosity (m²/s) apart. 1 poise is 0.1 Pa·s.',
    ],
  },
  'hge.hydrostatics': {
    idea: [
      'In a fluid at rest, pressure depends only on depth and acts at a right angle to every surface. In a manometer, add pressure going down and subtract it going up.',
      'The force on a flat surface is the pressure at its centroid times its area. It acts below the centroid, because the pressure grows with depth.',
    ],
    formulas: [
      ['Pressure at a depth', 'p = γh', 'gauge pressure; add atmospheric pressure for absolute'],
      ['Force on a plane surface', 'F = γh̄A', 'h̄ is the vertical depth of the centroid'],
      ['Position of the force', 'e = I_{g}/(Aȳ)', 'below the centroid along the plane; ȳ is measured along the plane from the surface'],
      ['Curved surface', 'F_{H} = γh̄A_{projected}, F_{V} = γ × volume above', 'the volume may be imaginary, with the force upward'],
      ['Dam, factors of safety', 'FS_{sliding} = μR_{y}/P, FS_{overturning} = RM/OM', 'include uplift when it is given'],
      ['Dam, position of the resultant', 'x̄ = (RM − OM)/R_{y}', 'from the toe; e = B/2 − x̄'],
    ],
    watch: [
      'For a tilted plane, h̄ is vertical but ȳ is along the slope. They are equal only when the plane is vertical.',
      'For a gate, take moments about the hinge so that the hinge reaction drops out.',
    ],
  },
  'hge.fluid-flow': {
    idea: [
      'Two ideas carry most problems: what flows in must flow out, and the total head falls along the flow by the amount that is lost. Choose two points where most quantities are known, such as a reservoir surface or an open jet.',
      'In an open channel the surface is free, so gravity drives the flow, and the bed slope balances the friction when the depth stays constant.',
    ],
    formulas: [
      ['Continuity', 'Q = A_{1}V_{1} = A_{2}V_{2}', ''],
      ['Energy equation', 'p_{1}/γ + V_{1}²/(2g) + z_{1} + H_{pump} = p_{2}/γ + V_{2}²/(2g) + z_{2} + H_{turbine} + h_{L}', ''],
      ['Darcy-Weisbach', 'h_{f} = fLV²/(2gD) = 0.0826fLQ²/D⁵', 'the second form in SI units'],
      ['Reynolds number', 'Re = VD/ν', 'laminar in a pipe below about 2000, and then f = 64/Re'],
      ['Orifice', 'Q = CA√(2gH)', ''],
      ['Weirs', 'Q = 1.84LH^{3/2} (rectangular), Q = 1.4H^{5/2} (90° V-notch)', 'Francis, no end contractions; SI units'],
      ['Manning', 'V = R^{2/3}S^{1/2}/n', 'R = A/P'],
      ['Critical depth, rectangular channel', 'y_{c} = (q²/g)^{1/3}', 'q is the flow per metre of width; E_{min} = 1.5y_{c}'],
    ],
    watch: [
      'Pipes in series share the same flow and add their head losses. Pipes in parallel share the same head loss and add their flows.',
      'The best rectangular channel is twice as wide as it is deep, which makes R half the depth.',
    ],
  },
  'hge.buoyancy-and-flotation': {
    idea: [
      'A fluid pushes up on a body with a force equal to the weight of the fluid displaced, acting at the centroid of the displaced volume. A floating body settles until this equals its own weight.',
      'When a floating body tilts, the centre of buoyancy moves. If the metacentre is above the centre of gravity, the body rights itself.',
    ],
    formulas: [
      ['Buoyant force', 'BF = γ_{fluid}V_{displaced}', ''],
      ['Floating prism', 'draft = height × SG_{body}/SG_{liquid}', 'uniform upright body'],
      ['Distance to the metacentre', 'MB_{o} = I/V_{displaced}', 'I of the waterline area about the axis of tilt'],
      ['Rectangular barge', 'MB_{o} = B²/(12D)', 'small tilt; B is the beam and D the draft'],
      ['Metacentric height', 'MG = MB_{o} − GB_{o}', 'when G is above B_{o}; stable when positive'],
      ['Righting moment', 'RM = W·MG·sin θ', ''],
    ],
    watch: [
      'Use the smaller I of the waterline area: rolling is the critical direction.',
      'For a body held down by an anchor, count the buoyancy on the anchor as well.',
    ],
  },
  'hge.relative-equilibrium-of-liquids': {
    idea: [
      'When a container moves with steady acceleration or rotation, the liquid settles and moves with it as if solid. There is no shear, so hydrostatics still works with the acceleration added to gravity.',
      'The free surface tilts under linear acceleration and becomes a paraboloid under rotation. The volume of liquid stays the same unless some spills.',
    ],
    formulas: [
      ['Horizontal acceleration', 'tan θ = a/g', 'θ is the slope of the surface'],
      ['Vertical acceleration', 'p = γh(1 ± a/g)', 'plus when accelerating upward'],
      ['Rotation about a vertical axis', 'y = ω²r²/(2g)', 'height of the surface above the vertex at radius r'],
      ['Speed conversion', 'ω = 2πN/60', 'N in rpm'],
      ['Paraboloid', 'volume = πr²h/2', 'half of the cylinder around it'],
    ],
    watch: [
      'In an open cylinder that does not spill, the liquid rises at the wall by as much as it drops at the centre, as long as the bottom stays covered. If the centre runs dry, use the volume of liquid instead.',
      'Compare the rise with the freeboard first. If it is more, liquid spills and the original level no longer applies.',
    ],
  },
  'hge.hydrodynamics': {
    idea: [
      'A jet pushes on whatever changes its velocity. The force equals the mass flow times the change in velocity, worked out in each direction separately.',
      'When the vane itself moves, only the relative velocity counts. A pump adds head to the flow and a turbine takes it away.',
    ],
    formulas: [
      ['Momentum principle', 'ΣF = ρQ(V_{out} − V_{in})', 'force on the fluid, in each direction; the force on the vane is opposite'],
      ['Jet on a fixed flat plate', 'F = ρAV²', 'plate at a right angle to the jet'],
      ['Flat plate moving away at u', 'F = ρA(V − u)²', 'single plate'],
      ['Fixed vane that turns the jet by θ', 'F_{x} = ρQV(1 − cos θ), F_{y} = ρQV sin θ', 'no friction'],
      ['Water power', 'P = γQH', 'kW with γ in kN/m³'],
      ['Pump and turbine efficiency', 'pump: γQH/P_{input}, turbine: P_{output}/(γQH)', ''],
      ['Froude model law', 'V_{r} = √L_{r}, Q_{r} = L_{r}^{5/2}', 'for flow with a free surface'],
    ],
    watch: [
      'In a pipe bend, add the pressure forces at both ends to the momentum terms.',
      'For a series of vanes on a wheel, the whole jet does work: use a mass flow of ρAV instead of ρA(V − u).',
    ],
  },
  'hge.water-supply': {
    idea: [
      'A water system is sized for the people it will serve at the end of its design life. Forecast the population, multiply by the use per person, then apply peak factors to suit the part being designed.',
      'Sources and treatment follow the maximum day, while the distribution network must also carry the peak hour or the maximum day plus fire flow. Storage covers the difference.',
    ],
    formulas: [
      ['Arithmetic growth', 'P = P_{0} + kn', 'k is the increase per year'],
      ['Geometric growth', 'P = P_{0}(1 + r)^{n}', 'r is the yearly rate'],
      ['Average day demand', 'Q = population × use per person', 'add an allowance for water that is not billed when one is given'],
      ['Peak demand', 'Q_{peak} = factor × Q_{average}', ''],
      ['Unconfined well', 'Q = πK(h_{2}² − h_{1}²)/ln(r_{2}/r_{1})', 'heads measured from the impervious layer'],
      ['Confined well', 'Q = 2πKb(h_{2} − h_{1})/ln(r_{2}/r_{1})', 'b is the thickness of the aquifer'],
      ['Hazen-Williams', 'h_{f} = 10.67LQ^{1.85}/(C^{1.85}D^{4.87})', 'SI units'],
    ],
    watch: [
      'Litres per day to cubic metres per second: divide by 86.4 million.',
      'Count the years of growth from the census date, not from today.',
    ],
  },
  'hge.soil-properties': {
    idea: [
      'Soil is made of solids, water and air. Draw the phase diagram, set one volume or weight equal to a convenient value, and fill in the rest from the definitions.',
      'Index properties tell how a soil will behave: water contents mark where a clay changes from solid to plastic to liquid, and grain sizes describe sands and gravels.',
    ],
    formulas: [
      ['Void ratio and porosity', 'e = V_{v}/V_{s}, n = e/(1 + e)', ''],
      ['Key relation', 'Se = wG_{s}', 'S and w as decimals'],
      ['Moist unit weight', 'γ = G_{s}γ_{w}(1 + w)/(1 + e)', ''],
      ['Dry and saturated', 'γ_{d} = G_{s}γ_{w}/(1 + e), γ_{sat} = (G_{s} + e)γ_{w}/(1 + e)', 'also γ_{d} = γ/(1 + w)'],
      ['Plasticity and liquidity index', 'PI = LL − PL, LI = (w − PL)/PI', ''],
      ['Uniformity and curvature', 'C_{u} = D_{60}/D_{10}, C_{c} = D_{30}²/(D_{60}D_{10})', ''],
      ['Relative density', 'D_{r} = (e_{max} − e)/(e_{max} − e_{min})', ''],
    ],
    watch: [
      'Water content is based on the weight of the solids, so it can exceed 100%.',
      'When a soil is compacted or saturated, the solids stay the same. Tie the two states together through them.',
    ],
  },
  'hge.soils-classification': {
    idea: [
      'Classification gives a soil a short symbol that engineers read the same way. Both common systems use the grain sizes and the Atterberg limits; they differ in where they draw the lines.',
      'In the Unified system, first ask whether more than half passes the No. 200 sieve. AASHTO is made for road subgrades: work from left to right in its table and take the first group that fits.',
    ],
    formulas: [
      ['A-line', 'PI = 0.73(LL − 20)', 'on or above it with PI over 7: clay (C); below it, or PI under 4: silt (M); on or above it with PI from 4 to 7: CL-ML'],
      ['Well-graded gravel', 'C_{u} of 4 or more, C_{c} from 1 to 3', 'less than 5% fines'],
      ['Well-graded sand', 'C_{u} of 6 or more, C_{c} from 1 to 3', 'less than 5% fines'],
      ['Group index', 'GI = (F − 35)[0.2 + 0.005(LL − 40)] + 0.01(F − 15)(PI − 10)', 'F is the percent passing No. 200; round to a whole number'],
    ],
    watch: [
      'Unified: coarse soils with 5% to 12% fines take two symbols. LL of 50 or more means high plasticity (H).',
      'A negative group index is reported as 0. For A-2-6 and A-2-7, use only the PI term.',
      'AASHTO separates silty from clayey soils at a PI of 10: up to 10 is silty, 11 or more is clayey.',
    ],
  },
  'hge.fluid-flow-through-soil-mass': {
    idea: [
      'Water seeps through soil in proportion to the hydraulic gradient, which is the head lost per length of path. Permeability is the constant of proportion, and it varies enormously from gravel to clay.',
      'Seepage changes effective stress. Upward flow reduces it, and when it reaches zero the sand loses all strength and boils.',
    ],
    formulas: [
      ['Darcy’s law', 'q = kiA, i = h/L', ''],
      ['Seepage velocity', 'v_{s} = v/n', 'v = ki is the discharge velocity'],
      ['Constant-head test', 'k = QL/(Aht)', 'Q is the volume collected in time t'],
      ['Falling-head test', 'k = (aL/At) ln(h_{1}/h_{2})', 'a is the area of the standpipe'],
      ['Layers, flow along them', 'k_{H} = Σkh/Σh', ''],
      ['Layers, flow across them', 'k_{V} = Σh/Σ(h/k)', 'always the smaller of the two'],
      ['Flow net', 'q = kHN_{f}/N_{d}', 'per metre of length'],
      ['Critical gradient', 'i_{cr} = (G_{s} − 1)/(1 + e)', 'FS against boiling = i_{cr}/i_{exit}'],
    ],
    watch: [
      'The volume measured in a constant-head test is a total. Divide by the time once only.',
      'N_{d} counts the drops, not the lines.',
    ],
  },
  'hge.stresses-in-soil-mass': {
    idea: [
      'Total stress is the weight of everything above a point. Part of it is carried by the water, and the rest, the effective stress, by the grains. Strength and settlement depend on the effective stress.',
      'A load at the surface spreads out with depth, so its effect fades. Simple spreading rules and Boussinesq’s solution both estimate what reaches a given depth.',
    ],
    formulas: [
      ['Effective stress', 'σ′ = σ − u', ''],
      ['Total stress and pore pressure', 'σ = Σγh, u = γ_{w}h_{w}', 'saturated unit weight below the water table; no flow'],
      ['Point load (Boussinesq)', 'Δσ = 3Qz³/(2πR⁵)', 'R² = r² + z²'],
      ['Two-to-one spread', 'Δσ = Q/[(B + z)(L + z)]', 'average at depth z under a rectangular area'],
      ['Capillary zone', 'u = −Sγ_{w}h', 'suction raises the effective stress; S as a decimal'],
    ],
    watch: [
      'Lowering the water table raises the effective stress, which makes the ground settle.',
      'A wide load placed over the whole area does not fade: Δσ equals the surcharge at every depth.',
    ],
  },
  'hge.soil-strength-and-tests': {
    idea: [
      'Soil fails by sliding along a plane when the shear stress reaches what cohesion and friction can resist. On a Mohr diagram, failure is a circle that touches the strength line.',
      'Drainage matters as much as the soil. If water cannot leave, the pore pressure takes part of the load and the test must be read in total or effective stresses.',
    ],
    formulas: [
      ['Mohr-Coulomb strength', 'τ_{f} = c + σ tan φ', ''],
      ['Principal stresses at failure', 'σ_{1} = σ_{3}tan²(45° + φ/2) + 2c·tan(45° + φ/2)', ''],
      ['Friction angle, no cohesion', 'sin φ = (σ_{1} − σ_{3})/(σ_{1} + σ_{3})', ''],
      ['Failure plane', 'θ = 45° + φ/2', 'from the plane on which σ_{1} acts'],
      ['Unconfined compression', 'c_{u} = q_{u}/2', 'saturated clay, φ = 0'],
      ['Direct shear', 'τ = S/A, σ = N/A', ''],
      ['Vane shear, H = 2D', 'c_{u} = T/(3.665D³)', 'both ends of the vane in the soil'],
    ],
    watch: [
      'The deviator stress is the difference between the principal stresses. Add the cell pressure to get the major one.',
      'For effective strength, take the pore pressure from both principal stresses. The circle moves but keeps its size.',
    ],
  },
  'hge.bearing-capacity': {
    idea: [
      'A shallow footing fails when the soil below is pushed down and out to the sides. Three things resist this: cohesion, the soil beside the footing down to its base, and the weight of the soil that would move.',
      'A pile carries load at its tip and along its sides. In soft clay the sides do most of the work.',
    ],
    formulas: [
      ['Terzaghi, strip footing', 'q_{u} = cN_{c} + qN_{q} + 0.5γBN_{γ}', 'q = γD_{f}'],
      ['Square footing', 'q_{u} = 1.3cN_{c} + qN_{q} + 0.4γBN_{γ}', 'circular: 0.3 in the last term, B is the diameter'],
      ['Allowable pressure', 'q_{a} = q_{u}/FS', 'net: (q_{u} − q)/FS'],
      ['Eccentric load', 'B′ = B − 2e', 'use B′ in the last term and for the area'],
      ['Pile in clay', 'Q_{u} = 9c_{u}A_{p} + αc_{u}pL', 'p is the perimeter'],
      ['Pile group efficiency', 'E = Q_{group}/(n·Q_{single})', ''],
    ],
    watch: [
      'Water table above the base: use the effective unit weight below the water in q, and γ′ in the last term.',
      'Water table within B below the base: only the last term changes, with γ between γ′ and the moist value by depth.',
      'Local shear failure uses two thirds of the cohesion and of tan φ.',
    ],
  },
  'hge.compaction': {
    idea: [
      'Compaction drives air out of soil with energy. A little water helps the grains slide into place, but too much takes up the room the grains could fill, so each soil has a best water content for a given effort.',
      'In the field, the dry unit weight reached is compared with the laboratory maximum. Dry unit weight is used because it counts only solids.',
    ],
    formulas: [
      ['Dry unit weight', 'γ_{d} = γ/(1 + w)', ''],
      ['Relative compaction', 'R = γ_{d,field}/γ_{d,max}', ''],
      ['Zero-air-voids line', 'γ_{zav} = G_{s}γ_{w}/(1 + wG_{s})', 'no test point can lie above it'],
      ['Borrow and fill', 'V_{borrow}γ_{d,borrow} = V_{fill}γ_{d,fill}', 'the solids are the same'],
      ['Sand cone', 'V_{hole} = W_{sand in hole}/γ_{sand}', 'take off the sand that fills the cone'],
      ['Compaction energy', 'E = (blows × layers × weight × drop)/volume', 'per unit volume'],
    ],
    watch: [
      'More effort gives a higher maximum dry unit weight at a lower optimum water content.',
      'Relative compaction and relative density are different things: one compares unit weights, the other void ratios.',
    ],
  },
  'hge.consolidation-and-settlement': {
    idea: [
      'When a load is placed on saturated clay, the water carries it at first. As the water slowly drains, the load passes to the grains and the clay settles.',
      'How much it settles depends on the stress history, and how long it takes depends on the permeability and on the square of the drainage path.',
    ],
    formulas: [
      ['Normally consolidated clay', 'S = [C_{c}H/(1 + e_{0})] log[(σ′_{0} + Δσ)/σ′_{0}]', 'σ′_{0} at the middle of the layer'],
      ['Overconsolidated, stays below σ′_{c}', 'S = [C_{s}H/(1 + e_{0})] log[(σ′_{0} + Δσ)/σ′_{0}]', 'C_{s} is the swell index'],
      ['Overconsolidated, passes σ′_{c}', 'S = [H/(1 + e_{0})]{C_{s} log(σ′_{c}/σ′_{0}) + C_{c} log[(σ′_{0} + Δσ)/σ′_{c}]}', ''],
      ['From void ratios', 'S = H·Δe/(1 + e_{0})', ''],
      ['Compression index, estimate', 'C_{c} = 0.009(LL − 10)', 'undisturbed clay, LL in percent'],
      ['Time', 't = T_{v}H_{dr}²/c_{v}', ''],
      ['Time factor', 'T_{v} = (π/4)U²', 'U up to 60%, as a decimal; above that, 1.781 − 0.933 log(100 − U%)'],
    ],
    watch: [
      'Water draining from both faces halves the drainage path and cuts the time to a quarter.',
      'Compare σ′₀ and the final stress with the preconsolidation pressure before choosing a formula.',
    ],
  },
  'hge.lateral-earth-pressures': {
    idea: [
      'Soil pushes sideways with a fraction of its vertical effective stress. The fraction is smallest when the wall yields away from the soil (active) and largest when the wall is pushed into it (passive).',
      'A wall that cannot move, such as a braced basement wall, feels the at-rest pressure in between.',
    ],
    formulas: [
      ['Rankine coefficients, level backfill', 'K_{a} = tan²(45° − φ/2), K_{p} = tan²(45° + φ/2)', 'K_{p} = 1/K_{a}'],
      ['At rest', 'K_{0} = 1 − sin φ', 'normally consolidated soil'],
      ['Active force', 'P_{a} = K_{a}γH²/2', 'at H/3 from the base'],
      ['Uniform surcharge', 'P = K_{a}qH', 'at H/2 from the base'],
      ['Active pressure with cohesion', 'p_{a} = K_{a}γz − 2c√K_{a}', ''],
      ['Tension crack', 'z_{c} = 2c/(γ√K_{a})', ''],
      ['Wall stability', 'FS_{overturning} = RM/OM, FS_{sliding} = resisting force/horizontal force', ''],
    ],
    watch: [
      'Below the water table, use the effective unit weight for the soil and add the full water pressure. The coefficient K never multiplies water.',
      'A change of soil makes a jump in the pressure diagram, because K changes at the boundary.',
    ],
  },
  'hge.slope-stability': {
    idea: [
      'A slope stands when the strength along every possible sliding surface exceeds the weight component that drives the slide. The factor of safety is that ratio on the worst surface.',
      'Long shallow slides are treated as an infinite slope. Deeper slides in clay follow a curve, often taken as a circle and cut into slices.',
    ],
    formulas: [
      ['Infinite slope, no water', 'FS = c/(γH cos²β tan β) + tan φ/tan β', 'H measured vertically to the sliding plane'],
      ['Dry sand', 'FS = tan φ/tan β', 'the depth does not matter'],
      ['Seepage parallel to the slope', 'FS = c/(γ_{sat}H cos²β tan β) + (γ′/γ_{sat})(tan φ/tan β)', 'water at the surface'],
      ['Slices, ordinary method', 'FS = Σ(cΔL + W cos α tan φ)/ΣW sin α', 'no pore pressure; ΔL is the length of the slice base'],
      ['Stability number', 'm = c/(FS·γH)', 'read from a chart; critical height when FS = 1'],
      ['Circular slide, φ = 0', 'FS = c_{u}L_{arc}R/(Wx)', 'x is the arm of the weight about the centre'],
    ],
    watch: [
      'Seepage parallel to the slope cuts the friction part of the safety factor roughly in half.',
      'Slices to the other side of the centre push back: their W sin α is negative.',
    ],
  },
};
