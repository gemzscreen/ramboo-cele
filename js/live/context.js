// What each Live Figure is good for: where an engineer meets it (seen) and the formulas behind it (rules).
// Keyed by the id of the figure. Stage 2 checks that every figure has an entry.
export const LIVE_CONTEXT = {
  beam: {
    seen: 'A floor beam that carries a column or a heavy machine at one point. Its reactions go to the columns, and the largest moment decides the bottom bars.',
    rules: ['R<sub>A</sub> = Pb/L', 'M<sub>max</sub> = Pab/L, under the load'],
  },
  overhang: {
    seen: 'A balcony or a canopy whose beam runs back into the building. A crowd at the edge puts tension at the top of the beam over the support, so the main bars must be at the top there.',
    rules: ['M at B = −(Pz + wc²/2), with P at z past B', 'ΣM about one support gives the other reaction'],
  },
  cantilever: {
    seen: 'A balcony slab, a signboard arm or the stem of a retaining wall. The main bars belong on the tension side, which is the top of a balcony.',
    rules: ['V at the wall = P + wL', 'M at the wall = Pa + wL²/2'],
  },
  'two-span': {
    seen: 'A floor beam over three columns, or a two-span bridge. The middle column takes more than a simple share by width, and it is easy to underdesign its footing.',
    rules: ['2M<sub>B</sub>(L₁ + L₂) = −(w₁L₁³ + w₂L₂³)/4', 'Equal spans and loads: M<sub>B</sub> = −wL²/8'],
  },
  truck: {
    seen: 'A ten-wheeler that crosses a bridge girder. The designer needs the worst position of the axles, not only their weight.',
    rules: ['Both axles on the span: the largest moment is under the heavy axle when midspan is halfway between it and the resultant', 'Check also the heavy axle P alone at midspan: PL/4'],
  },
  influence: {
    seen: 'Bridge girders and crane beams, where the load moves but the section you design stays. The line shows at once where the load does the most harm.',
    rules: ['Highest ordinate for the moment: ab/L, with b = L − a', 'Effect of a load = load × ordinate'],
  },
  truss: {
    seen: 'Steel truss bridges that carry trucks, and roof trusses of gyms and warehouses. Long compression members need bracing, and tension members can be slender rods.',
    rules: ['Joints: ΣF<sub>x</sub> = 0 and ΣF<sub>y</sub> = 0', 'Sections, parallel chords: chord force = M/h, with M taken at the joint opposite the chord', 'Two moving loads: find the effect of each one from the influence line, then add'],
  },
  mohr: {
    seen: 'Finding why a concrete beam cracks at a slant near its supports: the crack runs at right angles to the largest tension.',
    rules: ['σ₁, σ₂ = (σ<sub>x</sub> + σ<sub>y</sub>)/2 ± √[((σ<sub>x</sub> − σ<sub>y</sub>)/2)² + τ²]', 'Principal planes: tan 2θ<sub>p</sub> = 2τ/(σ<sub>x</sub> − σ<sub>y</sub>)'],
  },
  torsion: {
    seen: 'The drive shaft of a mixer or a pump, and the drill stem of a bored pile rig. The material near the surface does most of the work, which is why hollow shafts save steel.',
    rules: ['τ = Tr/J, with J = πd⁴/32', 'θ = TL/(JG)'],
  },
  section: {
    seen: 'Every concrete beam in a house or a building. Too much steel makes the concrete crush without warning, so the code rewards sections that let the steel stretch first.',
    rules: ['a = A<sub>s</sub>f<sub>y</sub>/(0.85f′<sub>c</sub>b), when the steel yields', 'φM<sub>n</sub> = φA<sub>s</sub>f<sub>y</sub>(d − a/2)'],
  },
  interaction: {
    seen: 'Building columns in an earthquake, when axial load and bending come together. A lightly loaded column on the top floor can be the critical one.',
    rules: ['P<sub>n</sub> = C<sub>c</sub> + C<sub>s</sub> − T', 'M<sub>n</sub> = moments of the three forces about the middle'],
  },
  prestress: {
    seen: 'Precast girders of flyovers and long parking floors. The tendon squeezes the concrete and bends the beam against the load, so the concrete at midspan stays mostly in compression and cracks much less.',
    rules: ['Compression positive: top = P/A − Pe/S + M/S, bottom = P/A + Pe/S − M/S', 'Balanced load at midspan: w = 8Pe/L²'],
  },
  footing: {
    seen: 'The footing of a gate post, a boundary wall or a billboard in the wind. When the load leaves the middle third, one edge lifts from the soil.',
    rules: ['e ≤ L/6: q = (P/BL)(1 ± 6e/L)', 'e > L/6: q<sub>max</sub> = 2P/[3B(L/2 − e)]'],
  },
  column: {
    seen: 'Scaffold posts, shoring and warehouse columns. Doubling the free length of a slender post leaves only about a quarter of its strength, so the braces matter.',
    rules: ['F<sub>e</sub> = π²E/(KL/r)²', 'F<sub>cr</sub> = 0.658<sup>Fy/Fe</sup>F<sub>y</sub>, or 0.877F<sub>e</sub> when KL/r &gt; 4.71√(E/F<sub>y</sub>)'],
  },
  curve: {
    seen: 'Staking out a road or a rail line on site. The survey crew sets the PC and PT from these lengths and walks the stations along the arc.',
    rules: ['T = R tan(I/2)', 'L = πRI/180', 'Long chord = 2R sin(I/2)'],
  },
  sag: {
    seen: 'The dip under an overpass. The drain must be at the lowest point of the curve, or the road floods in heavy rain.',
    rules: ['Low point from PVC = g₁L/(g₁ − g₂)', 'Curve above PVI = (g₂ − g₁)L/8, grades in decimals'],
  },
  traffic: {
    seen: 'An expressway at rush hour. Past a certain density, more cars on the road means that fewer get through each hour.',
    rules: ['Greenshields: u = u<sub>f</sub>(1 − k/k<sub>j</sub>)', 'q = uk, and the capacity is u<sub>f</sub>k<sub>j</sub>/4'],
  },
  queue: {
    seen: 'Any signalized corner. A few seconds of green more or less decide whether the line clears or grows until it blocks the next street.',
    rules: ['Degree of saturation = qC/(sg), with s = saturation flow, 1800 veh/h here', 'Mean delay, when it is 1 or less: (C − g)²/[2C(1 − q/s)]'],
  },
  projectile: {
    seen: 'Water from a fire hose, gravel off a conveyor or a ball at the free-throw line. All follow about the same kind of path when the air does little.',
    rules: ['x = v₀ cos θ · t', 'y = h + v₀ sin θ · t − gt²/2'],
  },
  box: {
    seen: 'Folding an open tray or pan from one sheet after cutting a square from each corner. The size that holds the most is where the slope of the volume is zero.',
    rules: ['V = x(a − 2x)(b − 2x)', 'dV/dx = 0 at the largest volume'],
  },
  path: {
    seen: 'The bar chart on the wall of a site office. If formwork is on the critical path, one late day there moves the turnover date.',
    rules: ['Total float = LS − ES = LF − EF', 'Project duration = longest path'],
  },
  normal: {
    seen: 'Cylinder tests of a concrete supplier. The mix is designed above the specified strength so that only a small share of the tests falls below it.',
    rules: ['z = (x − μ)/σ', 'P(a < X < b) = area between the two z values'],
  },
  fit: {
    seen: 'Calibrating a load cell, or predicting traffic from past counts. One bad reading at the end of the range can tilt the whole line.',
    rules: ['Slope = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)²', 'Intercept = ȳ − slope × x̄'],
  },
  tangent: {
    seen: 'Speed read from a distance record, or the grade of a road at one station. The derivative is the slope when the step becomes very small.',
    rules: ['f′(x) = limit of [f(x + h) − f(x)]/h as h goes to 0', 'd(xⁿ)/dx = nxⁿ⁻¹'],
  },
  loan: {
    seen: 'A house or a truck bought on installment. A longer term lowers the monthly payment but adds a lot of interest.',
    rules: ['A = Pi/[1 − (1 + i)⁻ⁿ], with i = yearly rate/12 and n = number of months', 'Still owed = present worth of the payments left'],
  },
  gate: {
    seen: 'Irrigation gates, and flood gates along a city creek. The hinge and the stop must hold the push of the deepest water.',
    rules: ['F = γh̄A', 'Below the centroid: I/(h̄A)'],
  },
  hull: {
    seen: 'Barges, ferries and floating cranes. Cargo stacked high raises G, and an overloaded top deck can capsize a boat in calm water.',
    rules: ['BM = I/V, or B²/(12d) for a box', 'GM = KB + BM − KG'],
  },
  pipe: {
    seen: 'A line from a spring box to a town tank. A slightly larger pipe carries much more water for the same drop.',
    rules: ['h<sub>f</sub> = f(L/D)v²/(2g)', 'H = entrance + friction + exit losses'],
  },
  energy: {
    seen: 'Water that passes under a sluice gate or over a hump in a canal. The same energy allows one deep flow and one shallow flow.',
    rules: ['E = y + q²/(2gy²)', 'Critical depth = (q²/g)<sup>1/3</sup>'],
  },
  jump: {
    seen: 'The white water at the foot of a dam spillway. The apron is built there so that the jump, and not the river bed, takes the energy.',
    rules: ['y₂/y₁ = [√(1 + 8F₁²) − 1]/2', 'Loss = (y₂ − y₁)³/(4y₁y₂)'],
  },
  notch: {
    seen: 'Measuring the flow of a small creek, a drain or the seepage below a dam with one steel plate and a ruler.',
    rules: ['Q = (8/15)C√(2g) tan(θ/2) H<sup>5/2</sup>'],
  },
  pump: {
    seen: 'The booster pump of a building or of a subdivision tank. The pump does not give one fixed flow: the pipes decide where it works.',
    rules: ['System head = static lift + KQ²', 'Power to the water = γQH, in kW with Q in m³/s'],
  },
  phase: {
    seen: 'A lump of soil taken from a test pit. Its volume, its wet and dry weights and the specific gravity of its grains tell how loose it is and how much more water it can hold.',
    rules: ['Se = wG<sub>s</sub>', 'γ<sub>d</sub> = G<sub>s</sub>γ<sub>w</sub>/(1 + e)', 'γ = γ<sub>d</sub>(1 + w)'],
  },
  stress: {
    seen: 'Cities that pump deep wells and slowly sink. Less water pressure means that the grains carry more, and the clay settles.',
    rules: ['σ′ = σ − u', 'u = γ<sub>w</sub> × depth below the water table'],
  },
  seepage: {
    seen: 'A cofferdam in a river. When water rises too fast through the soil inside, the bottom boils and the pit can fail quickly.',
    rules: ['Critical gradient = γ′/γ<sub>w</sub>', 'Safety against piping = critical gradient/exit gradient'],
  },
  compaction: {
    seen: 'The road roller and the water truck on an embankment. Soil that is too dry or too wet does not reach the density, even after many passes.',
    rules: ['γ<sub>d</sub> = γ/(1 + w)', 'Relative compaction = γ<sub>d</sub> in the field/largest γ<sub>d</sub>'],
  },
  consolidation: {
    seen: 'A road fill on soft clay near a bay. Vertical drains shorten the path of the water, so the settlement ends much sooner.',
    rules: ['T<sub>v</sub> = c<sub>v</sub>t/H<sub>dr</sub>²', 'U up to 60%: T<sub>v</sub> = (π/4)U², with U as a decimal'],
  },
  strength: {
    seen: 'The triaxial test in the soils laboratory. The same sand is stronger deep in the ground, where it is squeezed from all sides.',
    rules: ['Strength = c + σ tan φ', 'σ₁ = σ₃ tan²(45° + φ/2) + 2c tan(45° + φ/2)'],
  },
  wall: {
    seen: 'Walls along a mountain road or a subdivision lot. Trucks parked at the top act as a surcharge and push at every depth.',
    rules: ['K<sub>a</sub> = (1 − sin φ)/(1 + sin φ)', 'P<sub>a</sub> = K<sub>a</sub>γH²/2 + K<sub>a</sub>qH'],
  },
  cut: {
    seen: 'A deep trench for a drainage pipe, or a basement beside a street. The struts are what stand between the workers and the soil.',
    rules: ['Sand: p = 0.65K<sub>a</sub>γH', 'Both struts together = pH × spacing'],
  },
  bearing: {
    seen: 'Choosing the size and depth of a footing from the soil report. Going a little deeper can add as much as going wider.',
    rules: ['q<sub>u</sub> = cN<sub>c</sub> + γDN<sub>q</sub> + γBN<sub>γ</sub>/2'],
  },
  slope: {
    seen: 'Rock and soil cuts along a mountain highway. The cut fails on the plane with the lowest factor of safety, often after days of rain.',
    rules: ['Factor = (cL + W cos θ tan φ)/(W sin θ), with L = length of the plane and W = weight of the wedge, per meter'],
  },
  bank: {
    seen: 'Mountain highways and expressway ramps. The outer edge of the road is raised, and the posted speed comes from the radius, the slope and a safe design value of the side friction.',
    rules: ['e + f = V²/(127R), with V in km/h and R in meters', 'No friction needed: V = √(127Re)'],
  },
  stability: {
    seen: 'Walls beside mountain roads and basements on a slope. After heavy rain, water behind the wall can add more push than the soil, so real walls need drains.',
    rules: ['P<sub>a</sub> = ½K<sub>a</sub>γH², at H/3 from the bottom', 'Overturning: FS = M<sub>R</sub>/M<sub>O</sub> about the toe', 'Sliding: FS = μW/P<sub>a</sub>'],
  },
  costs: {
    seen: 'Buy or rent, hand tools or a machine, ready-mix or a site mixer. The contractor needs the quantity of work before the choice means anything.',
    rules: ['Cost = fixed cost + cost of a unit × units', 'Break-even: n = (F<sub>B</sub> − F<sub>A</sub>)/(c<sub>A</sub> − c<sub>B</sub>)'],
  },
  channel: {
    seen: 'Irrigation canals and lined drainage channels along roads. A steeper bed carries more, but fast water can lift the lining or scour the ground at its end.',
    rules: ['Manning: V = (1/n)R<sup>2/3</sup>S<sup>1/2</sup>, with R = A/P', 'Froude number = V/√(gA/T)', 'Best shape: R = y/2'],
  },
  sway: {
    seen: 'Mexico City in 1985: the soft lake bed shook with a period near 2 s, and buildings of about 6 to 15 storeys were hit much harder than low ones. Their periods grew toward 2 s as they cracked. The code asks for the soil type for this reason.',
    rules: ['ρ = T/T<sub>g</sub>, the period of the building over that of the ground', 'Dynamic factor = 1/√[(1 − ρ²)² + (2ζρ)²]', 'Largest sway = ground motion × ρ² × dynamic factor'],
  },
  spin: {
    seen: 'Pipes and hollow posts of spun concrete are made in turning molds, and a centrifuge separates water from sludge in the same way. On the board it is the closed or open cylinder that rotates about its axis.',
    rules: ['Height of the paraboloid = ω²R²/(2g)', 'Volume of a paraboloid = half of its cylinder', 'Pressure = γ × depth below the surface'],
  },
  cable: {
    seen: 'Cableways over rivers, hanging footbridges and lifting slings. A cable that is pulled nearly straight can break its anchors under a small load.',
    rules: ['Level pull H = beam moment ÷ sag', 'Pull in any part = √(H² + V²)', 'Largest pull: the steepest part'],
  },
  haul: {
    seen: 'Counterweights of elevators and of tower cranes, and winches on a slope. On the board it is the pair of blocks over a smooth pulley.',
    rules: ['Both blocks: driving force − friction = (m₁ + m₂)a', 'Hanging block going down: T = m₂(g − a)', 'v² = 2as'],
  },
  sluice: {
    seen: 'Gates of irrigation canals and the foot of a spillway. A concrete stilling basin keeps the jump in place, so that the fast water does not dig into the river bed.',
    rules: ['Energy: y₁ + V₁²/(2g) = y₂ + V₂²/(2g)', 'Jump: y₃/y₂ = ½[√(1 + 8Fr²) − 1]', 'Head lost = (y₃ − y₂)³/(4y₂y₃)'],
  },
  jar: {
    seen: 'The hydrometer test for the fine part of a soil, and the settling tanks of a water treatment plant.',
    rules: ['Stokes: v = (γ<sub>s</sub> − γ<sub>w</sub>)d²/(18μ)', 'Time to fall a given depth goes with 1/d²'],
  },
  plan: {
    seen: 'A column at the property line of a city lot. Its own footing would be eccentric, so it shares a combined footing with the next column.',
    rules: ['Area = total load ÷ net allowable pressure', 'Centroid from the end of width B₁: x = (L/3)(B₁ + 2B₂)/(B₁ + B₂)', 'A trapezoid works for L/3 &lt; x &lt; 2L/3'],
  },
  tilt: {
    seen: 'Barges, pontoons and concrete caissons towed to a pier site. Stones or water are put low in the hull to bring G down.',
    rules: ['BM = I/V, with I of the waterline area', 'GM = BM − BG, and it must be positive', 'Upright cylinder: h &lt; D/√[8s(1 − s)]'],
  },
  shake: {
    seen: 'Generators, pumps and vibrating screens on their foundations, and footbridges under walking people. Buildings shake most when an earthquake has their own period.',
    rules: ['Natural frequency f<sub>n</sub> = √(k/m)/(2π)', 'Magnifier without damping: 1/|1 − (f/f<sub>n</sub>)²|', 'At resonance with damping ratio ζ: 1/(2ζ)'],
  },
  newton: {
    seen: 'The solver of a calculator works this way. It finds the depth of flow in a canal, or the rate of return of a project, where no formula gives the unknown.',
    rules: ['Next guess: x − f(x)/f′(x)', 'Start near the root, and away from places where the curve is level'],
  },
  horn: {
    seen: 'The falling tone of an ambulance or a bus horn as it passes. The speed gun of the traffic police uses the same effect with radio waves.',
    rules: ['Heard: f<sub>0</sub>c/(c − v) when it comes, f<sub>0</sub>c/(c + v) when it leaves', 'c is about 343 m/s in air at 20 °C'],
  },
  wave: {
    seen: 'Signals along a main avenue that are set to turn green one after another.',
    rules: ['Best offset = distance ÷ speed, less whole cycles', 'All signals of the group need one common cycle'],
  },
  crane: {
    seen: 'A truck crane lifting girders or bundles of bars at a site. Most tip-overs happen when the load is swung outward or an outrigger sinks.',
    rules: ['Tipping: moments about the edge of support are equal', 'Allowed load here: 75% of the tipping load', 'Reach is measured from the center of rotation'],
  },
  town: {
    seen: 'The elevated tank of a water district. It lets a small pump work steadily while the use of the town rises and falls.',
    rules: ['Storage = largest less smallest running sum of supply − use', 'Steady pump: the use of the day ÷ 24 h'],
  },
  arch: {
    seen: 'Old church vaults, concrete arch bridges and the roofs of gyms. The supports must hold the outward push, with a tie, a buttress or solid rock.',
    rules: ['H = M₀ at the crown / h, with M₀ as in a simple beam', 'M = M₀ − Hy'],
  },
  bolts: {
    seen: 'Brackets that carry a crane runway, a sign or a balcony on a steel column. The load does not pass through the bolts, so it also turns the plate.',
    rules: ['Direct: P/n on each of n bolts', 'Turning: F<sub>x</sub> = My/J, F<sub>y</sub> = Mx/J, with J = Σ(x² + y²)'],
  },
  stirrups: {
    seen: 'The ties that site workers wrap around the main bars of every beam. When they are too far apart, the beam can fail suddenly along a slant near its support.',
    rules: ['V<sub>c</sub> = 0.17√f′<sub>c</sub>·b<sub>w</sub>d', 'V<sub>s</sub> = A<sub>v</sub>f<sub>yt</sub>d/s', 'Spacing at most d/2, or d/4 when V<sub>s</sub> is above 0.33√f′<sub>c</sub>·b<sub>w</sub>d'],
  },
  dam: {
    seen: 'Concrete dams and weirs for irrigation and power. The highest water after a storm is the case that counts.',
    rules: ['Push of the water = γh²/2, at h/3 from the bottom', 'Turning over = ΣM that hold / ΣM that turn, about the toe', 'Sliding = μN/F'],
  },
  jet: {
    seen: 'A leak in the side of a water tank, or a washout pipe. The distance shows the speed, and the speed shows the head.',
    rules: ['v = C<sub>v</sub>√(2gh)', 'x = 2C<sub>v</sub>√(hz), with h above the hole and z below it'],
  },
  lot: {
    seen: 'A relocation survey, or a lot that heirs want to divide. The land title gives the bearing and length of each side.',
    rules: ['2A = Σ(x<sub>i</sub>y<sub>i+1</sub> − x<sub>i+1</sub>y<sub>i</sub>)', 'tan(bearing) = difference in x / difference in y'],
  },
  reservoirs: {
    seen: 'A town with two tanks on different hills. At night the low tank fills, and in the busy hours it helps the source to feed the town.',
    rules: ['h = 8fLQ²/(π²gD⁵) in each pipe', 'ΣQ = 0 at the junction'],
  },
  tee: {
    seen: 'A beam cast together with its slab, or a steel tee. Cast iron and plain concrete are weak in tension, so the side with the larger stress matters.',
    rules: ['ȳ = ΣAy/ΣA', 'I = Σ(I<sub>0</sub> + Ad²)', 'f = Mc/I'],
  },
  slip: {
    seen: 'A road cut or an embankment in soft clay after days of rain. Engineers let a computer try thousands of circles, just as you do here.',
    rules: ['FS = c<sub>u</sub>R²θ / Σ(Wx)', 'c<sub>u</sub> needed = mγH, with m from the Taylor chart'],
  },
  integral: {
    seen: 'Earthwork from cross sections, the area of a lot along a river, or the flow in a stream from a few soundings.',
    rules: ['Trapezoids: h[½y<sub>0</sub> + y<sub>1</sub> + … + ½y<sub>n</sub>]', 'Simpson: (h/3)[y<sub>0</sub> + 4Σy<sub>odd</sub> + 2Σy<sub>even</sub> + y<sub>n</sub>], n even'],
  },
  ladder: {
    seen: 'Any ladder on a site. Tie the top or have someone hold the foot, and keep three points of contact.',
    rules: ['H · height = w(a/2) + W · (distance of the person from the foot, measured level)', 'H ≤ μN'],
  },
  stopping: {
    seen: 'Sight distance on a crest or around a bend, warning signs before road works, and the speed limit near a school.',
    rules: ['d = Vt/3.6 + V²/[254(f + G)], with V in km/h', 'Speed left at the obstacle: v² = v<sub>0</sub>² − 2a(X − reaction part)'],
  },
  bend: {
    seen: 'A floor that shakes when you walk, cracks in the tiles over a long beam, and the check on every steel beam after strength.',
    rules: ['Largest: δ = Pb(L² − b²)<sup>3/2</sup>/(9√3 LEI), with b the shorter part', 'Load at midspan: δ = PL³/(48EI)'],
  },
  frame: {
    seen: 'Any building without walls that brace it, when wind or an earthquake pushes it. The frames of schools and shops work this way.',
    rules: ['Foot: (Ph/2)(3k + 1)/(6k + 1), top: (Ph/2)(3k)/(6k + 1), with k = I<sub>b</sub>h/(I<sub>c</sub>L)', 'Foot + top = Ph/2 for each column'],
  },
  well: {
    seen: 'Deep wells of a town or a subdivision, and the pumps that keep an excavation dry. Wells too close to each other share the same water.',
    rules: ['Q = πK(H² − h<sub>w</sub>²)/ln(R/r<sub>w</sub>)', 'Share of the largest flow = 1 − (h<sub>w</sub>/H)²'],
  },
  bell: {
    seen: 'Caissons for bridge piers, diving bells, and a glass pushed upside down into a basin.',
    rules: ['p(3 − x) = 101.3(3)n, with x the water inside', 'p = 101.3 + 10.05(d − x) kPa'],
  },
  carts: {
    seen: 'Railway wagons being coupled, a pile hammer on its cap, billiard balls, and the study of road crashes.',
    rules: ['m<sub>1</sub>v<sub>1</sub> + m<sub>2</sub>v<sub>2</sub> stays the same', 'u<sub>2</sub> − u<sub>1</sub> = e(v<sub>1</sub> − v<sub>2</sub>)'],
  },
  sample: {
    seen: 'Acceptance tests on bolts, blocks and pipes, where only some pieces of a delivery are checked.',
    rules: ['P(x) = nCx p<sup>x</sup>(1 − p)<sup>n − x</sup>', 'Mean = np, variance = np(1 − p)'],
  },
  corner: {
    seen: 'Footings of corner columns, signs and tower cranes, where wind or frames push both ways at the same time.',
    rules: ['q = (P/BL)(1 ± 6x/B ± 6y/L) while 6x/B + 6y/L ≤ 1', 'Beyond that a corner lifts, and the formula no longer holds'],
  },
  tendon: {
    seen: 'Long precast girders of bridges, where the strands are held down at two points on the casting bed.',
    rules: ['Push at a bend = Pe/a', 'Net moment = wL²/8 − Pe, stress = P/A ± 6M/(bh²)'],
  },
  wedge: {
    seen: 'Leveling machines and columns, splitting logs, door stops, and the wedges that grip prestressing strands.',
    rules: ['Drive in: P = W[tan(φ + α) + tan φ]', 'Pull out: Q = W[tan(φ − α) + tan φ], so it holds while α < 2φ'],
  },
  sewer: {
    seen: 'Street drains and sewers. They are sized to run partly full, so that air can pass and solids move.',
    rules: ['A = (D²/8)(θ − sin θ), wetted wall = Dθ/2', 'Q = AR<sup>2/3</sup>S<sup>1/2</sup>/n'],
  },
  hammer: {
    seen: 'The bang in the pipes when a faucet shuts fast, and burst mains after a pump stops or a valve is closed in a hurry.',
    rules: ['Δp = ρaV, a = √(K/ρ)/√[1 + KD/(Et)]', 'Full rise if the valve shuts within 2L/a'],
  },
  eigen: {
    seen: 'Principal stresses, principal axes of a section, and the natural ways in which a building sways in an earthquake.',
    rules: ['Av = λv', 'λ² − (a + d)λ + (ad − b²) = 0'],
  },
  drift: {
    seen: 'Office buildings without shear walls, open ground floors of shops, and tall racks in warehouses.',
    rules: ['Q = ΣPΔ/(Vℓ), and a story sways when Q > 0.05', 'δ<sub>s</sub> = 1/(1 − Q), M = M<sub>ns</sub> + δ<sub>s</sub>M<sub>s</sub>'],
  },
  tank: {
    seen: 'Village water towers, billboards and lamp posts in a typhoon.',
    rules: ['q = 0.613K<sub>z</sub>K<sub>zt</sub>K<sub>d</sub>V²', 'Uplift at a foot = FH/(2b) − W/4'],
  },
  wet: {
    seen: 'Shallow landslides on hillsides after days of rain, often along the top of the rock.',
    rules: ['u = γ<sub>w</sub>h<sub>w</sub> cos² β', 'FS = [c′ + (σ − u) tan φ′]/τ'],
  },
  night: {
    seen: 'Weak showers at seven in the morning, and pipes that burst at two at night.',
    rules: ['h<sub>f</sub> = f(L/D)V²/(2g)', 'p = γ(level − loss − height of the tap)'],
  },
  tree: {
    seen: 'Roads that must clear a building, an old tree or a bridge pier.',
    rules: ['Center at R tan(I/2) along the tangent and R off it', 'On the middle line: E = R[sec(I/2) − 1]'],
  },
  uneven: {
    seen: 'Approaches to bridges and flyovers, where one side has less room.',
    rules: ['h = L<sub>1</sub>L<sub>2</sub>(g<sub>1</sub> − g<sub>2</sub>)/[2(L<sub>1</sub> + L<sub>2</sub>)]', 'Equal lengths give h = L(g<sub>1</sub> − g<sub>2</sub>)/8'],
  },
  gauge: {
    seen: 'Load tests of bridges, checks of old steel, and the inside of every electronic scale.',
    rules: ['ε = ε<sub>x</sub>cos²θ + ε<sub>y</sub>sin²θ + γ<sub>xy</sub>sin θ cos θ', 'γ<sub>xy</sub> = 2ε<sub>45</sub> − ε<sub>x</sub> − ε<sub>y</sub>'],
  },
  hinge: {
    seen: 'Roofs of warehouses and gymnasiums, and bridges that must stand on ground that settles.',
    rules: ['ΣM = 0 for the whole frame gives the vertical reactions', 'ΣM = 0 at the middle hinge gives the horizontal reactions'],
  },
  slide: {
    seen: 'Buffers at the end of a railway track, elevator pits, and chutes for sacks and logs.',
    rules: ['½mv² = Fs, F = mg(sin β − μ cos β)', '½kx² = F(d + x)'],
  },
  caisson: {
    seen: 'Piers, breakwaters and bridge foundations that are cast on land and towed to their place.',
    rules: ['Weight of the box and ballast = γ<sub>w</sub>LBd', 'GM = KB + (I − i)/V − KG, where i is for the water inside'],
  },
  rain: {
    seen: 'Schools and houses on small islands and on hills where a well finds no water.',
    rules: ['Caught = roof × rain × 0.80', 'Level tomorrow = level + rain − use, from empty to full'],
  },
  bulb: {
    seen: 'Road embankments, strip footings, and new houses whose load reaches below the ones next door.',
    rules: ['Δσ = (q/π)[α + sin α cos(α + 2δ)]', '2:1 method: Δσ = qB/(B + z)'],
  },
  camera: {
    seen: 'Cameras that track a launch, a crane operator who looks up at a load, and radar on a ship.',
    rules: ['tan θ = h/d', 'dθ/dt = vd/(d² + h²)'],
  },
  pulley: {
    seen: 'Elevators with a counterweight, and material hoists on small building sites.',
    rules: ['a = (m<sub>1</sub> − m<sub>2</sub>)g/(m<sub>1</sub> + m<sub>2</sub> + M/2)', 'T<sub>1</sub> − T<sub>2</sub> = Ma/2'],
  },
  roads: {
    seen: 'A bypass beside a highway, a skyway above a free road, and what a phone map does to side streets.',
    rules: ['Drivers settle where the trip times are equal', 'Least total time where the added delays are equal'],
  },
  skid: {
    seen: 'Police reports after a road crash, and the long dark marks before a sharp mountain curve.',
    rules: ['V<sub>1</sub>² = V<sub>2</sub>² + 254s(f + G), in km/h and m', 'Skid to a stop: V² = 254s(f + G)'],
  },
  chord: {
    seen: 'Equations with no direct solution: normal depth, pipe friction and the rate of return.',
    rules: ['x = [a f(b) − b f(a)]/[f(b) − f(a)]', 'Keep the two points where the signs differ'],
  },
  ttest: {
    seen: 'Comparing two cements, two suppliers or two curing methods from a few cylinders.',
    rules: ['t = (x̄<sub>1</sub> − x̄<sub>2</sub>)/[s<sub>p</sub>√(1/n<sub>1</sub> + 1/n<sub>2</sub>)]', 'Degrees of freedom: n<sub>1</sub> + n<sub>2</sub> − 2'],
  },
  hill: {
    seen: 'Vertical curves of roads and railways, speed humps, and the crest of a bridge, where cars that go too fast lose their grip.',
    rules: ['On the hill: N = m(g cos φ − v²/R)', 'In the dip: N = m(g cos φ + v²/R)', 'Lift-off at the top: v² = gR'],
  },
  bin: {
    seen: 'Pipes, logs and drums stacked between posts in a yard or on a truck. The posts must hold the push of the upper layer.',
    rules: ['cos θ = (b − d)/d', 'Between the pipes: N = W₁/sin θ', 'On each wall: P = W₁/tan θ'],
  },
  twist: {
    seen: 'A shaft with a gear between two locked couplings, or an edge beam that is twisted by a canopy and held by a column at each end.',
    rules: ['T<sub>A</sub> + T<sub>B</sub> = T', 'Same turn: T<sub>A</sub>a = T<sub>B</sub>b', 'τ = 16T/(πd³)'],
  },
  post: {
    seen: 'Marker posts of fish pens and channels, and floating booms that are tied to the bed of a river or a lake.',
    rules: ['Moments about the anchor: wet length = L√s', 'sin θ = h/(L√s)', 'Pull = buoyant force − weight'],
  },
  sector: {
    seen: 'Spillway gates of large dams. They are arcs so that a small hoist can lift them against deep water.',
    rules: ['Level push = γby²/2', 'Upward push = weight of the water that the arc displaces', 'The resultant passes through the center of the arc'],
  },
  prop: {
    seen: 'Placing a shore or a ladder over a barrier, and the longest pipe that can be carried around the corner of a corridor.',
    rules: ['L = √(x² + a²)(x + b)/x', 'dL/dx = 0 gives x³ = a²b', 'L<sub>min</sub> = (a<sup>2/3</sup> + b<sup>2/3</sup>)<sup>3/2</sup>'],
  },
  crate: {
    seen: 'Moving a cabinet, a refrigerator or a stack of hollow blocks, and checking formwork and water tanks for wind.',
    rules: ['It slides at P = μW', 'It tips at P = Wb/(2y)', 'Limit height: y = b/(2μ)'],
  },
  tipgate: {
    seen: 'Flood gates and spillway shutters that must open at night with nobody there, and the shutters on top of small dams.',
    rules: ['F = γ y<sub>c</sub> A', 'Center of pressure below the middle: h²/(12y<sub>c</sub>)', 'It turns when the center of pressure reaches the shaft'],
  },
  jack: {
    seen: 'Lifting a girder to change its bearing, prestressing, pile load tests, and the bottle jack in a truck.',
    rules: ['p = W/A, the same in all the oil', 'Lift = P(L/c)(D/d)²', 'Rise in one stroke = s(d/D)²'],
  },
  piles: {
    seen: 'Columns whose piles were driven out of place, and piers of bridges pushed by wind or an earthquake.',
    rules: ['R = P/n ± M<sub>y</sub>x/Σx² ± M<sub>x</sub>y/Σy²', 'M = P × distance from the middle'],
  },
  floors: {
    seen: 'Every building that is designed in the Philippines by the static force procedure of NSCP 2015.',
    rules: ['F<sub>x</sub> = (V − F<sub>t</sub>)w<sub>x</sub>h<sub>x</sub>/Σwh', 'F<sub>t</sub> = 0.07TV when T is above 0.7 s, at most 0.25V', 'T = 0.0731h<sub>n</sub><sup>3/4</sup> for concrete frames'],
  },
  level: {
    seen: 'Setting floor levels, sewer slopes and road grades, and checking an instrument that was dropped.',
    rules: ['Rise = reading on A − reading on B', 'Error = tilt × (distance to A − distance to B)', 'Equal distances cancel the error'],
  },
  ring: {
    seen: 'Lifting with slings, a lamp hung between two buildings, a power line with ice on it, and a truck pulled out of the mud with a rope.',
    rules: ['T₁ cos α = T₂ cos β', 'T₁ sin α + T₂ sin β = W', 'T₁ = W cos β/sin(α + β)'],
  },
  rods: {
    seen: 'A canopy or a walkway held by hangers from the roof, and a stiff pile cap on piles at different distances from its edge.',
    rules: ['Moments about the hinge: F₁a + F₂b = PL', 'Straight bar: F₁/a = F₂/b', 'Stretch = Fs/(AE)'],
  },
  lock: {
    seen: 'Ship locks on canals and rivers, and tide gates that close by themselves when the sea is higher than the river.',
    rules: ['Net force: F = ½γℓ(H² − h²)', 'Height above the floor: (H³ − h³)/[3(H² − h²)]', 'Push between the leaves: N = F/(2 sin θ)'],
  },
  flood: {
    seen: 'Rivers such as the Marikina and the Cagayan in a typhoon, when water leaves the channel and spreads over the low land beside it.',
    rules: ['Each part: Q = (1/n)A(A/P)<sup>2/3</sup>√S', 'The water line between the parts is not wetted', 'Mean speed = ΣQ/ΣA'],
  },
  orders: {
    seen: 'Cement, steel and fuel for a long project, where each delivery has a fixed cost and the store costs money too.',
    rules: ['Yearly cost: C = DA/Q + QH/2', 'Least cost: Q = √(2DA/H)', 'At the best size both costs are equal'],
  },
  boat: {
    seen: 'Ferries and survey boats that cross a river, and planes that must land in a side wind.',
    rules: ['Speed across = v cos θ', 'Drift = (c − v sin θ)t', 'Straight across: sin θ = c/v'],
  },
  sunk: {
    seen: 'Septic tanks, swimming pools and basements that rise out of the ground after days of rain, most often when they have just been emptied.',
    rules: ['Buoyancy = 9.81 × volume below the water', 'Soil below the water: γ′ = γ<sub>sat</sub> − 9.81', 'Safety = (tank + soil on the ledge)/buoyancy'],
  },
  lens: {
    seen: 'Total stations, levels, site cameras and the reading glass on a vernier. Turning the focus knob moves a lens until the image is sharp.',
    rules: ['1/f = 1/d + 1/i', 'M = i/d', 'i is negative when the image is in front of the lens'],
  },
  lamp: {
    seen: 'Night pours, road repairs after dark, and tunnels. The safety officer checks the light with a meter before work starts.',
    rules: ['E = I cos θ/s²', 'On level ground: E = I h/s³', 'Best height for a spot: h = d/√2'],
  },
  wheel: {
    seen: 'Water pipes and drains below streets, and pipes that heavy trucks cross on a site before the pavement is built.',
    rules: ['Soil: p = γz', 'Wheel: Δσ = 3Pz³/(2πR⁵), with R² = x² + z²'],
  },
  cross: {
    seen: 'Grids of beams under a heavy machine, waffle slabs, and slabs that rest on four sides.',
    rules: ['Equal sinking: P₁L₁³/I₁ = P₂L₂³/I₂', 'P₁ + P₂ = P', 'M = PL/4'],
  },
  winch: {
    seen: 'Mine hoists, anchor chains of ships, and cranes that lift from deep shafts.',
    rules: ['Pull = 9.81[m + w(L − y)]', 'Work = ∫ pull dy = 9.81[mh + w(Lh − h²/2)]'],
  },
  rope: {
    seen: 'Ferries at a pier, tree cutters who lower heavy branches, and climbers who let a partner down with a rope around a metal device.',
    rules: ['T₁ = T₂e<sup>μβ</sup>', 'β = 2πn, in radians', 'Least hand pull = W/e<sup>μβ</sup>'],
  },
  archdam: {
    seen: 'Dams in narrow valleys with strong rock walls. The same idea holds round shafts, tunnels and cofferdams.',
    rules: ['Push along the ring: T = pr', 'r = B/[2 sin(θ/2)]', 'Compression = T/t for a ring 1 m high'],
  },
  spill: {
    seen: 'Water trucks, fish on the way to market in open tanks, and fuel tankers, which have inner walls to calm the liquid.',
    rules: ['Slope of the surface: tan θ = a/g', 'No spill and no dry floor: rise at the rear = aL/(2g)', 'Push on the rear wall = γby²/2'],
  },
  kingpost: {
    seen: 'Old timber floors that were made stronger from below, railway wagons, and glass roofs with thin rods under their beams.',
    rules: ['Post: R = 5wL/8', 'Moment over the post: wL²/32', 'Push in the beam: N = RL/(4a)'],
  },
  spline: {
    seen: 'Ground profiles between survey points, road design software, and the curves of a ship or a car body.',
    rules: ['Middle bend: M = 3(y₀ − 2y₁ + y₂)/(2h²)', 'Spline halfway: (y₀ + y₁)/2 − Mh²/16', 'Parabola halfway: (y₀ + y₁)/2 − (y₀ − 2y₁ + y₂)/8'],
  },
  overload: {
    seen: 'Quarry and logging roads, and highways near ports, where one lane is broken long before the other one.',
    rules: ['Damage of one pass = (W/W₀)⁴', 'Life = design life/(mean damage of a truck)'],
  },
  forklift: {
    seen: 'Warehouses, block plants and building sites. The heavy block at the rear of a forklift is there only to balance the load.',
    rules: ['Balance over the front wheels: Pa = Wb at tipping', 'Rear wheels: R = (Wb − Pa)/L', 'Braking that tips it: d = g(Wb − Pa)/(Wh₁ + Ph₂), with h₁ and h₂ the heights of truck and load'],
  },
  twopumps: {
    seen: 'Water supply stations, where one pump runs at night and a second one starts in the morning, and pumps in the basements of tall buildings.',
    rules: ['Side by side: the flows add at the same head', 'Main: H = lift + kQ²', 'Power given to the water = γQH'],
  },
  drains: {
    seen: 'Road fills on soft ground, container yards and airports on land taken from the sea. Flat plastic drains now do the work of the sand columns.',
    rules: ['d<sub>e</sub> = 1.05s for triangles', 'U<sub>r</sub> = 1 − e<sup>−8T<sub>r</sub>/F</sup>', 'Both ways: 1 − U = (1 − U<sub>r</sub>)(1 − U<sub>v</sub>)'],
  },
  rock: {
    seen: 'Mountain roads where steel plates and nuts dot the rock face, and small pipes stick out of it to let the water run away.',
    rules: ['Down the crack: W sin θ', 'Friction: (W cos θ − uA + T) tan φ′', 'FS = (c′A + friction)/(W sin θ)'],
  },
  fare: {
    seen: 'Studies for new bus lanes, train lines and fares, where planners guess how many drivers will leave the car at home.',
    rules: ['Points: U = −0.05(minutes) − 0.02(pesos)', 'Share of the bus = 1/[1 + e<sup>U(car) − U(bus)</sup>]'],
  },
  price: {
    seen: 'Sales in any store, and suppliers of cement, blocks and steel who lower a price to win a large order.',
    rules: ['Left from each piece = price − cost to make it', 'Rise of the number sold = old rest/new rest − 1'],
  },
  brace: {
    seen: 'Posts in formwork and scaffolds, and columns of steel frames before the roof braces are bolted on. A few loose braces have brought down whole buildings.',
    rules: ['Load that topples it: P<sub>cr</sub> = kh', 'Lean: d = d₀/(1 − P/P<sub>cr</sub>)', 'Force in the spring = k(d − d₀)'],
  },
  grain: {
    seen: 'Roof trusses in old churches and houses, where the sloping rafter sits in a notch of the level tie beam.',
    rules: ['Hankinson: F<sub>θ</sub> = F<sub>c</sub>F<sub>c⊥</sub>/(F<sub>c</sub> sin²θ + F<sub>c⊥</sub> cos²θ)', 'Bearing stress = N/(bd)'],
  },
  quake: {
    seen: 'Road walls, bridge abutments and quay walls. After strong earthquakes many of them stand a little farther forward or lean outward.',
    rules: ['Mononobe and Okabe: P<sub>AE</sub> = ½K<sub>AE</sub>γH²', 'tan ψ = k<sub>h</sub>, with no vertical shaking', 'Sliding: FS = μW/(P<sub>AE</sub> + k<sub>h</sub>W)'],
  },
  creep: {
    seen: 'Low dams and irrigation gates on sandy rivers. Small boils of sand and water below the dam are the first warning.',
    rules: ['Weighted creep: L<sub>w</sub> = Σ upright + ⅓ Σ level', 'Ratio = L<sub>w</sub>/h, not less than the value for the soil'],
  },
  dive: {
    seen: 'Lights in a swimming pool, a fish that sees the whole sky inside one bright circle, and glass fibers that carry the internet.',
    rules: ['Refraction: n sin θ = sin θ<sub>air</sub>', 'Limit: sin θ<sub>c</sub> = 1/n', 'Radius of the circle = h tan θ<sub>c</sub>'],
  },
  blocks: {
    seen: 'Delivery routes, traffic counts at corners, and the choice of a corner for a gas station or a sign.',
    rules: ['Routes: C(east + north, east)', 'Past a corner = routes to it × routes from it', 'Chance = routes past it/all routes'],
  },
  tower: {
    seen: 'Above every high-rise site. The concrete blocks at the end of the short arm are the counterweight, and boards along the long arm show the load allowed at each reach.',
    rules: ['About the front edge of the base: ΣM = 0 when it tips', 'Tipping load falls with 1/(reach − half the base)', 'Without a load: the same about the rear edge', 'Moment in the mast = Pr − (Cc − Jj)'],
  },
  steps: {
    seen: 'In every home and paint shop. The chain or folding bar between the legs looks unimportant until someone leaves it open.',
    rules: ['Whole ladder: ΣM about one foot gives the other foot', 'One leg about the hinge: R<sub>B</sub>a = T(h − t)'],
  },
  strips: {
    seen: 'Walls of gray panels, often cross-shaped, at flyover ramps and bridge ends. The strips are hidden in the fill behind them.',
    rules: ['Pull: T = K<sub>a</sub>γz s<sub>v</sub>s<sub>h</sub>', 'Hold: 2wL<sub>e</sub>γz tan δ', 'Behind the wedge: L<sub>e</sub> = L − (H − z) tan(45° − φ/2)'],
  },
  narrows: {
    seen: 'Old bridges with thick piers, and culverts below roads. In a flood the water stands higher before them than behind them.',
    rules: ['Same energy: y + V²/(2g)', 'Smallest opening: b = Q/√(gy<sub>c</sub>³) with y<sub>c</sub> = ⅔E', 'A choked opening flows at the critical depth'],
  },
  drone: {
    seen: 'Surveys of quarries, road jobs and flooded towns. The software joins hundreds of photos into one map with heights.',
    rules: ['Ground in a photo = H × sensor/focal length', 'Move = ground × (1 − overlap)', 'Time = move/speed'],
  },
  plot: {
    seen: 'House lots with setbacks. The building code asks for open strips at the front, the sides and the rear.',
    rules: ['Lot: S = (w + 2a)(A/w + 2b), with side strips a, front and rear strips b', 'Least where dS/dw = 0: w = √(aA/b)'],
  },
  shore: {
    seen: 'Steel posts under old floors and under fresh concrete beams. Workers turn the screw at the top until the post is tight, and that closes the gap.',
    rules: ['Sag with no prop: 5wL⁴/(384EI)', 'Beam meets the prop: 5wL⁴/(384EI) − RL³/(48EI) = gap + R/k', 'Rigid prop, no gap: R = ⅝wL'],
  },
  sign: {
    seen: 'Large signs along expressways and billboards beside them. After a typhoon some of them lie flat with their block of concrete still attached.',
    rules: ['e = M/W', 'Whole base in contact: e ≤ B/6, q = (P/A)(1 + 6e/B)', 'Partly lifted: contact 3(B/2 − e), q = 2W/(contact × L)'],
  },
  gabion: {
    seen: 'Along mountain roads and river banks. Look for wire boxes full of stones, set back in steps, often with plants that grow through them.',
    rules: ['Unit weight: γ(1 − voids)', 'Push: P<sub>a</sub> = ½K<sub>a</sub>γH², at H/3', 'Sliding: 0.6W/P<sub>a</sub>, overturning: M<sub>W</sub>/(P<sub>a</sub>H/3)'],
  },
  pair: {
    seen: 'Subdivisions and factories that drill their own wells side by side. When a neighbor starts a new pump, the old well may run low.',
    rules: ['One well: s = Q ln(R/r)/(2πkb)', 'Several wells: add the drawdowns', 'k in m/day needs Q in m³/day: 1 L/s = 86.4 m³/day'],
  },
  lights: {
    seen: 'Dips on dark provincial roads. The far side of the dip stays black until the car has almost reached the bottom.',
    rules: ['Light ends in the curve: L = AS²/(120 + 3.5S)', 'Light ends beyond it: L = 2S − (120 + 3.5S)/A', 'Stopping: Vt + V²/(2a), with V in m/s'],
  },
  risk: {
    seen: 'Budgets of public works and house builders. A price with one number hides how unsure it is, and three numbers show it.',
    rules: ['Top of the triangle: 2/(b − a)', 'Chance to go over, x above c: (b − x)²/[(b − a)(b − c)]', 'x below c: 1 − (x − a)²/[(b − a)(c − a)]', 'Mean: (a + b + c)/3'],
  },
  guy: {
    seen: 'Electric poles at the end of a line or at a bend. Look for the slanted wire on the side away from the cables, often with a yellow cover near the ground.',
    rules: ['Horizontal part of the guy force = the pull', 'Force in the guy: T = H/cos θ, θ from the ground', 'Upward pull on the block: U = Hh/a'],
  },
  heat: {
    seen: 'Steam pipes with large U-shaped loops, and rails with small gaps or strong ties. Both keep the heat from pushing things out of line.',
    rules: ['Free growth: αLΔT', 'Held between walls: σ = E(αLΔT − gap)/L', 'It bows at σ = π²E/(L/r)²'],
  },
  swing: {
    seen: 'Loads below a tower crane when the operator stops the boom too fast. Workers hold a tag line to keep the load quiet.',
    rules: ['Speed at the bottom: v = √[2gL(1 − cos θ)]', 'Force there: mg(3 − 2 cos θ)', 'Small swings: 2π√(L/g) for there and back'],
  },
  book: {
    seen: 'Backhoes and trucks that a contractor sells after a few years. The price in the books and the price a buyer pays are seldom the same.',
    rules: ['Straight line: (C − S)/n each year', 'Sum of digits, year j: (n − j + 1)/[n(n + 1)/2] of C − S', 'Double declining: 2/n of what is left'],
  },
  siphon: {
    seen: 'A hose that empties a drum over its rim, and pipes that draw water from a reservoir over the top of a dam without a pump.',
    rules: ['Drop to the outlet = V²/2g + all losses', 'Suction at the summit = its height + V²/2g + losses on the way up', 'Keep the suction below about 8 m of water'],
  },
  ditch: {
    seen: 'Wet farmland and low road shoulders with a ditch every few dozen meters. After a week of rain the ground halfway between them is the softest.',
    rules: ['h² = H² + N(L/2)²/k', 'Each ditch gets NL/2 from each side', 'N and k in the same unit, such as m/day'],
  },
  lift: {
    seen: 'In a glass elevator you can watch the counterweight pass by. It goes down when you go up.',
    rules: ['Side accelerating upward: T = m(g + a)', 'Side accelerating downward: T = m(g − a)', 'Ropes slip when T<sub>large</sub>/T<sub>small</sub> passes e<sup>μθ</sup>'],
  },
  hook: {
    seen: 'Crane hooks and chain links. A hook is thickest on its back and widest at the inside, just where the stress is highest.',
    rules: ['Neutral axis: r<sub>n</sub> = h/ln(r<sub>o</sub>/r<sub>i</sub>), e = R − r<sub>n</sub>', 'σ = P/A + M(r<sub>n</sub> − r)/(Aer)', 'Moment at the back: M = PR'],
  },
  train: {
    seen: 'LRT and MRT lines in Metro Manila. The train hums up to speed, runs for a short while and is soon braking again.',
    rules: ['Speeding up takes V/a and covers V²/(2a)', 'If V is reached: time = D/V + V/(2a) + V/(2b)', 'Distance = area below the speed line'],
  },
  basins: {
    seen: 'Settling ponds in a row and flooded fields that are washed free of salt. The next pond gets worse before it gets better.',
    rules: ['First: dm₁/dt = −km₁, k = Q/V', 'Second: dm₂/dt = km₁ − km₂', 'm₂ = Mkt e<sup>−kt</sup>, largest at t = 1/k'],
  },
  plug: {
    seen: 'The rubber stopper of a bathtub and the ball or flap valve in a toilet tank. The valve in the tank floats once it is lifted and lets the water run.',
    rules: ['Missing pressure: γH × area of the hole', 'Push down = γ(πd²/4)H − γV', 'V: only the part above the floor'],
  },
  seam: {
    seen: 'Road fills across rice land and old river beds. A crack along the edge of the road and a bulge at the toe are early signs.',
    rules: ['Push: P<sub>a</sub> = ½K<sub>a</sub>γH²', 'Hold: strength c × length nH', 'Safety: 2cn/(K<sub>a</sub>γH)'],
  },
  spans: {
    seen: 'Bridges and floor beams that run over several supports. A truck on one span lifts the next span a little.',
    rules: ['M<sub>B</sub> = (w₁L₁³ + w₂L₂³)/[4(2L₁ + 3L₂)]', 'Three equal spans, all loaded: M = wL²/10', 'Load every second span for the largest midspan moment'],
  },
  crank: {
    seen: 'Engines of tricycles, air compressors and piston pumps for water. The piston slows down, stops and comes back.',
    rules: ['Pin: v = rω', 'x = r(1 − cos θ) + l(1 − cos φ), l sin φ = r sin θ', 'v<sub>P</sub> = v sin(θ + φ)/cos φ'],
  },
  circle: {
    seen: 'Town plazas and rotundas where the road goes around a monument. One steady stream in the circle can hold up a whole side road.',
    rules: ['Capacity: c = 1130e<sup>−0.0010v<sub>c</sub></sup>', 'Saturation: x = v/c', 'Keep x below about 0.85'],
  },
  fin: {
    seen: 'The handle of a frying pan and the cooling fins of a motorcycle engine. The far end is cooler than the near one.',
    rules: ['θ″ = m²θ', 'θ = θ₀ cosh m(L − x)/cosh mL', 'Heat: tanh mL times that of an endless rod'],
  },
  pushed: {
    seen: 'Lamp posts, road signs and fence posts after a typhoon. Those with a short foot lean, and the soil in front of them is heaped up.',
    rules: ['Sand pushes back with 3K<sub>p</sub>γz', 'H = γDL³K<sub>p</sub>/[2(e + L)]', 'Largest moment: M = P(e + 2f/3)'],
  },
  barge: {
    seen: 'Crane barges at piers and at bridge sites. Watch the deck lean when the boom swings out to the side.',
    rules: ['GM = KB + BM − KG, BM = B²/(12T)', 'A hanging load acts at the tip of the boom', 'tan θ = wx/[(W + w)GM]'],
  },
  tongs: {
    seen: 'Ice tongs, log tongs and the clamps that lift curbstones and concrete blocks at a building site.',
    rules: ['Chain: T = W/(2 cos α)', 'Moments about the pin of one arm give N', 'The jaws hold if μ is at least W/(2N)'],
  },
  thick: {
    seen: 'Hydraulic cylinders of excavators and the pipes of high-pressure water jets.',
    rules: ['σ at the inside = p(r<sub>o</sub>² + r<sub>i</sub>²)/(r<sub>o</sub>² − r<sub>i</sub>²)', 'σ at the outside = σ at the inside − p', 'Thin wall: σ = pr/t, for t up to about r/10'],
  },
  portal: {
    seen: 'Steel frames of warehouses, covered courts and gas stations. The knees are the deepest part of the frame.',
    rules: ['H = wL²/[4h(2k + 3)], k = (I<sub>beam</sub>/I<sub>column</sub>)(h/L)', 'Knee: M = Hh', 'Middle: M = wL²/8 − Hh'],
  },
  oxygen: {
    seen: 'Rivers and esteros below a town. Fish are missing some way downstream of the outlet, not right beside it.',
    rules: ['dD/dt = k₁L₀e<sup>−k₁t</sup> − k₂D', 'Lowest oxygen where k₁L = k₂D', 'Oxygen = saturation − D'],
  },
  bendflow: {
    seen: 'River bends in a flood. The water stands higher at the outside bank, and that bank is the one that is washed away.',
    rules: ['Difference of level: V²b/(gR)', 'Half of it above the mean level, half below', 'Froude number: V/√(gy)'],
  },
  flap: {
    seen: 'A hanging sign that is hit by a water hose. Flap gates at the end of drain pipes swing open in a similar way.',
    rules: ['Upright plate: F = ρAV²', 'Tilted plate: ρAV² cos θ at right angles to it', 'sin θ = 2ρAV²y/(WL), y = depth of the jet below the hinge'],
  },
  curved: {
    seen: 'Crane hooks, chain links, clamps and the frames of punching machines. Cracks in a hook usually start at the inside.',
    rules: ['r<sub>n</sub> = h/ln(r<sub>o</sub>/r<sub>i</sub>) for a rectangle', 'σ = P/A + M(r<sub>n</sub> − r)/(Aer), M = PR', 'e = R − r<sub>n</sub>'],
  },
  coil: {
    seen: 'Springs of trucks and motorcycles, valve springs, and the isolators under pumps and generators.',
    rules: ['y = 8PD³n/(Gd⁴)', 'τ = [8PD/(πd³)][1 + d/(2D)]', 'Stiffness: k = Gd⁴/(8D³n)'],
  },
  joints: {
    seen: 'Bolted beam-to-column connections of steel buildings, with angles on the web or plates at the end of the beam.',
    rules: ['M at the ends = (wL²/12)/[1 + 2EI/(kL)]', 'Ends and middle together: wL²/8', 'y = 5wL⁴/(384EI) − ML²/(8EI)'],
  },
  surge: {
    seen: 'Tall open tanks near hydroelectric plants, at the end of a long tunnel that comes from the reservoir.',
    rules: ['Rise: z = V(D<sub>t</sub>/D<sub>s</sub>)√(L/g)', 'Period: T = 2π(D<sub>s</sub>/D<sub>t</sub>)√(L/g)', 'Both without friction'],
  },
  slurry: {
    seen: 'Diaphragm walls of deep basements and subway stations. The grabs dig through bentonite slurry, and concrete replaces it later.',
    rules: ['Empty trench: H = 4c/γ', 'With slurry: F = 4c/[(γ − γ<sub>s</sub>)H]', 'Clay with φ = 0: σ = γz − 2c'],
  },
  fall: {
    seen: 'Roof and steel workers who walk far to the side of the point where their lifeline is tied.',
    rules: ['Line: L = √(h² + x²)', 'Drop: y = L − h', 'Speed: v = √(2gy)'],
  },
  track: {
    seen: 'Railway tracks, crane rails on the ground, and long footings that carry columns on soil.',
    rules: ['β = [k/(4EI)]<sup>1/4</sup>', 'y = Pβ/(2k), M = P/(4β)', 'Sleeper: Q = kys'],
  },
  leaves: {
    seen: 'The rear axles of trucks and jeepneys, and trailers. The longest leaf is on top and carries the eyes at the ends.',
    rules: ['σ = 3PL/(2nbt²)', 'y = 3PL³/(8Enbt³)', 'Stiffness: P/y'],
  },
  coast: {
    seen: 'Towns on small islands and along the coast, where wells turned salty after years of heavy pumping.',
    rules: ['1000(z + h) = ρ<sub>s</sub>z', 'z = 40h for sea water of 1025 kg/m³', 'Rise under the well: 40 times the drawdown'],
  },
  stones: {
    seen: 'Road fills, tanks and warehouses on soft clay near rivers and the sea. A vibrating probe pushes the stone into the ground.',
    rules: ['Share: a = (πD²/4)/(0.866s²)', 'Clay: σ<sub>c</sub> = q/[1 + (n − 1)a]', 'S = S₀/[1 + (n − 1)a]'],
  },
  platform: {
    seen: 'Playground platforms, skaters who pull in their arms, and slewing cranes: a load pulled closer to the mast tends to turn faster.',
    rules: ['I<sub>1</sub>ω<sub>1</sub> = I<sub>2</sub>ω<sub>2</sub>', 'I = ½MR² + mr²', 'Friction factor: μ = ω²r/g'],
  },
  darkest: {
    seen: 'Lamps along tunnels, corridors, parking areas and footpaths, where the space between two lamps must not be too dark.',
    rules: ['E = I/x² from each lamp', 'x/(d − x) = ∛(I<sub>1</sub>/I<sub>2</sub>)', 'Least light: (∛I<sub>1</sub> + ∛I<sub>2</sub>)³/d²'],
  },
  chainhoist: {
    seen: 'Car workshops, pump houses and small sites, where one person lifts an engine or a pump.',
    rules: ['Chain over lift: 2R/(R − r)', 'P = W(R − r)/(2R), no friction', 'Real pull: P/efficiency'],
  },
  platehole: {
    seen: 'Bolted joints, hangers and web openings of steel beams. Fatigue cracks often start at a hole.',
    rules: ['Mean: P/[(b − d)t]', 'Largest: K × mean', 'K = 2 + (1 − d/b)³'],
  },
  swungbucket: {
    seen: 'Salad spinners, washing machines, and concrete pipes and piles that are spun in their forms.',
    rules: ['Turning: ρω²(R₂² − R₁²)/2', 'Weight: γh cos θ', 'Least speed: ω² = g/R₁'],
  },
  cranepad: {
    seen: 'Mobile cranes, concrete pumps and drilling rigs that stand on soft ground.',
    rules: ['Mat: P/a²', 'Clay: P/(a + t)²', 'Gravel needed: √(P/q) − a'],
  },
  bounce: {
    seen: 'Tests of sports floors and of rubber. The same series gives the worth of payments that shrink by a fixed share.',
    rules: ['Whole way: H(1 + r)/(1 − r)', 'Whole time: t₁(1 + √r)/(1 − √r), t₁ = √(2H/g)', 'Height after n hits: Hrⁿ'],
  },
  ownlot: {
    seen: 'House lots on a slope, sports grounds and rice terraces, where trucks of soil cost more than digging.',
    rules: ['Cut: LBx²/(2D), x = depth at the high end', 'Fill: LBy²/(2D), y = D − x', 'Balance: x = D/(1 + √s)'],
  },
  brake: {
    seen: 'Winches, hoists and old jeepney hand brakes. The same rule holds a ship with a few turns of rope around a post.',
    rules: ['T<sub>1</sub>/T<sub>2</sub> = e<sup>μβ</sup>, β in radians', '(T<sub>1</sub> − T<sub>2</sub>)D/2 = Wr', 'Lever: PL = T<sub>2</sub>a'],
  },
  springpost: {
    seen: 'Props and formwork posts that only a brace holds, and frames whose columns lean on stiffer walls.',
    rules: ['P<sub>c</sub> = kh', 'Δ = Δ₀/(1 − P/P<sub>c</sub>)', 'Spring force: k(Δ − Δ₀)'],
  },
  whirl: {
    seen: 'Sinks, intakes of pumps and hydroelectric plants, and tanks that are almost empty.',
    rules: ['V·r = constant', 'Drop of the surface: V²/(2g)', 'Core: r = Vr/√(2gd)'],
  },
  buoy: {
    seen: 'Mooring buoys, channel markers and floating fish cages in places with a large tide.',
    rules: ['Loose chain: ρAd = m', 'Tight chain: P = ρgA × rise', 'Largest pull: (ρAH − m)g'],
  },
  lifeline: {
    seen: 'Roof edges, bridge girders and precast floors, where workers hook on and walk along the line.',
    rules: ['2T(s/l) = F', 'l = √(L²/4 + s²)', 'Level part: H = FL/(4s)'],
  },
  instep: {
    seen: 'Light footbridges, long floors of gyms and stands of stadiums, when a crowd walks or jumps in time.',
    rules: ['x = Ft/(2mω), no damping', 'With damping: x = F/(2ζk) · (1 − e<sup>−ζωt</sup>)', 'Acceleration: ω²x'],
  },
  // Plumbing
  daytanks: {
    seen: 'Houses, schools and offices where the street supply is weak or stops for hours. The float switches, the check valve after the pump and the overflow of both tanks are what a plumber checks first.',
    rules: ['Change of the water in a tank = (flow in − flow out) · time', 'Use of a day = persons · 150 L', 'Pump power P = γQH/η'],
  },
  suctionlift: {
    seen: 'Booster pumps beside a ground tank and pumps on a riverbank. A pump that rattles as if it held gravel is short of suction head, and its wheel is soon full of pits.',
    rules: ['NPSH available = (p<sub>air</sub> − p<sub>vapor</sub>)/γ − z − h<sub>f</sub>', 'h<sub>f</sub> = (fL/D + ΣK)V²/2g, with f = 0.025 and ΣK = 4', 'NPSH available must stay above NPSH required'],
  },
  throat: {
    seen: 'Venturi meters in water plants, chlorine and fertilizer injectors, and one way that dirty water is drawn into a line. A hose left in a pail is mostly sucked back when the main loses its pressure.',
    rules: ['Q = A₁V₁ = A₂V₂', 'p₁/γ + V₁²/2g = p₂/γ + V₂²/2g, level pipe without loss'],
  },
  submersible: {
    seen: 'Wells of subdivisions, farms and barangays. The driller pumps the well for a day or more, reads the levels, and from them chooses the pump and the depth to hang it.',
    rules: ['s = Q ln(R/r)/(2πT), confined aquifer (Thiem)', 'Pumping level = level at rest + s', 'P = γQH/η'],
  },
  artesian: {
    seen: 'Flowing wells at the foot of hills and mountains, and valleys where the wells stopped flowing after too many were drilled. The upper part of the casing is sealed with grout so that dirty water cannot run down beside it.',
    rules: ['Water level in the well = level in the hills − i · x', 'Pressure at the ground p = γ(level − ground)', 'Free aquifer: the well shows the water table'],
  },
  arrester: {
    seen: 'Washing machines, dishwashers and flush valves, whose valves shut in a blink. The pipes knock in the wall, and in time the joints leak. The arrester goes as near as possible to the valve that shuts fast.',
    rules: ['Δp = ρaV, faucet shut at once', 'Wave cycle = 4L/a', '½ρALV² = p₀C₀(ln r − 1 + 1/r), with r = p<sub>max</sub>/p₀, absolute pressures'],
  },
  pressuretank: {
    seen: 'Houses with a well or a booster pump and no roof tank. When the air is lost the pump starts at every opening of a tap and burns out. Knock on the tank: it should sound hollow at the top.',
    rules: ['p₁V₁ = p₂V₂ for the air, absolute pressures', 'Starts in an hour = 60/(t<sub>down</sub> + t<sub>up</sub>)', 'Most starts when the use is half of the pump flow'],
  },
  roofpressure: {
    seen: 'Condominiums and hotels: the penthouse complains of a weak shower while the valves of the lowest floors wear out. Tall buildings are split into zones, each with its own tank or regulator.',
    rules: ['p = γh', 'h<sub>f</sub> = 10.67LQ<sup>1.852</sup>/(C<sup>1.852</sup>D<sup>4.87</sup>), with C = 130', 'Pressure at a tap = γ(h − h<sub>f</sub>)'],
  },
  ptrap: {
    seen: 'Under every lavatory, sink and floor drain. The bad smell in a guest bathroom that nobody uses is often just a dry floor drain, and a pail of water cures it.',
    rules: ['Difference of the two levels = pressure in the drain, in mm of water', 'Full trap: greatest suction = H, greatest push = 2H', 'After suction s the seal is H − s/2'],
  },
  strap: {
    seen: 'Old lavatories with the drain through the floor. A loud gurgle at the end of the draining is the sound of a trap that loses its water.',
    rules: ['Flow Q = CA√(2gh), C = 0.5, with the drop added when the pipe is full', 'Pull on the trap = the drop that hangs below it', 'Seal after the pull = H − h/2, and nothing when h reaches H'],
  },
  stack: {
    seen: 'The main soil pipe of any building with toilets on several floors. Too much water in it blows the traps of the lower floors and empties those of the upper ones.',
    rules: ['v = 10.07(Q/D)<sup>0.4</sup>, with Q in L/s and D in mm', 'L = 0.17v², fall to reach that speed, in m', 'Water share r = Q/(vA), kept to about 1/4 to 1/3'],
  },
  drainslope: {
    seen: 'Building drains under the ground floor and the line to the septic tank or the sewer. A plumber sets the slope with a level and a shim, and cleans the clogs where the slope was lost.',
    rules: ['V = R<sup>2/3</sup>S<sup>1/2</sup>/n', 'V of about 0.6 m/s or more keeps the solids moving', 'Drag on the bottom τ = γRS'],
  },
  toilettank: {
    seen: 'Every tank toilet. A flapper that does not seal lets water run to the bowl day and night, and the fill valve that opens by itself gives the leak away. Drops of color in the tank show it.',
    rules: ['Q = CA√(2gy) through the flush valve, C = 0.6', 'Time to fill = V/q', 'Tank level falls by V/A, with A = 0.06 m²'],
  },
  septic: {
    seen: 'Houses and schools without a sewer line. A truck must be able to reach the manholes, and the tank must be pumped on schedule and not when it backs up into the bathroom.',
    rules: ['Sludge and scum = 0.04 m³ · persons · years', 'Time of stay = (V − sludge and scum)/Q', 'Empty it when half is taken, or when the scum is within 7.5 cm of the bottom of the outlet tee (Sanitation Code rules, Chapter XVII)'],
  },
  liftpit: {
    seen: 'Basements with toilets, malls, and houses that lie lower than the street. When the power fails the pit fills, so hospitals and hotels put these pumps on the generator.',
    rules: ['Time to fill = V/q<sub>in</sub>', 'Time to empty = V/(q<sub>pump</sub> − q<sub>in</sub>)', 'Most starts when q<sub>in</sub> = q<sub>pump</sub>/2'],
  },
  drainfield: {
    seen: 'Houses, resorts and farms without a sewer. A strip of greener grass, soft ground or a smell over the trench is the first sign that it no longer takes the water.',
    rules: ['Bottom area = Q/s', 'With standing water: Q = s · L · (B + 2h)', 'At least 1.2 m from the bottom of the trench to the ground water (Sanitation Code rules, Chapter XVII)', 's from the percolation test, for septic tank water'],
  },
  backflow: {
    seen: 'Garden hoses in pails and pools, hand showers that lie in the tub, and hoses that mix pesticides. Laboratories, hospitals and car washes usually need a backflow preventer.',
    rules: ['Water runs back when p is below γ · (height of the water in the pail)', 'H = (1 + fL/D)V²/2g, with f = 0.03', 'Air gap: about 2 times the outlet width, above the rim of the pail'],
  },
  greasetrap: {
    seen: 'Kitchens of restaurants, canteens and food courts. The trap must be skimmed often, every week in a busy kitchen: once the grease layer is thick, everything passes and the building drain clogs.',
    rules: ['v = gΔρd²/(18μ), Stokes, with Δρ = 100 kg/m³', 'Share caught = v/(Q/A), at most 1 (Hazen)', 'Time of stay = volume/Q'],
  },
  heater: {
    seen: 'Storage heaters in houses and hotels. A relief valve that drips each time the heater runs is often a sign that a check valve or a pressure regulator has closed the line and an expansion tank is missing. A worn valve drips too.',
    rules: ['ΔV = V(ρ<sub>20</sub>/ρ<sub>T</sub> − 1)', 'p₀C = p(C − ΔV) for the air, absolute pressures', 'Relief valve: 1,000 kPa and about 99 °C'],
  },
  downspout: {
    seen: 'Every house in the rainy season. Water that runs over the inner edge of a gutter goes into the ceiling and the wall, so the outer edge is set a little lower.',
    rules: ['Q = iA/3600, L/s from mm/h and m²', 'Shallow: Q = 1.7πDh<sup>1.5</sup>, weir', 'Deep: Q = 0.6A√(2gh), orifice'],
  },
  flatroof: {
    seen: 'Roof decks of schools, malls and warehouses after a typhoon, when leaves and plastic bags cover the drains. Look for the scuppers before the rainy season, and clean the strainers.',
    rules: ['Rise of the water = rain − outflow/A', 'Load = γy: 0.98 kPa for 100 mm', 'Scupper: Q = 1.7by<sup>1.5</sup>, y above its sill'],
  },
  wellplume: {
    seen: 'Subdivisions and villages where each lot has its own well and its own septic tank. When people fall sick after heavy rain, the shallow well is tested first.',
    rules: ['v = Ki/n, with porosity n = 0.25', 'Time to the well = x/v', 'Alive after t days: 10<sup>−t/10</sup>'],
  },
  fixtures: {
    seen: 'Sizing the riser of a condominium, the booster pump of a hotel and the water meter of an office. Counting every faucet as open gives pipes that are far too large, with old, still water in them.',
    rules: ['p = t/T, the share of the time that one faucet runs', 'P(m) = C(n, m) p<sup>m</sup>(1 − p)<sup>n − m</sup>', 'Design m: more run less than 1% of the time'],
  },
  // Building parts and site scenes
  oneway: {
    seen: 'Floors of houses, schools and offices where beams run close together in one direction. Look under a school building: the beams are 3 to 4 m apart and the slab between them is about 100 to 125 mm.',
    rules: ['w<sub>u</sub> = 1.2D + 1.6L', 'Over the beams: w<sub>u</sub>l²/11; at midspan: w<sub>u</sub>l²/16', 'Stiffness: h ≥ l/28, both ends continuous'],
  },
  twoway: {
    seen: 'The usual floor between four columns with a beam on each side, as in most three-storey houses and town halls. The shorter bars lie nearer to the face, because they work harder.',
    rules: ['Share of the short way: b⁴/(a⁴ + b⁴)', 'Over the beams: w l²/12 in each direction', 'b/a ≥ 2: one-way slab', 'Stiff beams: h ≥ l<sub>n</sub>(0.8 + f<sub>y</sub>/1400)/(36 + 9β)'],
  },
  floorbeam: {
    seen: 'Any concrete frame before the ceiling is closed. On site, check that the extra top bars run past the column to about a third of the span, and that workers do not step them down.',
    rules: ['w<sub>u</sub> = 1.2w<sub>D</sub> + 1.6w<sub>L</sub>, load of a strip as wide as the spacing', '−M = w<sub>u</sub>l²/11, +M = w<sub>u</sub>l²/16', 'φA<sub>s</sub>f<sub>y</sub>(d − a/2) = M<sub>u</sub>', 'Stiffness: h ≥ l/21'],
  },
  doubly: {
    seen: 'Beams under a low ceiling, over a garage door, or beside columns in an earthquake zone. The architect fixes the depth, so the engineer adds steel at the top and at the bottom.',
    rules: ['Limit: c = 0.375d, steel strain 0.005', 'M<sub>u2</sub> = M<sub>u</sub> − φM<sub>n1</sub>', 'f′<sub>s</sub> = 600(c − d′)/c, at most f<sub>y</sub>', 'A′<sub>s</sub> = M<sub>u2</sub>/[φf′<sub>s</sub>(d − d′)]'],
  },
  bldgcolumn: {
    seen: 'The ground floor of any building: the inner columns are the largest, and they get smaller toward the roof. Adding a floor to an old house loads columns that were never made for it.',
    rules: ['P<sub>u</sub> = (1.2D + 1.6L)·floors·bay²', 'L = L<sub>o</sub>(0.25 + 4.57/√A<sub>I</sub>), with A<sub>I</sub> = 4A<sub>t</sub>; at least 0.40L<sub>o</sub>, or 0.50L<sub>o</sub> for one floor', 'φP<sub>n</sub> = 0.65·0.80[0.85f′<sub>c</sub>(A<sub>g</sub> − A<sub>st</sub>) + f<sub>y</sub>A<sub>st</sub>]'],
  },
  flatplate: {
    seen: 'Condominiums and parking floors with a flat ceiling. Look for drop panels or wide column heads: they are there to stop the column from punching through.',
    rules: ['b<sub>o</sub> = 4(c + d)', 'V<sub>u</sub> = w<sub>u</sub>[l² − (c + d)²]', 'φV<sub>c</sub> = 0.75·0.33√f′<sub>c</sub>·b<sub>o</sub>d for a small square column', 'Stiffness: h ≥ l<sub>n</sub>/33'],
  },
  stair: {
    seen: 'The stairs of every school, office and house. Measure one: two risers and a tread should come close to 630 mm. A riser that differs from the others makes people trip.',
    rules: ['Level span L = n·T', 'Slab on the level: 24t·√(R² + T²)/T; steps: 24R/2', 'M<sub>u</sub> = w<sub>u</sub>L²/8', 'Comfort: 2R + T of about 600 to 650 mm'],
  },
  steelbeam: {
    seen: 'Mezzanines, warehouses and office towers. Bouncy steel floors are strong enough but too shallow: the sag, not the strength, decides many of them.',
    rules: ['M<sub>u</sub> = w<sub>u</sub>L²/8', 'φM<sub>p</sub> = 0.90F<sub>y</sub>Z<sub>x</sub>, top flange held', 'Sag = 5wL⁴/(384EI), at most L/360 under the live load'],
  },
  weld: {
    seen: 'Brackets for crane rails, signs, canopies and water tanks. Inspectors measure the leg with a small gauge and look for cracks at the ends of the weld.',
    rules: ['Direct: P/ΣL<sub>w</sub>', 'Turning: f<sub>x</sub> = Ty/I<sub>p</sub>, f<sub>y</sub> = Tx/I<sub>p</sub>', 'f = √[f<sub>x</sub>² + (f<sub>d</sub> + f<sub>y</sub>)²]', 'Weld: 0.75·0.60·482·0.707w, in N/mm'],
  },
  girder: {
    seen: 'Girders on trailers at night, on the way to a flyover. In the yard they bow upward by some centimeters, because the strands are low and the deck is not there yet.',
    rules: ['f = P/A ± Pe·y/I ∓ M·y/I', 'Yard: P at first and own weight only', 'Traffic: P less the losses, and all loads'],
  },
  roof: {
    seen: 'Every strong typhoon in the Philippines: sheets peel first at the eaves, corners and ridge. Closer screws and purlins along the edges cost little, and shutters keep the windows whole.',
    rules: ['q = 0.613K<sub>z</sub>K<sub>d</sub>V², V in m/s', 'Lift = q(GC<sub>p</sub> + GC<sub>pi</sub>) − 0.9 of the sheet', 'Pull on a screw = lift × purlin spacing × screw spacing'],
  },
  canal: {
    seen: 'Canals beside the streets of a town in the rainy season. When they overflow, check first for garbage, then for new roofs and parking lots upstream that send more water at once.',
    rules: ['Q = CiA/360, with C = 0.80', 'V = R<sup>2/3</sup>S<sup>1/2</sup>/n, n = 0.015', 'Full: Q = bH·V'],
  },
  clay: {
    seen: 'Towns on river deltas and old rice land. Doors that jam, a ground floor that is now below the street and pipes that shear off at the wall all tell that a building has gone down more than the ground around it.',
    rules: ['Net pressure = q − γD', 'Δσ = q<sub>net</sub>BL/[(B + z)(L + z)]', 'S = C<sub>c</sub>H/(1 + e₀)·log[(σ′₀ + Δσ)/σ′₀]', 'It floats when γ<sub>w</sub>D &gt; q'],
  },
  pour: {
    seen: 'The morning of a big pour: the pump is ready, two trucks are stuck in traffic, and the foreman watches the edge of the slab. Good planners call the plant for the distance and the number of trucks.',
    rules: ['V = 1.05At', 'Time to unload u = 6/pump rate', 'Trucks = (trip + u)/u, rounded up', 'Waiting = (trip + u)/N − u'],
  },
  height: {
    seen: 'Checking the height of a tower near an airport, of a chimney, or of the building next door before a crane is set up. The same sights show if a wall leans.',
    rules: ['h = D(tan a + tan b)', 'Error: D·δa/cos²a, δa in radians'],
  },
};
