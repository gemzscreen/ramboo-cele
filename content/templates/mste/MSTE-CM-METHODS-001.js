// MSTE-CM-METHODS-001 — Equipment and construction methods. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-CM-METHODS-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.construction-methods',
  archetype: 'Equipment and construction methods',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['Which machine is best suited to dig a trench below the level on which it stands?',
      'Backhoe', ['Front shovel', 'Motor grader', 'Scraper'],
      'A backhoe pulls its bucket toward itself and digs below its tracks. A front shovel digs a bank above its level.'],
    ['Which machine gives a road subgrade its final shape and level?',
      'Motor grader', ['Bulldozer', 'Clamshell', 'Dump truck'],
      'Its long blade can be set at fine angles. A bulldozer moves large volumes but does not finish to close tolerance.'],
    ['Which roller is best for compacting clay in layers?',
      'Sheepsfoot roller', ['Smooth steel vibratory roller', 'Rubber-tired finishing roller', 'Grid roller'],
      'Its feet knead the clay from the bottom of the layer up. Vibration works best on sand and gravel.'],
    ['Which type of roller is best for compacting clean sand?',
      'Vibratory smooth drum roller', ['Sheepsfoot roller', 'Static tamping foot roller', 'Static smooth steel roller'],
      'Vibration shakes the grains into a denser packing. Kneading by feet does little to clean sand.'],
    ['Which machine loads, hauls and spreads earth by itself over medium distances?',
      'Scraper', ['Clamshell', 'Power shovel', 'Grader'],
      'A scraper cuts a thin layer into its bowl, carries it and spreads it, so no separate loader or truck is needed.'],
    ['Which crane bucket is suited to digging a deep, narrow shaft straight down?',
      'Clamshell', ['Dragline', 'Front shovel', 'Skid-steer bucket'],
      'Its two halves close on the soil below the boom tip. A dragline casts out and suits wide, wet cuts.'],
    ['Soil grows in volume when it is dug from its natural state. What is this increase called?',
      'Swell', ['Shrinkage', 'Settlement', 'Heave'],
      'Loose volume is larger than bank volume, so haul trucks must be counted by loose volume. Shrinkage is the loss on compaction.'],
    ['Which concrete placing method is right for a bored pile hole filled with water?',
      'Tremie', ['Free fall from the top', 'Shotcrete', 'Wheelbarrow and chute'],
      'The pipe’s end stays inside the fresh concrete, so that the concrete rises and pushes the water out without mixing with it.'],
    ['Why should an internal vibrator not be used to move concrete sideways in the forms?',
      'It causes segregation', ['It speeds up the setting', 'It leaves too little water for curing', 'It lowers the temperature too much'],
      'The mortar runs ahead and leaves the stones behind. Concrete is placed close to its final position and vibrated in place.'],
    ['Which formwork moves up almost without stopping while concrete is placed, as for silos and chimneys?',
      'Slip form', ['Flying form', 'Stay-in-place form', 'Knock-down form'],
      'The form climbs on jacks as the concrete below hardens enough to stand. A flying form is lifted from floor to floor by crane.'],
    ['The forms and shores of a new slab are removed. Which props are then set snugly under it to help carry the construction loads above?',
      'Reshores', ['Wales', 'Form ties', 'Stakes'],
      'Reshores share the load of the floors under construction above. Wales and ties belong to wall forms.'],
    ['High-strength steel tendons are stressed after the concrete has hardened. What is this method called?',
      'Post-tensioning', ['Pre-tensioning', 'Cold working', 'Tilt-up construction'],
      'The tendons lie in ducts and are anchored at the ends of the member. In pre-tensioning they are stressed before the concrete is placed.'],
  ],

  refs: ['Standard construction equipment and methods practice'],
  status: 'verified',
});
