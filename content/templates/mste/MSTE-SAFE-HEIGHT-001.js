// MSTE-SAFE-HEIGHT-001 — scaffolds, ladders and lifting: definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-SAFE-HEIGHT-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.work-at-height-excavation',
  archetype: 'Scaffolds, ladders and lifting',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['Which scaffold has a platform carried by ropes from the roof and can be raised or lowered along the face of a building?',
      'Suspended scaffold', ['Trestle scaffold', 'Single-pole scaffold', 'Mobile tower scaffold'],
      'A suspended scaffold is hung from above, so it suits painting and window work on tall buildings. The other three stand on the ground or floor.'],
    ['Which scaffold has a platform on beams that project from inside the building through window openings?',
      'Outrigger scaffold', ['Double-pole scaffold', 'Suspended scaffold', 'Trestle scaffold'],
      'The outrigger beams are held down inside the building, so nothing stands on the ground outside.'],
    ['How does a double-pole scaffold differ from a single-pole scaffold?',
      'It has two rows of standards and does not rest on the wall', ['It is fixed to the wall at every floor by steel anchors', 'It has one row of standards placed at twice the spacing', 'It hangs from the roof on two lines of rope'],
      'In a single-pole scaffold the putlogs rest in the wall on one side. A double-pole, or independent, scaffold carries its load on its own two rows.'],
    ['What do the diagonal braces of a scaffold mainly provide?',
      'Stability against sidesway', ['A handhold for climbing', 'Support for the toe board', 'Protection from falling objects'],
      'The rectangular frames can rack sideways. Diagonals form triangles that hold them in shape.'],
    ['A steel scaffold is to be erected on newly filled ground. What should be placed under its legs?',
      'Base plates on timber sole plates', ['Loose hollow blocks', 'Stacked bricks', 'Nothing, if the legs are pushed into the soil'],
      'Base plates and sole plates spread the load and keep the legs from sinking unevenly. Blocks and bricks can crack or shift.'],
    ['A straight ladder leans against a wall. Which slope is the usual rule for a safe setup?',
      'One unit out for every four units up', ['One unit out for every two units up', 'One unit out for every one unit up', 'One unit out for every eight units up'],
      'The 1 to 4 rule puts the ladder at about 75° from the ground. Flatter ladders can slide out at the base, and steeper ones can tip back.'],
    ['In good safety practice, when should a scaffold be inspected by a competent person?',
      'Before each shift, and after any event that could weaken it', ['Once a year, together with the lifting equipment', 'Only on the day it is erected and the day it is taken down', 'Whenever the number of workers on it changes'],
      'Rain, wind, impact and changes made by other trades can weaken a scaffold that was safe the day before.'],
    ['From what height above the ground does D.O. 13 require a harness and lifeline for a worker on an unguarded surface?',
      '6 meters', ['12 meters', '15 meters', '20 meters'],
      'D.O. 13 sets 6 meters or more above ground or water for unguarded surfaces, and also covers other fall hazards. Many companies use a lower limit, near 2 meters, as better practice.'],
    ['What is the main job of a rigger’s tag line during a crane lift?',
      'To control the swing of the load from a safe distance', ['To carry a part of the load when the hook is overloaded', 'To show the operator how high the hook has been raised', 'To hold the crane in place when its outriggers are not used'],
      'A tag line lets a worker guide the load without touching it or standing under it. It carries no weight.'],
    ['What happens to the safe load of a mobile crane when its boom is lowered to reach farther out?',
      'It decreases, because the load radius grows', ['It increases, because the boom is lower', 'It stays the same for any radius', 'It increases, because the cable is shorter'],
      'The overturning moment is the load times its radius. A longer radius leaves a smaller safe load, which is why the operator reads the load chart at the largest radius of the lift.'],
    ['Who is allowed to give the signal to stop during a crane lift?',
      'Anyone who sees a danger', ['Only the assigned signalman', 'Only the crane operator', 'Only the lifting supervisor'],
      'Normal signals come from one signalman to avoid confusion, but a stop signal is obeyed no matter who gives it.'],
  ],

  refs: ['OSHS Rule 1414, scaffoldings', 'DOLE D.O. 13, s. 1998, Section 6', 'OSHA 29 CFR 1926.451, scaffold inspection (good practice)'],
  status: 'verified',
});
