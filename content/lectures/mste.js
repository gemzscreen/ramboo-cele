// MSTE lectures, one per PRC topic. Format as in psad.js.
export const MSTE_LECTURES = {
  'mste.calculus': {
    idea: [
      'A derivative is a rate of change and an integral is a running total. Most board problems are one of these in disguise: a slope, a speed, a largest or smallest value, an area, or a volume.',
      'For a largest or smallest value, write the quantity in terms of one variable, set the derivative to zero, and check the ends of the range as well.',
    ],
    formulas: [
      ['Product and quotient', 'd(uv) = u dv + v du, d(u/v) = (v du − u dv)/v²', ''],
      ['Radius of curvature', 'ρ = [1 + (y′)²]^{3/2}/|y″|', ''],
      ['Area between curves', 'A = ∫(y_{top} − y_{bottom})dx', ''],
      ['Volume, washers', 'V = π∫(R² − r²)dx', 'strips at a right angle to the axis'],
      ['Volume, shells', 'V = 2π∫r·h dx', 'strips parallel to the axis'],
      ['Average value', '[1/(b − a)]∫f(x)dx', 'from a to b'],
      ['Integration by parts', '∫u dv = uv − ∫v du', ''],
      ['Second theorem of Pappus', 'V = 2πr̄A', 'r̄ from the axis to the centroid of the area'],
    ],
    watch: [
      'In related rates, substitute the numbers only after differentiating.',
      'Set the calculator to radians for calculus with trigonometric functions.',
    ],
  },
  'mste.differential-equations': {
    idea: [
      'A differential equation states how a quantity changes; solving it gives the quantity itself. First recognise the type: separable, linear, exact or homogeneous, or second order with constant coefficients.',
      'Growth, cooling, mixing and vibration all start from a rate statement in words. Write that sentence as an equation, solve it, then use the given conditions to find the constants.',
    ],
    formulas: [
      ['Linear, first order', 'y′ + P(x)y = Q(x), multiplier e^{∫P dx}', ''],
      ['Growth or decay', 'x = x_{0}e^{kt}', 'k is negative for decay'],
      ['Newton’s law of cooling', 'T = T_{s} + (T_{0} − T_{s})e^{−kt}', 'T_{s} is the temperature of the surroundings'],
      ['Mixing', 'dQ/dt = rate in − rate out', 'rate = concentration × flow'],
      ['Second order, constant coefficients', 'am² + bm + c = 0', 'real roots: e^{mx}; complex roots α ± βi: e^{αx}(C_{1} cos βx + C_{2} sin βx)'],
      ['Undamped vibration', 'ω = √(k/m), T = 2π/ω', ''],
      ['Laplace transforms', '1 → 1/s, t^{n} → n!/s^{n+1}, e^{at} → 1/(s − a), sin at → a/(s² + a²), cos at → s/(s² + a²)', ''],
    ],
    watch: [
      'A repeated root m gives (C_{1} + C_{2}x)e^{mx}.',
      'In a mixing problem, the volume in the tank changes when the inflow and outflow differ.',
    ],
  },
  'mste.engineering-data-analysis': {
    idea: [
      'Statistics summarises data; probability says how likely an outcome is. Read the question for its key words: "at least", "exactly" and "given that" each lead to a different calculation.',
      'Many distributions have a signature. A fixed number of yes-or-no trials is binomial, events at a steady average rate are Poisson, and measurements that cluster about a mean are often normal.',
    ],
    formulas: [
      ['Permutations and combinations', 'P = n!/(n − r)!, C = n!/[r!(n − r)!]', 'order matters in the first only'],
      ['Sample standard deviation', 's = √[Σ(x − x̄)²/(n − 1)]', 'divide by N for a whole population'],
      ['Binomial', 'P(x) = C(n,x)p^{x}(1 − p)^{n − x}', 'mean np, variance np(1 − p)'],
      ['Poisson', 'P(x) = e^{−λ}λ^{x}/x!', 'mean and variance both λ'],
      ['Standard score', 'z = (x − μ)/σ', 'for a sample mean, divide σ by √n'],
      ['Conditional probability', 'P(A|B) = P(A and B)/P(B)', ''],
      ['Confidence interval of a mean', 'x̄ ± z·σ/√n', 'use t and s for a small sample with σ unknown'],
      ['Least-squares line', 'slope = [nΣxy − ΣxΣy]/[nΣx² − (Σx)²]', 'the line passes through (x̄, ȳ)'],
    ],
    watch: [
      'For "at least one", subtract the probability of none from 1.',
      'Learn which calculator key gives the sample value and which gives the population value.',
    ],
  },
  'mste.numerical-methods': {
    idea: [
      'Numerical methods trade an exact answer for a sequence of better and better estimates. Know how one step works, because board items often ask for the result after a set number of steps.',
      'The error falls faster with some methods than with others: halving the interval cuts the trapezoidal error to about a quarter and the Simpson error to about a sixteenth.',
    ],
    formulas: [
      ['Newton-Raphson', 'x_{new} = x − f(x)/f′(x)', 'may fail when f′ is near zero'],
      ['Bisection', 'x = (a + b)/2', 'keep the half in which f changes sign'],
      ['Secant', 'x_{2} = x_{1} − f(x_{1})(x_{1} − x_{0})/[f(x_{1}) − f(x_{0})]', ''],
      ['Trapezoidal rule', '(h/2)[y_{0} + 2Σy_{inside} + y_{n}]', 'h = (b − a)/n'],
      ['Simpson’s 1/3 rule', '(h/3)[y_{0} + 4Σy_{odd} + 2Σy_{even} + y_{n}]', 'n must be even'],
      ['Euler’s method', 'y_{new} = y + h·f(x, y)', ''],
      ['Lagrange, three points', 'y = Σ y_{i}L_{i}(x)', 'L_{i} is 1 at its own point and 0 at the others'],
    ],
    watch: [
      'Gauss-Seidel uses each new value at once; Jacobi waits for the next round.',
      'Carry all the digits between steps and round only the final answer.',
    ],
  },
  'mste.physics-for-engineers': {
    idea: [
      'Sort the problem first: motion, force, energy, heat, waves or electricity. Then write the one or two laws that connect what is given to what is asked.',
      'Energy methods avoid the details of the path. Use them when the problem gives speeds and heights, and use force and acceleration when it asks about time.',
    ],
    formulas: [
      ['Projectile, level ground', 'R = v²sin 2θ/g, h = v²sin²θ/(2g)', ''],
      ['Rotation', 'T = Iα, KE = Iω²/2', 'solid disk I = mr²/2; thin ring I = mr²'],
      ['Spring', 'F = kx, energy = kx²/2', ''],
      ['Heat', 'Q = mcΔT, Q = mL', 'the second for melting or boiling'],
      ['Expansion', 'ΔL = αLΔT', 'about 3α for the volume of a solid'],
      ['Doppler effect', 'f′ = f(v ± v_{listener})/(v ∓ v_{source})', 'upper signs when they move towards each other'],
      ['Ohm’s law and power', 'V = IR, P = VI = I²R', ''],
      ['Resistors', 'series: ΣR, parallel: 1/R = Σ(1/R_{i})', 'capacitors combine the other way round'],
    ],
    watch: [
      'In a heat balance, heat lost equals heat gained. Include the container if its heat capacity is given.',
      'At the top of its path, a projectile still has its horizontal velocity.',
    ],
  },
  'mste.economics': {
    idea: [
      'Money at different dates cannot be added directly. Draw the cash flow, choose one date, and move every amount to it at the given interest rate.',
      'To compare alternatives with different lives, use the equivalent annual cost or the capitalized cost instead of the present cost of a single life.',
    ],
    formulas: [
      ['Compound amount', 'F = P(1 + i)^{n}', ''],
      ['Effective rate', '(1 + r/m)^{m} − 1', 'continuous compounding: e^{r} − 1'],
      ['Ordinary annuity', 'P = A[1 − (1 + i)^{−n}]/i, F = A[(1 + i)^{n} − 1]/i', 'P is one period before the first payment'],
      ['Uniform gradient', 'P = (G/i){[1 − (1 + i)^{−n}]/i − n/(1 + i)^{n}}', 'G starts at the end of period 2'],
      ['Perpetuity', 'P = A/i', ''],
      ['Straight-line depreciation', 'd = (FC − SV)/n', ''],
      ['Sum of the years’ digits', 'd_{m} = (FC − SV)(n − m + 1)/[n(n + 1)/2]', ''],
      ['Declining balance', 'BV_{m} = FC(1 − k)^{m}', ''],
      ['Break-even', 'units = fixed cost/(price − variable cost)', ''],
    ],
    watch: [
      'Match the rate to the period: monthly payments need a monthly rate.',
      'When payments start later than one period from now, bring the annuity value back by the extra periods.',
    ],
  },
  'mste.construction-surveying-and-layout': {
    idea: [
      'Every measurement carries error. Systematic errors, such as a tape that is too long, follow a rule and can be corrected; random errors can only be estimated and spread out.',
      'Curves join straight lines so that vehicles can turn or change grade gradually. Sketch the curve, mark the angle at the centre, and most formulas follow from the triangles.',
    ],
    formulas: [
      ['Tape corrections', 'temperature: αL(T − T_{s}), pull: (P − P_{s})L/(AE), sag: w²L³/(24P²)', 'subtract sag when measuring a distance, add it when laying one out; w is the weight per metre'],
      ['Traverse closure', 'error = √[(ΣLat)² + (ΣDep)²]', 'relative precision = error/perimeter'],
      ['Simple curve', 'T = R tan(I/2), L_{c} = πRI/180, E = R[sec(I/2) − 1], M = R[1 − cos(I/2)]', 'I in degrees'],
      ['Degree of curve', 'D = 1145.916/R', 'metric, 20 m arc'],
      ['Long chord', 'LC = 2R sin(I/2)', ''],
      ['Symmetrical vertical curve', 'H = L(g_{1} − g_{2})/8, y = H·x²/(L/2)²', 'H is the offset at the middle; grades as decimals'],
      ['High or low point', 'S = g_{1}L/(g_{1} − g_{2})', 'from the start of the curve'],
      ['Stadia', 'D = KS cos²α + C cos α', 'horizontal distance; S is the rod intercept'],
      ['Curvature and refraction', 'h = 0.067K²', 'h in m, K in km'],
    ],
    watch: [
      'When measuring with a tape that is too long, add the correction. When laying out a distance, subtract it.',
      'The sum of the deflection angles of a closed traverse is 360°. The sum of the interior angles is 180°(n − 2).',
    ],
  },
  'mste.materials-for-construction': {
    idea: [
      'Concrete strength follows the water-cement ratio, workability follows the total water, and cost follows the cement. Mix design balances the three.',
      'Volumes of a mix are found by dividing each weight by its specific gravity and the density of water. The sum of these absolute volumes and the air is one cubic metre.',
    ],
    formulas: [
      ['Absolute volume', 'V = W/(SG × 1000)', 'm³ with W in kg'],
      ['Aggregate moisture', 'free water = (total moisture − absorption) × dry weight', 'negative when the aggregate takes water'],
      ['Specific gravity of an aggregate', 'bulk: A/(B − C), apparent: A/(A − C)', 'A oven-dry, B saturated surface-dry, C in water'],
      ['Fineness modulus', 'Σ cumulative percent retained/100', 'on the standard sieves'],
      ['Elastic modulus', 'E = stress/strain', 'from the straight part of the curve'],
      ['Air voids in asphalt', 'VTM = 100(1 − G_{mb}/G_{mm})', ''],
      ['Voids in mineral aggregate', 'VMA = 100 − G_{mb}P_{s}/G_{sb}', 'P_{s} is the percent of aggregate by weight of the mix'],
    ],
    watch: [
      'Correct the batch for moisture in two places: more wet aggregate and less mixing water.',
      'A larger fineness modulus means a coarser sand.',
    ],
  },
  'mste.highway-engineering': {
    idea: [
      'Geometric design starts with a design speed. From it follow the distance a driver needs to stop, the sharpest curve, and how much the road must be banked.',
      'A pavement spreads the wheel load until the soil can carry it. A flexible pavement does this with layers, a rigid one with the bending strength of its slab.',
    ],
    formulas: [
      ['Stopping sight distance', 'S = 0.278Vt + V²/[254(f ± G)]', 'V in km/h; plus uphill, minus downhill, G as a decimal'],
      ['Superelevation', 'e + f = V²/(127R)', 'V in km/h, R in m'],
      ['Older’s theory, slab thickness', 'corner without dowels √(3W/f), with dowels √(3W/2f), interior √(3W/4f)', 'W in N, f in MPa, t in mm'],
      ['Flexible pavement, 45° spread', 't = √[W/(πp)] − r', 'p is the allowable subgrade pressure, r the radius of the tyre contact'],
      ['Structural number', 'SN = a_{1}D_{1} + a_{2}m_{2}D_{2} + a_{3}m_{3}D_{3}', 'AASHTO layer method'],
      ['Rational method', 'Q = CIA/360', 'Q in m³/s, I in mm/h, A in hectares'],
      ['Length of a spiral', 'L_{s} = 0.036V³/R', 'V in km/h'],
    ],
    watch: [
      'The downhill lane needs the longer stopping distance.',
      'For several surfaces, use the area-weighted runoff coefficient.',
    ],
  },
  'mste.construction-occupational-safety-and-health': {
    idea: [
      'The law makes safety a duty of the employer, but workers have duties as well, and also the right to refuse work when the DOLE finds imminent danger that the employer has not corrected. Republic Act 11058 strengthens the Occupational Safety and Health Standards.',
      'Control a hazard at its source first: remove it, replace it, guard against it, then set rules. Personal protective equipment is the last line of defence, not the first.',
    ],
    formulas: [
      ['Frequency rate', 'FR = disabling injuries × 1,000,000/employee-hours', ''],
      ['Severity rate', 'SR = days lost or charged × 1,000,000/employee-hours', ''],
      ['Employee-hours', 'workers × hours per day × days worked', 'include overtime, leave out absences'],
      ['Average days per injury', 'SR/FR', ''],
    ],
    code: [
      'Department Order 13, series of 1998, sets the rules for construction safety, including a construction safety and health program for each project.',
      'Department Order 252, series of 2025, now carries out Republic Act 11058. It replaced Department Order 198, series of 2018, which older review materials still cite.',
      'A death or permanent total disability is charged 6000 days.',
    ],
    watch: [
      'Both rates use one million employee-hours in the Philippines. References from the United States often use 200,000.',
      'A trench can bury a worker without warning. Slope it, shore it or shield it, and keep the excavated soil back from the edge.',
    ],
  },
  'mste.transportation-engineering': {
    idea: [
      'Traffic has three linked quantities: flow (vehicles per hour), density (vehicles per kilometre) and speed. As a road fills, speed drops, and flow rises to a maximum and then falls.',
      'Two averages of speed exist. The time mean speed is the plain average at a spot, while the space mean speed is the one that belongs in the flow equation.',
    ],
    formulas: [
      ['Fundamental relation', 'q = u_{s}k', ''],
      ['Greenshields', 'u = u_{f}(1 − k/k_{j}), q_{max} = u_{f}k_{j}/4', 'at half the free speed and half the jam density'],
      ['Space mean speed', 'u_{s} = n/Σ(1/u)', 'harmonic mean; never more than the time mean'],
      ['Headway and spacing', 'q = 3600/h, k = 1000/s', 'h in seconds, s in metres'],
      ['Peak hour factor', 'PHF = V/(4V_{15})', 'V_{15} is the busiest 15 minutes'],
      ['Webster’s cycle', 'C = (1.5L + 5)/(1 − Y)', 'L is the lost time per cycle, Y the sum of the critical flow ratios'],
      ['Crash rate, road section', 'R = crashes × 10⁸/(ADT × 365 × years × length)', 'per 100 million vehicle-kilometres'],
      ['Crash rate, intersection', 'R = crashes × 10⁶/(ADT × 365 × years)', 'per million entering vehicles'],
      ['Gravity model', 'T_{ij} = P_{i}A_{j}F_{ij}/ΣA_{j}F_{ij}', 'the sum covers all destinations'],
    ],
    watch: [
      'Averaging spot speeds gives the time mean speed. Averaging travel times over a length gives the space mean speed.',
      'Design flow rate is the hourly volume divided by the peak hour factor, not multiplied by it.',
    ],
  },
  'mste.quantity-surveying': {
    idea: [
      'A take-off turns drawings into quantities. Work in a fixed order, measure net dimensions, and add waste only at the end so that nobody adds it twice.',
      'The bid price builds up in layers: direct cost, then overhead and profit, then tax. Check which amount each percentage applies to.',
    ],
    formulas: [
      ['Mass of a bar', 'kg/m = d²/162', 'd in mm'],
      ['Number of spaced bars', 'N = L/s + 1', 'round L/s up first; use L/s when one end position needs no bar, and L/s − 1 when both ends need none'],
      ['Hollow blocks 400 × 200 mm', '12.5 per m² of wall', 'net of openings, before waste'],
      ['End-area volume', 'V = L(A_{1} + A_{2})/2', ''],
      ['Prismoidal volume', 'V = L(A_{1} + 4A_{m} + A_{2})/6', 'A_{m} is the area at mid-length, not the average area'],
      ['Swell and shrinkage', 'loose = bank(1 + swell), compacted = bank(1 − shrinkage)', ''],
      ['Trapezoidal pit', 'V = h(A_{1} + A_{2} + 4A_{m})/6', ''],
    ],
    watch: [
      'Beams, columns and slabs share concrete where they meet. Count each corner once.',
      'Trucks carry loose volume, but earthwork is usually paid by bank or compacted volume.',
    ],
  },
  'mste.construction-management-principles-and-methods': {
    idea: [
      'A network shows which activities must wait for others. The longest path through it sets the project duration, and any delay on that path delays the project.',
      'To shorten a project, spend where it is cheapest: crash the critical activity with the lowest cost per day, and check after each step whether a new critical path has appeared.',
    ],
    formulas: [
      ['Forward and backward pass', 'EF = ES + D, LS = LF − D', 'ES is the largest EF before it; LF is the smallest LS after it'],
      ['Total float', 'TF = LS − ES', 'zero on the critical path when no later deadline is set'],
      ['Free float', 'FF = smallest ES of the followers − EF', ''],
      ['PERT', 't_{e} = (a + 4m + b)/6, σ = (b − a)/6', 'add variances, not standard deviations, along the path'],
      ['Crash cost slope', '(crash cost − normal cost)/(normal time − crash time)', ''],
      ['Earned value', 'CV = EV − AC, SV = EV − PV, CPI = EV/AC, SPI = EV/PV', 'negative variance or index below 1 is bad'],
      ['Estimate at completion', 'EAC = BAC/CPI', 'if the cost trend continues'],
      ['Excavator output', 'bucket × fill factor × (3600/cycle) × efficiency', 'cycle in seconds; divide by (1 + swell) for bank volume'],
    ],
    watch: [
      'Float belongs to the path. When one activity uses it, the others on that path lose it.',
      'Retention and recovery of the advance payment are taken off each billing. Read which amount they are based on.',
    ],
  },
};
