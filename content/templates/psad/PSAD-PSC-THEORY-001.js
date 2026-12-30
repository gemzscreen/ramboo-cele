// PSAD-PSC-THEORY-001 — Prestressed concrete: theory. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'PSAD-PSC-THEORY-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.prestress-losses',
  archetype: 'Prestressed concrete: theory',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json

  // [situation, three of [question, right answer, wrong answers, why]]
  situations: [
    ['A simply supported prestressed beam has its tendons placed below the centroid of the section.', [
      ['What stress does the prestress alone tend to produce at the bottom fiber?',
        'Compression', ['Tension', 'Pure shear', 'Zero stress'],
        'The axial force and its eccentric moment both compress the bottom, where the loads will later cause tension.'],
      ['What does the beam tend to do when the prestress is transferred?',
        'Camber upward', ['Sag downward', 'Twist about its axis', 'Lengthen along its axis'],
        'The eccentric force bends the beam up, while the weight of the beam acts against it.'],
      ['At transfer, where can the concrete crack at sections near the supports if the tendons are straight?',
        'At the top fiber', ['At the bottom fiber', 'At the level of the tendons', 'At the centroid of the section'],
        'Near the supports the weight causes little moment to balance the prestress. Draping or debonding the tendons reduces this tension.'],
    ]],
    ['The force in the tendons becomes smaller with time and with the way the beam is made.', [
      ['Which loss occurs in post-tensioned beams with ducts but not in pretensioned beams with straight strands?',
        'Friction', ['Creep of concrete', 'Shrinkage of concrete', 'Relaxation of steel'],
        'The tendon rubs on the duct as it is pulled, because of planned curves and small duct wobbles.'],
      ['Which loss is the slow drop of stress in steel held at constant length?',
        'Relaxation', ['Creep', 'Shrinkage', 'Anchorage set'],
        'Creep is the slow growth of strain in concrete under a lasting load.'],
      ['Which loss takes place at once when the wedges grip the strand?',
        'Anchorage set', ['Relaxation', 'Shrinkage', 'Creep'],
        'The strand slips a few millimeters as the wedges seat. The effect is greatest in short tendons.'],
    ]],
    ['The materials of a prestressed girder are being selected.', [
      ['Why is very high-strength steel used for the tendons?',
        'Enough stress remains after the losses', ['It has a much higher modulus than mild steel', 'It needs no protection against rust', 'It makes the concrete set faster'],
        'The losses may be 150 to 300 MPa. In ordinary steel they would take away most of the prestress.'],
      ['What is the main advantage of a prestressed girder over an ordinary reinforced one at service load?',
        'Cracks can be prevented or kept small', ['The steel needs no anchorage', 'The concrete does not creep', 'The ultimate load is always double'],
        'The concrete stays mostly in compression, so the whole section resists the load and deflections are smaller.'],
      ['A tendon follows a parabola with its low point at midspan. Which load does it apply to the beam?',
        'A uniform upward load', ['A uniform downward load', 'A single upward load at midspan', 'A torque along the span'],
        'This is the idea of load balancing: the upward load can cancel part of the weight.'],
    ]],
  ],

  refs: ['Prestressed concrete design: stresses, losses and tendons', 'NSCP 2015 Chapter 4'],
  status: 'verified',
});
