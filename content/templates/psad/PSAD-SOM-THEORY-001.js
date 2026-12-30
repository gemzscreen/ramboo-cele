// PSAD-SOM-THEORY-001 — Strength of materials: theory. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'PSAD-SOM-THEORY-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.axial-stress-strain',
  archetype: 'Strength of materials: theory',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json

  // [situation, three of [question, right answer, wrong answers, why]]
  situations: [
    ['A mild steel bar is pulled slowly until it breaks, and its stress-strain curve is drawn.', [
      ['What does the slope of the first straight part of the curve give?',
        'Modulus of elasticity', ['Modulus of rupture', 'Modulus of toughness', 'Poisson’s ratio'],
        'In this part the stress is proportional to the strain, which is Hooke’s law.'],
      ['At which point does the strain grow with almost no rise in stress?',
        'Yield point', ['Proportional limit', 'Ultimate strength', 'Fracture point'],
        'Mild steel shows a flat yield plateau. After it, the steel hardens and the stress rises again.'],
      ['What does the whole area under the curve up to fracture measure?',
        'Toughness', ['Stiffness', 'Hardness', 'Resilience'],
        'It is the energy taken per unit volume up to fracture. Resilience is only the area up to the elastic limit.'],
    ]],
    ['A steel rod is stretched within its elastic range while its temperature stays the same.', [
      ['What is the ratio of the sideways strain to the lengthwise strain called, ignoring the sign?',
        'Poisson’s ratio', ['Shear modulus', 'Bulk modulus', 'Safety factor'],
        'For steel it is about 0.3. The rod becomes thinner as it becomes longer.'],
      ['The load is doubled. How does the elongation change?',
        'It doubles', ['It stays the same', 'It becomes half', 'It becomes four times'],
        'In the elastic range the elongation is PL/AE, so it is proportional to the load.'],
      ['The rod’s diameter is doubled under the same load. How does the elongation change?',
        'It becomes one-fourth', ['It becomes one-half', 'It stays the same', 'It becomes one-eighth'],
        'The elongation varies inversely with the area, and the area grows with the square of the diameter.'],
    ]],
    ['A rectangular beam carries a uniform load on simple supports. Its stresses stay in the elastic range.', [
      ['Where is the flexural stress zero in a cross section?',
        'At the neutral axis', ['At the top fiber', 'At the bottom fiber', 'At the corners'],
        'The stress varies in a straight line from compression on one face to tension on the other.'],
      ['Where is the horizontal shear stress greatest in the cross section?',
        'At mid-depth', ['At the top face', 'At the bottom face', 'At the quarter points of the depth'],
        'For a rectangle the shear stress varies as a parabola. Its peak is 1.5 times the average stress.'],
      ['Which change reduces the maximum bending stress most, for the same moment?',
        'Doubling the depth', ['Doubling the width', 'Doubling the modulus of elasticity', 'Doubling the yield strength'],
        'The section modulus is bd²/6, so doubling the depth makes it four times as large, while doubling the width only doubles it. The modulus of elasticity and the yield strength do not change the stress.'],
    ]],
    ['Two shafts, one solid and one hollow, have the same outside diameter and carry the same torque.', [
      ['Where is the shear stress greatest in each shaft?',
        'At the outer surface', ['At the center', 'At mid-radius', 'At the inner surface of the hollow shaft'],
        'The shear stress grows in proportion to the distance from the axis.'],
      ['Which shaft has the smaller maximum shear stress?',
        'The solid shaft', ['The hollow shaft', 'They are equal', 'The one with the lower shear modulus'],
        'Its polar moment of inertia is larger. The hollow shaft is weaker in total, but it gives more strength and stiffness for each kilogram of steel.'],
      ['The length of the solid shaft is doubled. How does its angle of twist change?',
        'It doubles', ['It stays the same', 'It becomes half', 'It becomes eight times'],
        'The angle is TL/JG, so it is proportional to the length. The shear stress does not change.'],
    ]],
    ['A long steel column with pinned ends is loaded along its axis until it buckles.', [
      ['Which property of the steel is in Euler’s formula for the buckling load?',
        'Modulus of elasticity', ['Yield strength', 'Ultimate strength', 'Shear modulus'],
        'A long column fails by loss of stability, so a stronger grade of steel does not help.'],
      ['About which axis does the column buckle, if it is braced only at its ends?',
        'The axis with the least radius of gyration', ['The axis with the greatest radius of gyration', 'The axis with the greatest moment of inertia', 'The axis along the length of the column'],
        'The slenderness ratio is greatest about that axis.'],
      ['Both ends are changed from pinned to fixed. How does the ideal buckling load change?',
        'It becomes four times', ['It doubles', 'It stays the same', 'It becomes half'],
        'The effective length is half, and the load varies inversely with its square.'],
    ]],
  ],

  refs: ['Mechanics of materials: stress, strain, bending, torsion and buckling'],
  status: 'verified',
});
