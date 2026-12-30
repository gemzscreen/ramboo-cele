// The version history shown on the About page, in plain words. CHANGELOG.md has the full notes.
// Newest first. Stage 2 checks that every version from v0.1.0 on is here, with the date in CHANGELOG.md.
export const RELEASES = [
  { version: '1.160.0', date: '2026-12-30', title: 'Eight new PSAD situations, fifth set by board trend', points: [
    'Structures and steel: a cable with a girder, crossed diagonals, a tank wall, floor beams and plug welds.',
    'Strength and concrete: a rubber pad, a strip on a drum and the ductility of a beam.',
  ] },
  { version: '1.159.0', date: '2026-12-30', title: 'Eight new HGE situations, seventh set by board trend', points: [
    'Hydrostatics: a gauge above its pipe, a box with a riser, a dam with drains, crest boards and a tide gate.',
    'Fluid flow: a conical tank, a sudden widening and a pond that empties through a pipe.',
  ] },
  { version: '1.158.0', date: '2026-12-30', title: 'Sixteen new MSTE problems, third set by board trend', points: [
    'Construction management: mixers, scrapers, crusher, compressed air, progress, posts, a casing and a bonus.',
    'Economics, physics and safety: a scholarship fund, a toll, flat interest, a crest, beats, bags and an air cylinder.',
  ] },
  { version: '1.157.0', date: '2026-12-30', title: 'Nine new HGE situations, mostly soil mechanics', points: [
    'Stresses in soil: layers with given voids, four columns, damp soil and two footings side by side.',
    'Soil and water: a tailings pond, sand of two minerals, quick tests, a slip plane and a loaded ram.',
  ] },
  { version: '1.156.0', date: '2026-12-30', title: 'Eight new HGE situations: hydrostatics, flow and soil, second set', points: [
    'Hydrostatics: a tank of two half-spheres, a tank held by rods, a wooden pipe with hoops and a sandbag dike.',
    'Fluid flow and soil: an orifice plate, one pipe for two, the falling cone test and a stressed sand element.',
  ] },
  { version: '1.155.0', date: '2026-12-30', title: 'Eight new PSAD situations: structures, steel and concrete', points: [
    'Theory of structures: a K-truss, a hinge that sinks, a propped cantilever and a cable with uneven supports.',
    'Steel and concrete: load stiffeners, a ring of anchor bolts, a weld on three sides and a concrete hanger.',
  ] },
  { version: '1.154.0', date: '2026-12-30', title: 'Eight new HGE situations: hydrostatics, flow and soil', points: [
    'Hydrostatics: a tank with a conical bottom, a gate shut by its weight, a tunnel plug and a dam on buttresses.',
    'Fluid flow and soil: choosing a pipe, a narrowing riser, a closed-drain test and wet clay mixed with sand.',
  ] },
  { version: '1.153.0', date: '2026-12-30', title: 'Eight new PSAD situations: structures and steel, second set', points: [
    'Theory of structures: a beam on slings, a short column, a long movable load, a fixed beam and a two-hinged arch.',
    'Steel: a shear plate with bolts, an unbraced beam with an end moment and a box column.',
  ] },
  { version: '1.152.0', date: '2026-12-30', title: 'Sixteen new MSTE problems', points: [
    'Construction management: float, reused forms, maturity, a concrete pump, a busy hoist and the labor peak.',
    'Physics, safety and economy: buffers, generators, steam, radar, motors, a forklift, tunnel air, blasting, a new wall and a solar roof.',
  ] },
  { version: '1.151.0', date: '2026-12-30', title: 'Eight new HGE situations: hydrostatics and soil', points: [
    'Hydrostatics: a parabolic dam face, a V-shaped trough with ties, a gauge with two liquids and a half-round plate.',
    'Soils: a fill after rain, relative density from dry unit weights, sand after digging and a long dike on clay.',
  ] },
  { version: '1.150.0', date: '2026-12-30', title: 'Eight new PSAD situations: concrete and strength of materials', points: [
    'Reinforced concrete: compression steel, punching of a flat slab, a column to be sized, a trapezoidal beam and sloping stirrups.',
    'Strength of materials: stresses where web meets flange, a shaft with two gears and a beam with a loaded overhang.',
  ] },
  { version: '1.149.0', date: '2026-12-30', title: 'Eight new HGE situations: flow and soil', points: [
    'Fluid flow: a pipeline over a hill, a V-shaped road ditch and the jet from a hole in a tank.',
    'Soils: three triaxial test situations, a clay core that dries, and clay between two water levels.',
  ] },
  { version: '1.148.0', date: '2026-12-30', title: 'Eight new PSAD situations: structures and steel', points: [
    'Theory of structures: a truss with a sloping top chord, a wheel on a two-span beam, a stair stringer and a shed with knee braces.',
    'Steel: a welded angle, a column with beams on three sides, a beam with bolt holes and a bay braced by rods.',
  ] },
  { version: '1.147.0', date: '2026-12-30', title: 'Sixteen new MSTE problems by board share', points: [
    'Construction management: chance to finish on time, crews that overlap, truckloads, wheel grip, slipforming, pile rigs, progress curves and more.',
    'Safety and economics: the hidden cost of an accident, a scaffold on wheels, a better motor, two paints and a bond issue.',
  ] },
  { version: '1.146.0', date: '2026-12-30', title: 'More past boards counted, eight new HGE situations', points: [
    'Board trend sets for PSAD now follow 12 past sittings, May 2019 to March 2026, by our own count. MSTE and HGE follow 7.',
    'A gate on a cable, a canal end plate, a dam with uplift, a barometer on a mountain, two soil samples, a triaxial test and a load on layered ground.',
  ] },
  { version: '1.145.1', date: '2026-12-30', title: 'Corrections from the code check', points: [
    'Notched timber joist: the notch factor is now squared, as in the 2015 American wood standard. The old formula gave too much strength. The wood chapter of NSCP 2015 was not read for this fix.',
    'Five section and table numbers corrected in the earthquake, wind and wall problems.',
    'Drain field: it now fails with less than 1.2 m of soil above the ground water, as the rules of the Sanitation Code ask. Before, it only warned.',
    'Septic tank: look inside at least once a year. Water heater: the result now mentions a mixing valve from 49 °C.',
  ] },
  { version: '1.145.0', date: '2026-12-30', title: 'Donate with GCash or Maya', points: [
    'The About page has a QR code for donations from GCash, Maya or a bank app, beside the Ko-fi link.',
    'A button saves the code, for visitors who read the page on the same phone. Donations stay optional and unlock nothing.',
  ] },
  { version: '1.144.0', date: '2026-12-29', title: 'Live figures sorted by topic', points: [
    'Each subject has topic buttons, and each topic is split into subtopics: slabs, beams, columns, welds, bolts, torsion, gates, walls and so on.',
    'Fifteen figures from real buildings and jobs: slabs, floor beam, column, stair, steel beam, weld, bridge girder, roof in a typhoon, street canal, building on clay, concrete pour.',
  ] },
  { version: '1.143.0', date: '2026-12-29', title: 'More plumbing, with roof drainage', points: [
    'Nine more figures on the Plumbing tab: gutter and downspout, flat roof with a clogged drain, lift pit, drain field and grease trap.',
    'Also a hose that sucks dirty water back, a water heater with an expansion tank, a well near a septic tank, and faucets used together.',
  ] },
  { version: '1.142.0', date: '2026-12-28', title: 'Plumbing, a new tab of live figures', points: [
    'Fourteen figures with water that moves: tanks and pumps, deep and artesian wells, Bernoulli, water hammer, a pressure tank and a roof tank.',
    'P-trap, S-trap, soil stack, sloping drain, toilet tank and septic tank. The tab is beside HGE on the Live page.',
  ] },
  { version: '1.141.1', date: '2026-12-26', title: 'A clearer mark on the live figures', points: [
    'The green mark on a card now reads Solved: it means that you solved the challenge of that figure.',
    'A note above the cards says that every figure passes the same tests, with or without the mark.',
  ] },
  { version: '1.141.0', date: '2026-12-25', title: 'Eight new water and soil situations', points: [
    'A flood barrier held down by the water, a shaft spillway, a dam with a clay core and a pipe spun in its form.',
    'A triaxial sample checked for air, a pile with a rock socket, a footing above two clays and a bank when a lake drops fast.',
  ] },
  { version: '1.140.0', date: '2026-12-25', title: 'Eight new structural situations', points: [
    'A winch with two pairs of gears, a steel beam beside an old timber beam, a lattice tower in the wind and bars that stop early in a beam.',
    'A prestressed beam with ordinary bars, a pipe welded all around, the block of a guy wire and a rebound hammer corrected with cores.',
  ] },
  { version: '1.139.0', date: '2026-12-25', title: 'Six new live figures', points: [
    'A chain hoist with two wheels, a hole in a pulled plate and a bucket swung in a circle.',
    'A crane foot on gravel, a ball that bounces lower each time and a sloping lot made level with its own soil.',
  ] },
  { version: '1.138.0', date: '2026-12-25', title: 'Sixteen new mathematics, surveying and transportation problems', points: [
    'A ball that bounces lower each time, a round tank that fills, a floor that shakes under a machine and a pit with nine measured depths.',
    'A tower behind a fence, a left-turn lane, a counterweight on a roof and a sloping lot made level with its own soil.',
  ] },
  { version: '1.137.0', date: '2026-12-25', title: 'Eight new water and soil situations', points: [
    'A bucket swung in a circle, an opening closed with timber logs, a leak in a water main and a raft of bamboo.',
    'Sand pumped as fill, a sand cover on a plastic sheet, a crane foot on gravel and a consolidation test with the root of time.',
  ] },
  { version: '1.136.0', date: '2026-12-25', title: 'Eight new structural situations', points: [
    'A chain hoist, a bar with a hole, a joint where three members meet and a column bent about both axes.',
    'A prestressed tie, a base plate with a large moment, a footing pushed sideways and the loading rate of cylinder tests.',
  ] },
  { version: '1.135.0', date: '2026-12-25', title: 'Six new live figures', points: [
    'The band brake of a winch, a post that only a spring holds and a footbridge pushed in step.',
    'A whirl over an outlet, a buoy on a chain when the tide rises and a horizontal lifeline that stops a fall.',
  ] },
  { version: '1.134.0', date: '2026-12-25', title: 'Sixteen new MSTE problems', points: [
    'Volume of a tent from its cuts, a parabola-shaped plate, a bridge pushed at its own frequency and a sign that swings.',
    'Passing a slow truck, gaps for a truck at a side road, bids judged by quality and price, damp sand and two safety problems.',
  ] },
  { version: '1.133.0', date: '2026-12-25', title: 'Eight new water and soil situations', points: [
    'A whirl over an outlet, a dam in an earthquake, a block that holds a bend and a buoy on a chain.',
    'A falling weight that packs sand, silt that collapses when wet, sand in an earthquake and a pit kept dry by wells.',
  ] },
  { version: '1.132.0', date: '2026-12-24', title: 'Eight new structural situations', points: [
    'A concrete ring under a tank, a footing that turns, a winch brake and a truss with camber.',
    'Solar panels in a typhoon, a tie that carries a floor, a beam with a duct and a post that can buckle two ways.',
  ] },
  { version: '1.131.0', date: '2026-12-24', title: 'Six new live figures', points: [
    'A rail on ballast, a leaf spring and stone columns in soft clay.',
    'A well near the coast, a walk on a turning platform and the darkest point between two lamps.',
  ] },
  { version: '1.130.0', date: '2026-12-24', title: 'Sixteen new MSTE problems', points: [
    'A sight over a hill, trains at one platform, a road between two rivers and waves that bend.',
    'A high or low dike, a stone ditch, two crews on a pipeline and a machine with a ground fault.',
  ] },
  { version: '1.129.0', date: '2026-12-24', title: 'Eight new water and soil situations', points: [
    'A ram pump, a well near the coast, a wave after a gate closes and a floating dock with a ship.',
    'Stone columns, rain that soaks into dry soil, a pier with a bell and a pressuremeter test.',
  ] },
  { version: '1.128.0', date: '2026-12-24', title: 'Eight new structural situations', points: [
    'Bolts of a tank lid, a leaf spring, a rail on ballast and a truck that brakes.',
    'A beam cut and welded higher, a short beam between shear walls, a bolt near an edge and a pile in slings.',
  ] },
  { version: '1.127.0', date: '2026-12-24', title: 'Six new live figures', points: [
    'Drag a strongly curved bar, a coil spring and a beam whose end connections give a little.',
    'Watch the water swing in a surge tank, slurry hold a deep trench open and a worker swing on a lifeline.',
  ] },
  { version: '1.126.0', date: '2026-12-24', title: 'Sixteen new mathematics, surveying and construction problems', points: [
    'Two boats on crossing courses, rain that fades, a fall with air drag, a crash at a corner and the draft of a chimney.',
    'A loan with a large last payment, a higher fare, a curve past an old tree, a crack measured by sound and a swing fall.',
  ] },
  { version: '1.125.0', date: '2026-12-24', title: 'Eight new hydraulics and geotechnical situations', points: [
    'A surge tank, the backwater above a dam, a sloping tube on a well, a jump held by blocks and a reservoir that fills with silt.',
    'The falling level in a standpipe, the settlement of one pile and a trench that slurry holds open.',
  ] },
  { version: '1.124.0', date: '2026-12-24', title: 'Eight new structural situations', points: [
    'The curved bar of a hook, a helical spring, a beam with elastic end connections and a bucket that unwinds its rope.',
    'An interior panel of a flat plate, the lacing of a column, the drift of a storey and the anchor of a tendon.',
  ] },
  { version: '1.123.0', date: '2026-12-24', title: 'Six new live figures', points: [
    'Drag lifting tongs, a thick pipe under pressure, a frame on two hinges and a plate that hangs in a jet.',
    'Watch the oxygen in a river below a sewer outlet, and the water that climbs the wall in a canal bend.',
  ] },
  { version: '1.122.0', date: '2026-12-24', title: 'Sixteen new mathematics, surveying and construction problems', points: [
    'Cement in a silo, the cheapest speed of a tugboat, oxygen in a river, levels by satellite and a drill hole to a tunnel.',
    'A short traffic count, an escape ramp for trucks, a floor with beams, paint for steel and lifting by hand.',
  ] },
  { version: '1.121.0', date: '2026-12-24', title: 'Eight new water and soil situations', points: [
    'A canal bend, a plate that hangs in a jet, a bulging aquarium window, a pressure tank and a pump on a mountain.',
    'A footing under a leaning load, a narrow fill between a wall and rock, and the clay liner of a landfill.',
  ] },
  { version: '1.120.0', date: '2026-12-24', title: 'Eight new structural situations', points: [
    'Tongs that lift a block, a thick-walled pipe, a frame on two hinges and a floor that carries earthquake force to the walls.',
    'A deep beam as struts and a tie, a tee hanger with prying, a plain concrete footing and the web of a prestressed beam.',
  ] },
  { version: '1.119.0', date: '2026-12-24', title: 'Six new live figures', points: [
    'Move the supports of a beam over three spans, turn a crank and its piston, and load a roundabout.',
    'Cool a hot rod, push a pile sideways and swing the crane of a floating barge.',
  ] },
  { version: '1.118.0', date: '2026-12-24', title: 'Sixteen new mathematics, surveying and construction problems', points: [
    'A bowl-shaped roof, water on a sagged roof, a lifting magnet, a hot rod, a wind turbine and a lot with one side not measured.',
    'A roundabout, a pavement slab, an admixture, the spiral of a column, a shared saving and ear plugs.',
  ] },
  { version: '1.117.0', date: '2026-12-24', title: 'Eight new hydraulics and soil situations', points: [
    'A pile pushed sideways, a pile load test, a berm that holds a slope, and a wall with two layers of sand.',
    'Water pressed into rock, stones on a river bed, a mixing basin of a water plant, and a crane barge.',
  ] },
  { version: '1.116.0', date: '2026-12-24', title: 'Eight new structural situations', points: [
    'A beam over three spans, a strip of two metals, the crank of a compressor, and a column in shear.',
    'The web of a plate girder, the gap between two buildings, a ring footing, and prestress over two spans.',
  ] },
  { version: '1.115.0', date: '2026-12-24', title: 'Six new live figures', points: [
    'An elevator with its counterweight, a hook that is bent open, and a train between two stations.',
    'Salt that moves through two basins, a ball that closes a hole in a tank, and an embankment on soft clay.',
  ] },
  { version: '1.114.0', date: '2026-12-24', title: 'Sixteen new mathematics, surveying and construction problems', points: [
    'A storm drain, an oil film, a falling sandbag, two basins, test holes for water, solar lamps, a screw jack and a city train.',
    'An old map, fly ash in concrete, roofing sheets, a contractor who is paid late, the best pipe and solvent vapors.',
  ] },
  { version: '1.113.0', date: '2026-12-24', title: 'Eight new hydraulics and geotechnical situations', points: [
    'Ditches in a wet field, a dam on layered sand, an embankment on a clay seam and a tower footing that is pulled up.',
    'A ball that plugs a tank, sand filters, a ship propeller and a canal that ends in a free fall.',
  ] },
  { version: '1.112.0', date: '2026-12-24', title: 'Eight new structural situations', points: [
    'Two load tests of a footbridge, a lifting ring, an elevator with a counterweight and the railing of a balcony.',
    'A bearing wall, a pipe column filled with concrete, a mat under three rows of columns and the camber of a prestressed beam.',
  ] },
  { version: '1.111.0', date: '2026-12-24', title: 'Six new live figures', points: [
    'A pole held by a guy, a hot pipe between two walls and a load that swings on a crane.',
    'The value of a machine over the years, a siphon over a hill and the water between two ditches.',
  ] },
  { version: '1.110.0', date: '2026-12-24', title: 'Sixteen new mathematics, surveying and construction problems', points: [
    'A chain that slides off a table, light in a lake, pump life, strain gauges, a transformer and a truck on a long grade.',
    'Sand around a pipe, lapped bars, an asphalt paver, vibration of hand tools and the price worth paying for a machine.',
  ] },
  { version: '1.109.0', date: '2026-12-24', title: 'Eight new hydraulics and geotechnical situations', points: [
    'Water between glass plates, plate on an oil film, barge with a half-full tank, jet pump and water for a town.',
    'Plasticity chart, two footings on clay and a retaining wall with a key.',
  ] },
  { version: '1.108.0', date: '2026-12-24', title: 'Eight new structural situations', points: [
    'Girder without diagonals, sun-warmed bridge, tapered rod, gate hinges and a roller at a step.',
    'Crane runway beam, concrete stair and a water tank with wound wires.',
  ] },
  { version: '1.107.0', date: '2026-12-24', title: 'Six more live figures', points: [
    'Beam with a late prop, road sign in the wind and a gabion wall.',
    'Two wells near each other, headlights in a dip at night and the risk of a budget.',
  ] },
  { version: '1.106.0', date: '2026-12-24', title: 'Sixteen new MSTE problems', points: [
    'Fuel on a dipstick, best height of a lamp, sinking sensor, wavelength, fatigue under trucks, paired test, triangular distribution and conveyor power.',
    'Volume from a grid, use of berths, rent paid ahead, fence posts, riprap, rain days, time to empty a floor and sag curves at night.',
  ] },
  { version: '1.105.0', date: '2026-12-24', title: 'Eight new hydraulics and geotechnical situations', points: [
    'Settling basin, street gutter, block lifted by an air bag and two wells near each other.',
    'Final settlement from readings, pile that is pulled up, gabion wall and a pipe in a trench.',
  ] },
  { version: '1.104.0', date: '2026-12-24', title: 'Eight new structural situations', points: [
    'Beam on an elastic prop, channel that twists, tube on a metal core and a pipe with a slotted end.',
    'Wall under roof beams, prestressed beam with no tension, round footing and a chiller in an earthquake.',
  ] },
  { version: '1.103.0', date: '2026-12-24', title: 'Six new live figures, 150 in all', points: [
    'Move the trolley of a tower crane, climb a step ladder, lengthen the strips behind a wall or narrow a stream below a bridge.',
    'Fly a survey drone and find the smallest lot for a building.',
  ] },
  { version: '1.102.0', date: '2026-12-24', title: 'Sixteen new single problems in MSTE', points: [
    'Mathematics, surveying and transportation: the smallest lot, a coasting barge, a survey drone, a railway curve and a runway.',
    'Economics, physics, materials and safety: missed deposits, a road mirror, heat in a thick pour and gamma rays.',
  ] },
  { version: '1.101.0', date: '2026-12-24', title: 'Eight new situations in HGE', points: [
    'Soil: a wall held by steel strips, a driven pile, water in a sand layer, a slope in an earthquake, and a fill raised slowly on clay.',
    'Water: a canal that narrows at a bridge, a tank pulled up a ramp, and a sprinkler.',
  ] },
  { version: '1.100.0', date: '2026-12-24', title: 'Eight new situations in PSAD', points: [
    'Structures: a truss bridge under a moving load, a tower crane, and a column that holds its neighbors upright.',
    'Materials: a key in a shaft, and a pull bar bent around a pipe.',
    'Concrete, codes and testing: a beam at the edge of a floor, a column that the wind lifts, and a bar pulled out of concrete.',
  ] },
  { version: '1.99.0', date: '2026-12-24', title: 'Six new live figures', points: [
    'A post held by a spring, a strut on a timber beam and a wall in an earthquake.',
    'Water that creeps below a dam, light from under water and routes on a street grid.',
  ] },
  { version: '1.98.0', date: '2026-12-24', title: 'Sixteen new single problems in MSTE', points: [
    'Mathematics: a limit, a Laplace transform, an exact equation, floods, street routes and the three-eighths rule.',
    'Physics: an insulated pipe, a lamp under water and a damaged cable.',
    'Transportation, construction and materials: signals, speeds, hauling, pumping, asphalt, rust and wood.',
  ] },
  { version: '1.97.0', date: '2026-12-24', title: 'Eight new situations in HGE', points: [
    'Soil: a wall in an earthquake, clay treated with lime, a footing with moments both ways, a stony fill, a consolidation test, and seepage below a dam.',
    'Water: a pressure test of a pipeline, and a main that serves houses along its length.',
  ] },
  { version: '1.96.0', date: '2026-12-24', title: 'Eight new situations in PSAD', points: [
    'Mechanics: a post held by a spring, a cantilever loaded near the wall, and a beam with a hung span.',
    'Design and codes: least depth of beams, a timber strut, a masonry lintel, a prestressed cantilever, and two uneven columns on one footing.',
  ] },
  { version: '1.95.0', date: '2026-12-24', title: 'Six new live figures', points: [
    'Structures and soil: a forklift that may tip, sand drains that speed up settlement, and a rock held by bolts.',
    'Water, roads and money: two pumps side by side, bus or car, and what a lower price really costs.',
  ] },
  { version: '1.94.0', date: '2026-12-24', title: 'Sixteen new single problems in MSTE', points: [
    'Mathematics: a melting ball, a leaking tank, a reservoir level read backward, and three numerical methods.',
    'Field work: the corner of a curve, the error of a height, curb inlets, a cement-treated base, a busy sidewalk and more.',
  ] },
  { version: '1.93.0', date: '2026-12-24', title: 'Eight new situations in HGE', points: [
    'Soil: a rock block held by bolts, a layer of fill from trucks, sand drains, and a footing on sand above weaker clay.',
    'Water: an intake dam for the dry season, two pumps side by side, a weir with a step, and a bridge on pontoons.',
  ] },
  { version: '1.92.0', date: '2026-12-24', title: 'Eight new situations in PSAD', points: [
    'Mechanics: a forklift that may tip, a hole punched through steel, and a tied arch bridge.',
    'Design and codes: the stem of a retaining wall, a gusset plate, a tendon that slips, a tank on a roof in an earthquake, and a cylinder test.',
  ] },
  { version: '1.91.0', date: '2026-12-24', title: 'Six more live figures', points: [
    'Drag a rope around a bollard, the crown of an arch dam, the water in a tank on a truck, and the foot of a king post.',
    'Also new: a curve through three points that you can move, and a road that wears out under overloaded trucks.',
  ] },
  { version: '1.90.0', date: '2026-12-24', title: 'Fourteen new single problems in MSTE', points: [
    'New: concrete of a stair, roofing sheets, a crest curve, overloaded trucks, a blend of two asphalts, a cubic spline, a quarry, a rock cut, and six more.',
    'Two problems that repeated older ones were taken out.',
  ] },
  { version: '1.89.0', date: '2026-12-24', title: 'Eight new situations in HGE', points: [
    'Hydraulics: a panel held by props, the ring of an arch dam, a tank that fills and drains at once, a tank on a truck that spills, and a spinning pipe.',
    'Geotechnics: an influence chart for stress, the loosest and densest state of sand, and the strength that clay gains under a fill.',
  ] },
  { version: '1.88.0', date: '2026-12-24', title: 'Eight new situations in PSAD', points: [
    'Structures and mechanics: a timber beam with a king post, a braced frame, a band brake, and a glued joint that slants.',
    'Design: the flange plates of a moment connection, a corbel, a precast plank with a topping, and a tower footing that is pulled up.',
  ] },
  { version: '1.87.0', date: '2026-12-24', title: 'Six more live figures, 126 in all', points: [
    'Raise the water until a buried tank floats, move a mark through the focal point of a lens, and find the best height for a lamp.',
    'Roll a wheel over a buried pipe, share a load between two beams that cross, and see the work of a winch as an area.',
  ] },
  { version: '1.86.0', date: '2026-12-24', title: 'Twelve new single problems in MSTE', points: [
    'Construction: the best mix of two products, bid or not, light for night work, a panel in the wind, and a hoist.',
    'Economics, mathematics and transportation: a discount for early payment, a water main in two stages, a winch and its chain, the strongest beam from a log, a control chart, a lens, and the buses of a route.',
  ] },
  { version: '1.85.0', date: '2026-12-24', title: 'Eight new situations in HGE', points: [
    'Hydraulics: a mercury gauge between two pipes, a half-round shell under water, road culverts in a flood, a Pitot tube, and a buried tank that wants to float.',
    'Soil: a wheel over a buried pipe, dense sand in a shear box, and earth from a borrow pit to a fill.',
  ] },
  { version: '1.84.0', date: '2026-12-24', title: 'Eight new situations in PSAD', points: [
    'Structures: two beams that cross, a fixed beam with a sinking end, a step ladder, and a long rod in a shaft.',
    'Design: a force at an angle to welds, a bearing plate, a construction joint in shear, and the footing of a road sign.',
  ] },
  { version: '1.83.0', date: '2026-12-24', title: 'Six more live figures, 120 in all', points: [
    'Structures: a load on two cables, and a stiff bar on two rods.',
    'Water: lock gates, and a river that rises over its bank.',
    'Mathematics and management: a boat across a river, and the best size of an order.',
  ] },
  { version: '1.82.0', date: '2026-12-24', title: 'Eight new situations in HGE', points: [
    'Water: a float that opens a plate, a pair of lock gates, a pipeline on the sea bed, a river over its bank, and a raised channel bed.',
    'Soil: a cone penetration test, friction piles in clay, and soil in a flask.',
  ] },
  { version: '1.81.0', date: '2026-12-24', title: 'Twelve new single problems in MSTE', points: [
    'Management and safety: crews for rows of houses, cement orders, a crane mat, and dust in a shift.',
    'Physics and materials: a boat across a river, the current of a motor, and the maturity of concrete.',
    'Economics and mathematics: the best life of a machine, continuous interest, a shell, an arch, and a sample of bolts.',
  ] },
  { version: '1.80.0', date: '2026-12-24', title: 'Eight new situations in PSAD', points: [
    'Structures: a truss that sticks out from a wall, a beam with a moment at one support, a load on two cables, and a stiff bar on two rods.',
    'Design: bolts in tension and shear at once, a beam with bars in two layers, the punching load of a footing, and a shrunk steel tire.',
  ] },
  { version: '1.79.0', date: '2026-12-24', title: 'Eight new situations in HGE', points: [
    'Water: a manometer with two mercury loops, the seal of a cofferdam, a platform on drums, and a trapezoidal canal.',
    'Soil: a raft in a basement, a triaxial test with falling side pressure, a blend of two soils, and preloaded clay.',
  ] },
  { version: '1.78.0', date: '2026-12-24', title: 'Six more live figures, 114 in all', points: [
    'Structures: a car over a hill, two pipes in a bin, and a shaft held at both ends.',
    'Water and calculus: a marker post in a river, a sector gate, and the shortest prop over a fence.',
  ] },
  { version: '1.77.0', date: '2026-12-24', title: 'Eight new situations in PSAD', points: [
    'Structures and mechanics: a triangular load, a frame with fixed feet, a car over a hill, two pipes in a bin, and a shaft fixed at both ends.',
    'Design: cover plates on a steel beam, shear lag in two angles, and a continuous concrete beam by coefficients.',
  ] },
  { version: '1.76.0', date: '2026-12-24', title: 'Eight new situations in HGE', points: [
    'Water: a sector gate, oil over water, a gate on three beams, a hinged pole, and a short pipe with a valve and bends.',
    'Soil: clay below a lake, soft clay under a road fill, and clay that swells.',
  ] },
  { version: '1.75.0', date: '2026-12-24', title: 'Twelve new single problems in MSTE', points: [
    'Construction management and safety: overtime, machine hour, crane bucket, fall arrest, and work in the heat.',
    'Physics, economics and calculus: a crate on a braking truck, power factor, a falling pole, a debt, after-tax worth, a prop, and a basin.',
  ] },
  { version: '1.74.0', date: '2026-12-24', title: 'Six more live figures, 108 in all', points: [
    'Structures: a crate that slides or tips, a column on nine piles, and the push of an earthquake on each floor.',
    'Water and surveying: a gate that opens by itself, a hydraulic jack, and a level between two rods.',
  ] },
  { version: '1.73.0', date: '2026-12-24', title: 'Eight more situations in PSAD', points: [
    'Structures: a frame by the cantilever method, a beam with an internal hinge, the movement of a truss and a beam that collapses with plastic hinges.',
    'Design: a composite beam with studs, a bolted splice and a column with a given neutral axis. Mechanics: a crate that slides or tips.',
    'The app has 614 computed problem types.',
  ] },
  { version: '1.72.0', date: '2026-12-24', title: 'Eight more situations in HGE', points: [
    'Water: a hatch below compressed air, a gate that opens by itself, a lever jack and a pipe with a nozzle.',
    'Soil: a fill on soft clay, two wall loads, the Mohr circle of a shear box test and a saturated clay.',
    'The app has 606 computed problem types.',
  ] },
  { version: '1.71.0', date: '2026-12-24', title: 'Figures that tell you what would really happen', points: [
    'All 102 live figures now say what the result means in the real world: the bridge collapses, the typhoon blows the tank over, the inspector rejects the fill.',
    'On a phone the drawing stays on the screen while you move the sliders.',
    'The truss now carries a truck: two wheel loads, 4.3 m apart, that move together.',
    'Progress is shown in charts: where you stand, your scores set by set, the topics that give the most points, your speed, and your last four weeks.',
    'Home and the tabs have a new look, and the sample figure on Home has its own title.',
    'The Auto theme is day from sunrise to sunset, and changes by itself.',
    'The version history is folded behind one button.',
  ] },
  { version: '1.70.0', date: '2026-12-24', title: 'Six more situations', points: [
    'Mechanics and materials: a patrol car that gives chase, a girder with unequal flanges and a bending test of concrete.',
    'Water and soil: the model of a valve, clay that goes on settling and the fire flow of a town.',
  ] },
  { version: '1.69.0', date: '2026-12-24', title: 'Six more live figures for MSTE', points: [
    'Mathematics: a camera that follows a hoist, chords toward a root and a t test of two concrete mixes.',
    'Physics and roads: two loads over a heavy pulley, two roads to the city and a skid before a crash.',
  ] },
  { version: '1.68.0', date: '2026-12-24', title: 'Ten more MSTE problems', points: [
    'Mathematics: camera on a hoist, second derivative with a parameter, false position, t test of two means.',
    'Surveying, roads and safety: subtense bar, two roads to the city, speed before a crash, days without an injury.',
    'Economics and physics: savings with a change of rate, two loads over a heavy pulley.',
  ] },
  { version: '1.67.0', date: '2026-12-24', title: 'Six more live figures', points: [
    'Structures: a strain gauge that turns, a three-hinged frame and a block that slides onto a spring.',
    'Water and soil: a concrete box that sinks, a rain tank through the year and the stress bulb below a strip.',
  ] },
  { version: '1.66.0', date: '2026-12-24', title: 'Ten more situations', points: [
    'Structures: three-hinged frame, strain gauges, slip-critical bracket, column on a footing, block on a spring.',
    'Water and soil: floating box, pump at a lower speed, gravity wall, rain tank, long strip load.',
    'The live figure of the corner no longer stops just short of its challenge.',
  ] },
  { version: '1.65.0', date: '2026-12-24', title: 'Seventeen more MSTE problems', points: [
    'Mathematics: merged batches, boreholes, Cauchy-Euler equation, steepest slope, work of a winch.',
    'Surveying and roads: cutting a lot, light on the horizon, shock wave of a queue, widening of a curve.',
    'Construction, materials, physics and economics: eight more problems.',
  ] },
  { version: '1.64.0', date: '2026-12-24', title: 'Six new live figures', points: [
    'Structures: a story that sways, and a water tank in the wind.',
    'Water and soil: a slope after rain, and town water by day and night.',
    'Surveying: a curve that must pass a tree, and a vertical curve with uneven parts.',
  ] },
  { version: '1.63.0', date: '2026-12-24', title: 'Ten more situations', points: [
    'Structures: roof beam in wind, beam under a wall, water tank in wind, column bars into a footing, story that can sway.',
    'Water and soil: compaction energy, wet slope, flow net in bedded sand, shrinkage limit, pressure by day and at night.',
  ] },
  { version: '1.62.0', date: '2026-12-24', title: 'Seventeen more MSTE problems', points: [
    'Surveying: traverse precision, river width, tangent offsets, curve through a fixed point, two-peg test and more.',
    'Numerical methods: Richardson extrapolation, determinants, finite differences.',
    'Construction, quantities, transportation and calculus: seven more problems.',
  ] },
  { version: '1.61.0', date: '2026-12-24', title: 'Six new live figures', points: [
    'Structures: a load near the corner of a footing, a tendon bent twice, a wedge that holds or slips.',
    'Water: a sewer partly full, and the wave of a water hammer.',
    'Mathematics: a matrix that turns vectors, to find eigenvectors by hand.',
  ] },
  { version: '1.60.0', date: '2026-12-24', title: 'Ten more HGE situations', points: [
    'Hydraulics: water hammer, impulse wheel, broad-crested weir, sewer partly full, triangular gate.',
    'Soils: a lump sealed in wax, water for a fill, seepage from a canal to a river.',
    'Foundations and walls: a fill that drags a pile down, a backfill that rises from the wall.',
  ] },
  { version: '1.59.0', date: '2026-12-24', title: 'Ten more PSAD situations', points: [
    'Concrete: T-beam with a deep stress block, bar spacing against cracks, tendon bent at two points.',
    'Steel and structures: magnified moments of a column, cantilever with two sections.',
    'Footings, testing and mechanics: strip footing depth, moments both ways, joist and masonry tests, wedge.',
  ] },
  { version: '1.58.0', date: '2026-12-24', title: 'Twenty-one more MSTE problems', points: [
    'Mathematics: friction factor by substitution, eigenvalues, partial fractions, a coil after switching on.',
    'Statistics and economics: flood risk, chi-square, rating curve, machine against hand work, sinking fund.',
    'Highways and materials: asphalt extraction, culvert peak flow, crashes avoided, hollow blocks, echo in a pile.',
  ] },
  { version: '1.57.0', date: '2026-12-24', title: 'Six new live figures', points: [
    'Structures: a beam that bends under a load you drag, and a frame pushed sideways.',
    'Water: a pumped well with its water table, and a diving bell in the sea.',
    'Mathematics and physics: two carts that collide, and the defects in a sample.',
  ] },
  { version: '1.56.0', date: '2026-12-24', title: 'Ten more HGE situations', points: [
    'Soils: texture with gravel left out, air in a compacted fill, pore pressure at failure and settlement on sand.',
    'Walls and cuts: a blocked drain behind a wall and grouted anchors.',
    'Water: a ring lifted from a liquid, a diving bell, a closed tank that turns and chlorine for a growing town.',
  ] },
  { version: '1.55.0', date: '2026-12-24', title: 'Faster first opening', points: [
    'The app opens sooner on a first visit: the first download is less than a third of what it was.',
    'The problems load right behind the home page. If you press Start before they arrive, the set begins by itself.',
  ] },
  { version: '1.54.0', date: '2026-12-24', title: 'Ten more PSAD situations', points: [
    'Testing: an impact pendulum and a bucket of rodded gravel.',
    'Design: a strap footing at a lot line, a timber post, unbonded tendons, a lifting plate and an off-center load on a tube.',
    'A roof truss, earthquake forces on three storeys and a truck that lifts a load by a rope.',
  ] },
  { version: '1.53.0', date: '2026-12-24', title: 'Twenty more MSTE problems', points: [
    'Numerical methods: bisection, Runge-Kutta, central differences and Gauss quadrature.',
    'Construction: bulldozer output, learning curve, plywood for columns, inflation and payback time.',
    'Also logistic growth, a door closer, the theorem of Pappus, tie bars, lanes for a design hour and a swinging crane load.',
  ] },
  { version: '1.52.0', date: '2026-12-24', title: 'Six more live figures', points: [
    'Drag the levels of three reservoirs, or hunt for the worst slip circle of a slope.',
    'Reshape a T section, and compare three rules for the area under a curve.',
    'Walk up a ladder until it slips, and see if a car can stop in time.',
  ] },
  { version: '1.51.0', date: '2026-12-24', title: 'Ten more HGE situations', points: [
    'Water: three reservoirs joined at one point, two tanks with a hole between them, a log and a sloping dam that hold back water.',
    'Drag of a bus from a wind tunnel test, slurry for a bored pile and a spring for a village.',
    'Soil: an anchor block, a filter layer and a footing just above the water table.',
  ] },
  { version: '1.50.0', date: '2026-12-24', title: 'Ten more PSAD situations', points: [
    'Loads and code limits: uplift from wind, torsion of a roof on unequal walls, wind on a sign, the transition zone and a notched joist.',
    'A drop hammer on a pile, a floor unit with two ribs and three cores from doubtful concrete.',
    'Straight tendon at the ends of a beam and torsion in a spandrel beam.',
  ] },
  { version: '1.49.0', date: '2026-12-24', title: 'Six more live figures', points: [
    'Structures: a three-hinged arch, a bolted bracket and the stirrups of a beam.',
    'Water: a dam that can slide or turn over, and a jet from a tank.',
    'Surveying: a lot with corners that you can drag, with its area and bearings.',
  ] },
  { version: '1.48.0', date: '2026-12-24', title: 'Twenty more MSTE problems', points: [
    'Steepest slope of a hill, a block sinking in water, a tank drained by a hole and two batches of tests as one set.',
    'Compass rule, stadia constant, tack coat, abrasion test, parking study and a signal approach.',
    'Finish forecast, mat poured in layers, borrow pit on a grid, plaster, feeder, battery, ice in the mix and growing yearly costs.',
  ] },
  { version: '1.47.0', date: '2026-12-24', title: 'Ten more HGE situations', points: [
    'Raft in clay, pile in sand, penetration test, extra fill on clay, round and ring-shaped loads, and a cut in clay.',
    'Inclining test of a barge, fire hose nozzle, a full tank on a truck and a cylinder turning in oil.',
  ] },
  { version: '1.46.0', date: '2026-12-24', title: 'Ten more PSAD situations', points: [
    'Beam with an overhang, deflection with time, tube in torsion, bolted sphere and a bar with an arm.',
    'Bracket welds, a column of two channels, a footing on a lot line, tendon friction and a tied boom.',
  ] },
  { version: '1.45.0', date: '2026-12-24', title: 'Six more live figures, 60 in all', points: [
    'Mathematics, physics and traffic: a machine on springs, Newton’s method, the horn of a passing truck and a green wave.',
    'Site and water: a crane that can tip over, and the tank of a town through a day.',
  ] },
  { version: '1.44.0', date: '2026-12-24', title: 'Twenty more mathematics, surveying and construction problems', points: [
    'Mathematics and physics: a catenary, the largest open tank, forced vibration, a flywheel and the sound of several machines.',
    'Practice: late completion, a roller, a mobile crane, renting or owning, a sag curve under a bridge, a compound curve and slope stakes.',
  ] },
  { version: '1.43.0', date: '2026-12-24', title: 'Ten more hydraulics and geotechnical situations', points: [
    'Soils: clay mixed with sand, a gravelly soil, an oil tank on clay, a trial wedge and a sand slope in long rains.',
    'Water: compressed air, a pump above a sump, a housing area with leaks, day and night storage and a main to a hydrant.',
  ] },
  { version: '1.42.0', date: '2026-12-24', title: 'Ten more structural situations', points: [
    'New: a ball thrown from a roof, a strut that buckles in the sun, a footing under a block wall, a hooked bar and a bent tendon.',
    'Materials testing: high-strength steel, a hollow block weighed in water, a timber block and the specific gravity of sand.',
  ] },
  { version: '1.41.0', date: '2026-12-24', title: 'Six more live figures, 54 in all', points: [
    'Structures and mechanics: a cable with two loads, a block hauled by a rope, and a trapezoidal footing at a property line.',
    'Water and soil: a sluice gate with its jump, grains settling in a jar, and a floating cylinder that you can tilt.',
  ] },
  { version: '1.40.0', date: '2026-12-24', title: 'Ten more hydraulics and geotechnical situations', points: [
    'Hydraulics: a sluice gate, oil in slow flow, an inverted U-tube, an oil press, and drops, bubbles and plates.',
    'Geotechnical: a braced cut in clay, heave beside a sheet pile, vibrated sand, settling grains and a cantilever wall.',
  ] },
  { version: '1.39.0', date: '2026-12-24', title: 'Fairer choices, and ten more structural situations', points: [
    'Wrong choices now vary in every problem, so the right answer is no longer always the largest or the smallest one.',
    'New: a cable with loads, a bolt in a sleeve, impact on a beam, a one-way slab, block shear, a trapezoidal footing, a roof purlin and more.',
  ] },
  { version: '1.38.0', date: '2026-12-24', title: 'Ten more hydraulics and geotechnical situations', points: [
    'Hydraulics: a half-sphere cover under water, an old water main, a tank in a hoist, an oil pipe model and a floating cylinder.',
    'Geotechnical: a flow net under a dam, two triaxial tests, a footing on clay, a sand-cone test and settling clay.',
  ] },
  { version: '1.37.0', date: '2026-12-24', title: 'Six more live figures, 48 in all', points: [
    'Drive a car around a banked curve, shake a building until it resonates, and spin a tank until it spills.',
    'Shape a canal, check a retaining wall, and find where one method becomes cheaper than another.',
  ] },
  { version: '1.36.0', date: '2026-12-24', title: 'Thirteen more MSTE problems', points: [
    'Mathematics: inverse Laplace, median, correlation, a system of equations, Lagrange and Heun.',
    'Surveying, transport and money: stadia elevations, water beside a curb, bus or car, a moving test car, profit after tax, a pit and the cost of hauling.',
  ] },
  { version: '1.35.0', date: '2026-12-24', title: 'Ten more structural situations', points: [
    'Structures and materials: a Warren truss, a hollow shaft, a wood-stave pipe, a cantilever and an L-shaped area.',
    'Design: a floor T-beam, a beam with stirrups, a prestressed double tee, a welded angle and a square footing.',
  ] },
  { version: '1.34.0', date: '2026-12-24', title: 'Ten more hydraulics and geotechnical situations', points: [
    'Hydraulics: a moving U-tube, a hydrometer, a pipe bend, a turbine and a well.',
    'Geotechnical: a footing with a moment, preloaded clay, a circular slip, a constant-head test and a plate load test.',
  ] },
  { version: '1.33.0', date: '2026-12-24', title: 'A new look for exam day', points: [
    'Problems are laid out like a test booklet: the situation and figure beside the item on a computer, and more room on a phone.',
    'You shade your answers, and an answer sheet shows every item of the set.',
    'Home shows the days left to your exam, the three subjects with their weight, and a beam to play with.',
    'Every page uses the width of a large screen. Results open at your score.',
  ] },
  { version: '1.32.0', date: '2026-12-23', title: 'A page for live figures, and a faster app', points: [
    'Live figures have their own page beside Home: a gallery, play buttons, a challenge and a prediction for each figure, a chart of how a result changes, and where you meet it on a real job.',
    'Problem types are found by search, subject or topic, in a list that uses the whole screen.',
    'Practice is now called Test, with the terms inside it. Learn has two parts: lectures and problem types.',
    'The app opens several times faster, and a new version is offered with a button.',
  ] },
  { version: '1.31.0', date: '2026-12-23', title: 'Fifteen more MSTE items', points: [
    'Calculus, differential equations, statistics, numerical methods and physics.',
    'Economics, surveying, freeway flow and pavement loads.',
  ] },
  { version: '1.30.0', date: '2026-12-23', title: 'Ten more PSAD situations', points: [
    'Influence lines, a post with an arm, a beam with two unequal spans and heated bars with a gap.',
    'Staggered bolt holes, the web of a steel beam and a column of two channels.',
    'Design of beam steel, service deflection and the balanced condition of a column.',
  ] },
  { version: '1.29.0', date: '2026-12-23', title: 'Four more live figures, 42 in all', points: [
    'A hydraulic jump and a braced cut with its struts.',
    'A least-squares line through five points, and the queue at a traffic signal.',
  ] },
  { version: '1.28.0', date: '2026-12-23', title: 'Ten more HGE situations', points: [
    'A mercury U-tube, a round gate, a wall between two tanks, a siphon and two pipes in series.',
    'Capillary water in sand, a lowered water table, a load that spreads with depth, an undrained triaxial test and a tube sample.',
  ] },
  { version: '1.27.0', date: '2026-12-23', title: 'Fifteen more MSTE items', points: [
    'A limit, pumping out a tank, inflow to a pond, a rolling ball, cars that couple, a stretched wire, effective interest, a benefit-cost ratio and a sinking fund.',
    'Trucks for an excavator, a crest curve, tape sag, signal timing, number of tests and the bearing ratio of a subbase.',
  ] },
  { version: '1.26.0', date: '2026-12-23', title: 'Ten more PSAD situations', points: [
    'A beam hung from a rod, floor framing, a bolted bracket, a beam with a long unbraced length, a pier loaded off center and a nailed box beam.',
    'A doubly reinforced beam, a spiral column, a pile cap with a moment and a rope over a pipe.',
  ] },
  { version: '1.25.0', date: '2026-12-23', title: 'Six more live figures, 38 in all', points: [
    'The soil that moves under a footing, a V-notch weir, a pump and its pipe system, and the flow net under sheet piles.',
    'A loan over the years, and a tangent line that shows what a derivative is.',
  ] },
  { version: '1.24.0', date: '2026-12-23', title: 'Eight more HGE situations', points: [
    'Density of brine, liquid limit trials, sieve analysis, a weak seam in soil, an inclined gate, a reservoir with a weir, pile groups and the most efficient channel.',
    'Every PSAD and HGE subtopic of the program now has at least one computed problem.',
  ] },
  { version: '1.23.0', date: '2026-12-23', title: 'Seven more PSAD situations', points: [
    'Centroid of a plate with a hole, a train between stations, tests of cement, masonry and timber, limits on beam steel, and a masonry wall.',
    'Every PSAD subtopic of the program now has at least one computed problem.',
  ] },
  { version: '1.22.0', date: '2026-12-23', title: 'Fourteen more HGE situations', points: [
    'Water under pressure, Venturi meters, floating stability, spillway models, town tanks and pipe loops.',
    'Flow nets, boiling sand, vane tests, footings with a high water table, late settlement, rough walls, gravity walls and braced cuts.',
  ] },
  { version: '1.21.0', date: '2026-12-23', title: 'Eight more PSAD situations', points: [
    'Slender columns, parabolic tendons, live load reduction, support settlement, a tripod hoist, base plates, timber beams with steel plates and the tension test of a bar.',
  ] },
  { version: '1.20.0', date: '2026-12-23', title: 'From a missed item to its lesson', points: [
    'Results of a long set open on the items you missed, and each item has a link to its solution.',
    'Topics in the results and on the Progress tab open their lecture, and the study advice can start a drill on the topic.',
    'Units stay on the same line as their number.',
  ] },
  { version: '1.19.0', date: '2026-12-23', title: 'Fourteen more MSTE items', points: [
    'Leveling, area by coordinates, spirals, clear distance on curves, pavement layers, cement, tiles, reinforcing bars, bonds, declining balance, Poisson arrivals, trapezoidal rule, gate queues and pulleys.',
    'Rod readings, elevations and whole counts now show the right number of decimals.',
  ] },
  { version: '1.18.0', date: '2026-12-23', title: 'Eight more PSAD situations', points: [
    'New problem types with figures: prestressed beam at strength, combined footing, wall footing, development length and splice, cracked section, braced column, beam deflection, and movement of a wall bracket.',
  ] },
  { version: '1.17.0', date: '2026-12-23', title: 'Thirty-two live figures', points: [
    'Six more figures: shaft in torsion, continuous beam, compaction curve, slope on a plane, critical path and normal curve.',
  ] },
  { version: '1.16.0', date: '2026-12-23', title: 'Seven more HGE situations', points: [
    'New problem types with figures: driven pile in clay, Proctor test, capillary rise, pump and its cost, pumping test of a well, soil classification, and a cut with a plane slip surface.',
  ] },
  { version: '1.15.0', date: '2026-12-23', title: 'Six more PSAD situations', points: [
    'New problem types with figures: painter on a ladder, mast with two guy cables, vehicle on a banked curve, prestress losses, tensile tests of concrete, and wind on a building.',
  ] },
  { version: '1.14.0', date: '2026-12-23', title: 'Eight more HGE situations', points: [
    'New problem types with figures: relative density of sand, stress below a point load, a block weighed in water, time of consolidation, falling-head test, wall with cohesive backfill, tank on a moving truck, and heave of a cut over artesian sand.',
  ] },
  { version: '1.13.0', date: '2026-12-23', title: 'Formula sheets', points: [
    'A formula sheet for each subject, under Learn: every formula of the lectures on one page, 271 in all.',
    'Search it by name, symbol or topic, or print it on two or three pages.',
  ] },
  { version: '1.12.0', date: '2026-12-23', title: 'Twenty-six live figures', points: [
    'Eight more figures: influence lines, column interaction, prestressed beam, footing pressure, consolidation with time, pipe between reservoirs, traffic flow and the box of largest volume.',
    'Clearer notes under ten of the figures, after an independent check of all of them.',
  ] },
  { version: '1.11.0', date: '2026-12-23', title: 'Theory for PSAD, Surveying and Highway', points: [
    '26 new MSTE questions on surveying and highway engineering.',
    '12 new PSAD theory situations: strength of materials, governing codes and prestressed concrete. 6 new HGE ones: compaction and consolidation.',
    'Theory questions you have already seen step aside in ordinary sets until you have seen the rest.',
  ] },
  { version: '1.10.0', date: '2026-12-23', title: 'Theory for HGE and Construction Management', points: [
    '37 new MSTE questions on contracts and bonds, planning and scheduling, and equipment and methods.',
    '20 new HGE theory situations of three questions each: soil properties, soil strength and tests, fluid flow and fluid properties.',
  ] },
  { version: '1.9.0', date: '2026-12-23', title: 'Eighteen live figures', points: [
    'Nine more figures to drag and change: truss with a moving load, concrete beam section, steel column curve, vertical curve, retaining wall, effective stress, soil strength, floating stability and specific energy.',
    'The figures are now grouped by subject.',
  ] },
  { version: '1.8.0', date: '2026-12-23', title: 'Questions on definitions', points: [
    '118 new MSTE questions on definitions and good practice: safety law, hazard control, scaffolds, excavation, cement, concrete, aggregates, steel, timber and asphalt.',
    'Each one gives the reason for its answer. A question you miss comes back when you practise your mistakes.',
  ] },
  { version: '1.7.0', date: '2026-12-23', title: 'Nine live figures', points: [
    'Eight new figures to drag and change: overhanging beam, cantilever, truck on a bridge, Mohr\'s circle, force on a gate, soil phases, horizontal curve and projectile.',
    'Each one shows its results, a short note on what to see, and a button to practise its topic.',
  ] },
  { version: '1.6.0', date: '2026-12-23', title: 'Homepage and version history', points: [
    'A homepage with your progress, a quick drill for each subject and what to study next.',
    'One button for the Auto, Day and Night themes.',
    'This version history, and links to the Darkwiz Lab site.',
  ] },
  { version: '1.5.0', date: '2026-12-23', title: 'Eleven new MSTE problem types', points: [
    'Construction Safety: ladder, noise exposure, fall clearance, sling and scaffold post.',
    'Materials: fineness modulus, specific gravity, mix strength, Brinell test, air content and board feet.',
  ] },
  { version: '1.4.0', date: '2026-12-23', title: 'Eight new PSAD problem types', points: [
    'Overhanging beam, three-hinged arch, moving axles, portal method, filled steel pipe, T-section, steel beam-column and concrete T-beam.',
  ] },
  { version: '1.3.0', date: '2026-12-23', title: 'Eight new HGE problem types', points: [
    'Gravity dam, layered tank, curved plate, open channel, orifice, parallel pipes, direct shear and unconfined compression.',
  ] },
  { version: '1.2.0', date: '2026-12-23', title: 'Try your own values', points: [
    'A slider for every value of every problem type. The figure, answers and solution follow.',
    'Missed terms are now part of the backup file.',
  ] },
  { version: '1.1.0', date: '2026-12-23', title: 'Lectures', points: [
    'One lecture for each of the 39 PRC topics, with formulas, common mistakes and worked examples.',
  ] },
  { version: '1.0.0', date: '2026-12-23', title: 'First public release', points: [
    '117 problem types, a full mock set for each subject, and the privacy notice.',
  ] },
  { version: '0.1.0', date: '2026-12-23', title: 'Terms', points: [
    '281 definitions, written for this app, in rounds of ten.',
  ] },
  { version: '0.0.1 to 0.0.31', date: '2026-12-23', title: 'Building the app', points: [
    'From November 14: the problem engine, Practice and Exam modes, the mistakes list, the Progress page, topic filter, mock sets, board trend sets, offline use, and the first independent audit of every problem.',
  ] },
];
