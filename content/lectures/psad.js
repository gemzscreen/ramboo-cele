// PSAD lectures, one per PRC topic. Written for this app (ROADMAP §3).
//   idea      what the topic is about        formulas  [name, formula, symbols and limits]
//   code      NSCP 2015 provisions to know   watch     mistakes that cost points
// In formulas, _{x} is a subscript and ^{x} a superscript.
export const PSAD_LECTURES = {
  'psad.engineering-mechanics': {
    idea: [
      'Start every problem with a free-body diagram: isolate the body and show each force that acts on it, including reactions and friction. A body at rest gives three equations in a plane, so three unknowns can be found.',
      'When the body accelerates, the unbalanced force equals mass times acceleration. Work-energy is quicker when the problem gives distances, and impulse-momentum when it gives times.',
    ],
    formulas: [
      ['Equilibrium in a plane', 'ΣF_{x} = 0, ΣF_{y} = 0, ΣM = 0', 'moments may be taken about any point'],
      ['Largest friction', 'F = μ_{s}N', 'reached only when motion is about to start'],
      ['Belt friction', 'T_{1}/T_{2} = e^{μβ}', 'T_{1} is the tight side; β in radians'],
      ['Parallel-axis theorem', 'I = I_{g} + Ad²', 'I_{g} about the centroid; d is the distance between the axes'],
      ['Constant acceleration', 'v² = v_{0}² + 2as, s = v_{0}t + at²/2', ''],
      ['Work and energy', 'ΣW = m(v² − v_{0}²)/2', ''],
      ['Impulse and momentum', 'ΣF·t = m(v − v_{0})', ''],
    ],
    watch: [
      'Friction equals μN only at impending motion. Otherwise it is whatever equilibrium needs, up to that limit.',
      'On an incline the normal force is W cos θ only when no other force has a component across the incline.',
    ],
  },
  'psad.strength-of-materials': {
    idea: [
      'Stress is the internal force per unit area, and strain is the change in length per unit length. In the elastic range the two are proportional, so a deformation can always be traced back to a stress.',
      'Each kind of loading has its own stress pattern: uniform for an axial load, linear from the axis for torsion and bending, and curved for the shear in a beam. Stresses at one point are then combined with Mohr’s circle.',
    ],
    formulas: [
      ['Axial deformation', 'δ = PL/(AE)', ''],
      ['Thermal deformation', 'δ_{T} = αL·ΔT', 'it causes stress only when it is prevented'],
      ['Torsion of a round shaft', 'τ = Tr/J, θ = TL/(JG)', 'J = πd⁴/32 for a solid shaft; θ in radians'],
      ['Bending stress', 'f_{b} = Mc/I', 'for a rectangle, 6M/(bd²)'],
      ['Shear stress in a beam', 'f_{v} = VQ/(Ib)', 'for a rectangle, the maximum is 1.5V/(bd)'],
      ['Principal stresses', 'σ_{1,2} = (σ_{x} + σ_{y})/2 ± √[((σ_{x} − σ_{y})/2)² + τ²]', 'the square root is also the maximum in-plane shear'],
      ['Thin-walled cylinder', 'hoop: pD/(2t), longitudinal: pD/(4t)', 'D is the inside diameter; a sphere has pD/(4t) everywhere'],
      ['Euler buckling load', 'P_{cr} = π²EI/(KL)²', 'use the smaller I unless bracing differs in the two directions'],
    ],
    watch: [
      'With N and mm the stress comes out in MPa. Convert kN·m to N·mm by 10⁶.',
      'The angle turned on Mohr’s circle is twice the angle turned in the element.',
    ],
  },
  'psad.theory-of-structures': {
    idea: [
      'Shear and moment diagrams come from two facts: the slope of the shear diagram is minus the load, and the slope of the moment diagram is the shear. The moment peaks where the shear crosses zero.',
      'A structure with more reactions than equilibrium can solve needs a deformation condition as well. Remove the extra support, find the deflection it would have had, and choose the reaction that brings it back.',
    ],
    formulas: [
      ['Simple beam, load P at a from A', 'R_{A} = Pb/L, M_{max} = Pab/L', 'b = L − a'],
      ['Simple beam, uniform load', 'M_{max} = wL²/8, δ_{max} = 5wL⁴/(384EI)', ''],
      ['Cantilever', 'δ = PL³/(3EI) for a tip load, wL⁴/(8EI) for a uniform load', ''],
      ['Propped cantilever, uniform load', 'R_{prop} = 3wL/8, M_{fixed} = wL²/8', ''],
      ['Fixed beam, uniform load', 'M_{ends} = wL²/12, M_{mid} = wL²/24', 'opposite in sign'],
      ['Cable with uniform horizontal load', 'H = wL²/(8d), T_{max} = √[H² + (wL/2)²]', 'supports at the same level; d is the sag'],
      ['Virtual work for a truss', 'δ = Σ nNL/(AE)', 'n from a unit load at the joint, N from the real loads'],
      ['Plane truss', 'm + r = 2j', 'fewer unknowns than this: unstable; more: indeterminate'],
    ],
    watch: [
      'In the method of sections, take moments where the other two cut members meet, so that one unknown is left.',
      'Put a moving load where the influence-line ordinate is largest, and a uniform live load only over the part with the sign you want.',
    ],
  },
  'psad.reinforced-concrete-beams-and-columns': {
    idea: [
      'At nominal strength the concrete strain is 0.003 and the compression is replaced by a uniform block of stress 0.85f′c and depth a. Balancing it against the steel force gives a, and the two forces form a couple that resists the moment.',
      'The strain in the tension steel decides how ductile the section is, so it also sets the strength reduction factor. Shear is shared by the concrete and the stirrups.',
    ],
    formulas: [
      ['Depth of the stress block', 'a = A_{s}f_{y}/(0.85f′_{c}b)', 'steel yielding; a = β_{1}c'],
      ['Nominal moment', 'M_{n} = A_{s}f_{y}(d − a/2)', ''],
      ['Tension steel strain', 'ε_{t} = 0.003(d_{t} − c)/c', '0.005 or more: tension-controlled'],
      ['Concrete shear strength', 'V_{c} = 0.17√f′_{c}·b_{w}d', 'normal-weight concrete, no axial load'],
      ['Stirrup shear strength', 'V_{s} = A_{v}f_{yt}d/s', 'A_{v} counts all the legs that cross the crack'],
      ['Tied column, axial load', 'φP_{n} = 0.65(0.80)[0.85f′_{c}(A_{g} − A_{st}) + f_{y}A_{st}]', 'spiral column: 0.75 and 0.85 instead of 0.65 and 0.80'],
      ['Minimum tension steel', 'A_{s,min} = the larger of 0.25√f′_{c}·b_{w}d/f_{y} and 1.4b_{w}d/f_{y}', ''],
    ],
    code: [
      'φ is 0.90 for tension-controlled sections, 0.75 for shear, and 0.65 (ties) or 0.75 (spirals) when compression-controlled (Section 421.2).',
      'β₁ is 0.85 for f′c from 17 to 28 MPa. It drops by 0.05 for every 7 MPa above 28, but not below 0.65 (Section 422.2).',
      'Stirrup spacing may not exceed d/2 or 600 mm. When Vs exceeds 0.33√f′c·bw·d, halve both limits (Section 409.7).',
      'Longitudinal steel in a column is 1% to 8% of the gross area (Section 410.6).',
    ],
    watch: [
      'Check that the steel yields before using fy, above all for compression steel.',
      'Compare φMn with Mu, not Mn with Mu.',
    ],
  },
  'psad.prestressed-concrete-beams': {
    idea: [
      'Prestressing squeezes the beam before the loads arrive, so that the tension from bending first has to undo that compression. A tendon below the centroid also bends the beam upward.',
      'Two stages are checked: transfer, with the largest prestress and only the self-weight, and service, with the prestress after losses and all the loads.',
    ],
    formulas: [
      ['Stress at top and bottom', 'f = −P/A ± Pe/S ± M/S', 'compression negative; with e below the centroid, Pe/S is tension on top and M/S is compression on top'],
      ['Section modulus, rectangle', 'S = bh²/6', ''],
      ['Effective prestress', 'P_{e} = P_{i}(1 − loss)', 'loss as a fraction of the initial force'],
      ['Load balanced by a parabolic tendon', 'w_{b} = 8Pe/L²', 'e is the drape at midspan'],
      ['Elastic shortening, pretensioned', 'Δf_{s} = nf_{cs}', 'n = E_{s}/E_{ci}; f_{cs} is the concrete stress at the tendon'],
    ],
    code: [
      'At transfer, compression is limited to 0.60f′ci, or 0.70f′ci at the ends of simply supported members (Section 424.5).',
      'At service, compression is limited to 0.45f′c under sustained load and 0.60f′c under total load (Section 424.5).',
    ],
    watch: [
      'Use the initial force at transfer and the effective force at service.',
      'Immediate losses are friction, anchorage slip and elastic shortening. Creep, shrinkage and relaxation come with time.',
    ],
  },
  'psad.steel-beams-columns-and-connections': {
    idea: [
      'A steel member has several ways to fail, called limit states. Find the strength for each one, then use the smallest.',
      'The same nominal strength serves both design methods: LRFD multiplies it by φ and compares it with factored loads, while ASD divides it by Ω and compares it with service loads.',
    ],
    formulas: [
      ['Tension', 'yielding: F_{y}A_{g}, rupture: F_{u}A_{e}', 'φ = 0.90 and 0.75; Ω = 1.67 and 2.00; A_{e} = UA_{n}'],
      ['Staggered holes', 'net width = gross width − Σ holes + Σ s²/(4g)', 's along the load, g across it'],
      ['Elastic buckling stress', 'F_{e} = π²E/(KL/r)²', 'use the larger KL/r'],
      ['Column stress, KL/r up to 4.71√(E/F_{y})', 'F_{cr} = 0.658^{Fy/Fe}·F_{y}', 'above that limit, 0.877F_{e}'],
      ['Compact, braced beam', 'M_{n} = F_{y}Z_{x}', 'braced when L_{b} is at most L_{p} = 1.76r_{y}√(E/F_{y})'],
      ['Shear in the web', 'V_{n} = 0.6F_{y}A_{w}C_{v}', 'A_{w} is the full depth times the web thickness; φ = 0.90, Ω = 1.67, but for rolled I-shapes with h/t_{w} up to 2.24√(E/F_{y}) use φ = 1.00, Ω = 1.50 and C_{v} = 1'],
      ['Fillet weld', 'R_{n} = 0.60F_{EXX}(0.707w)L', 'φ = 0.75, Ω = 2.00; the base metal must be checked too'],
      ['Bolt shear', 'R_{n} = F_{nv}A_{b} for each shear plane', 'φ = 0.75, Ω = 2.00'],
    ],
    code: [
      'For columns and for beams in bending, φ is 0.90 and Ω is 1.67 (Sections 505 and 506).',
      'For the net area, take the hole 2 mm wider than its nominal size (Section 502).',
    ],
    watch: [
      'A column buckles about the axis with the larger KL/r, which is not always the weak axis when the bracing differs.',
      'Do not mix methods: φ goes with factored loads and Ω with service loads.',
    ],
  },
  'psad.footings': {
    idea: [
      'A footing is sized with service loads and the allowable soil pressure, then designed for strength with factored loads. The weight of the footing and the soil above it takes up part of the allowable pressure.',
      'Thickness is usually set by shear. One-way shear is checked across the full width at a distance d from the column, and two-way (punching) shear on a perimeter d/2 from the column. Bending is checked at the column face.',
    ],
    formulas: [
      ['Net allowable pressure', 'q_{net} = q_{a} − γ_{c}t − γ_{s}h_{s}', 't is the footing thickness, h_{s} the soil above it'],
      ['Area', 'A = (D + L)/q_{net}', 'service loads'],
      ['Factored pressure', 'q_{u} = P_{u}/A', 'for the strength checks'],
      ['One-way shear strength', 'V_{c} = 0.17√f′_{c}·Bd', ''],
      ['Two-way shear strength', 'V_{c} = 0.33√f′_{c}·b_{o}d', 'the usual governing case; b_{o} = 4(c + d) for a square interior column'],
      ['Eccentric load, e up to B/6', 'q = (P/A)(1 ± 6e/B)', 'the whole base is in contact'],
      ['Eccentric load, e above B/6', 'q_{max} = 2P/[3L(B/2 − e)]', 'part of the base lifts; contact length 3(B/2 − e)'],
    ],
    code: [
      'φ is 0.75 for both kinds of shear (Section 421.2).',
      'Two-way shear strength is the least of three expressions. The other two matter for long, narrow columns and for a large perimeter compared with d (Section 422.6).',
    ],
    watch: [
      'Do not size the area with factored loads.',
      'The punching force leaves out the soil pressure inside the critical perimeter.',
    ],
  },
  'psad.construction-materials-testing': {
    idea: [
      'Tests turn a sample into a number that can be compared with the specification. Strength is the breaking load divided by the area that resists it, so the shape of the specimen and the way it is loaded decide the formula.',
      'One result says little. Acceptance rules use averages of several specimens together with a limit on the lowest one.',
    ],
    formulas: [
      ['Cylinder compression', 'f_{c} = 4P/(πD²)', ''],
      ['Splitting tension', 'f_{ct} = 2P/(πLD)', 'cylinder loaded along its side'],
      ['Modulus of rupture, third-point loading', 'f_{r} = PL/(bd²)', 'break inside the middle third; P is the total load'],
      ['Modulus of rupture, centre-point loading', 'f_{r} = 3PL/(2bd²)', ''],
      ['Concrete stiffness and rupture for design', 'E_{c} = 4700√f′_{c}, f_{r} = 0.62√f′_{c}', 'normal-weight concrete, MPa'],
      ['Elongation of a steel coupon', '100(L_{f} − L_{0})/L_{0}', 'in percent, over the gauge length'],
    ],
    code: [
      'A strength test is the average of at least two 150 × 300 mm cylinders or three 100 × 200 mm cylinders.',
      'For f′c up to 35 MPa, the average of any three consecutive tests must reach f′c, and no single test may fall more than 3.5 MPa below it.',
      'Cores are adequate when three of them average at least 85% of f′c and none is below 75%.',
    ],
    watch: [
      'Use the measured diameter. A small error in D doubles in the area.',
      'Average the cylinders of one test first, then apply the rule for consecutive tests.',
    ],
  },
  'psad.application-of-governing-codes': {
    idea: [
      'The code sets the loads and how to combine them, because all the maximum loads are not expected at the same time. Work out every combination that applies and design for the worst.',
      'For an earthquake, the static procedure replaces the shaking by a base shear, which is then shared among the floors according to weight and height.',
    ],
    formulas: [
      ['Gravity combinations', '1.4D; 1.2D + 1.6L + 0.5(L_{r} or R); 1.2D + 1.6(L_{r} or R) + (f_{1}L or 0.5W)', 'f_{1} is 0.5 or 1.0 by occupancy'],
      ['Wind combinations', '1.2D + 1.0W + f_{1}L + 0.5(L_{r} or R); 0.9D + 1.0W', ''],
      ['Earthquake combinations', '1.2D + 1.0E + f_{1}L; 0.9D + 1.0E', ''],
      ['Static base shear', 'V = C_{v}IW/(RT)', 'need not exceed 2.5C_{a}IW/R'],
      ['Lower limits of base shear', '0.11C_{a}IW, and in Zone 4 also 0.8ZN_{v}IW/R', ''],
      ['Period, Method A', 'T = C_{t}h_{n}^{3/4}', 'C_{t} = 0.0731 for concrete and 0.0853 for steel moment frames; h_{n} in m'],
      ['Force at a floor', 'F_{x} = (V − F_{t})w_{x}h_{x}/Σwh', 'F_{t} = 0.07TV, up to 0.25V; zero when T is 0.7 s or less'],
      ['Velocity pressure', 'q_{z} = 0.613K_{z}K_{zt}K_{d}V²', 'N/m² with V in m/s'],
    ],
    code: [
      'Load combinations are in Section 203, minimum loads in Sections 204 and 205, wind in Section 207 and earthquake in Section 208.',
      'The Philippines has two seismic zones: Z = 0.2 for Zone 2 and Z = 0.4 for Zone 4.',
    ],
    watch: [
      'The combinations with 0.9D guard against uplift and overturning, where dead load helps.',
      'Check the upper and lower limits every time. For short buildings the upper limit often governs.',
    ],
  },
};
