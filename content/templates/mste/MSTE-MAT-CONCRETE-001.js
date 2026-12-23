// MSTE-MAT-CONCRETE-001 — fresh and hardened concrete: definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-MAT-CONCRETE-001',
  subject: 'MSTE',
  topic: 'Materials for Construction',
  topic_id: 'mste.materials-for-construction',
  subtopic_id: 'mste.materials-for-construction.cement-concrete',
  archetype: 'Fresh and hardened concrete',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['Which factor has the greatest influence on the strength of fully compacted normal concrete?',
      'Water-cement ratio', ['Fineness modulus of the sand', 'Maximum size of the aggregate', 'Mixing time in the drum'],
      'More water per unit of cement leaves more pores in the paste, so the strength drops.'],
    ['What does the slump test measure?',
      'Consistency of fresh concrete', ['Compressive strength at early age', 'Initial setting time of the cement', 'Air content of the fresh concrete'],
      'The cone shows how much the fresh concrete settles under its own weight, which is a guide to its workability.'],
    ['A mixer truck arrives with stiff concrete, and the crew wants to add water on site beyond the design amount. What is the effect?',
      'The slump rises but the strength drops', ['The strength rises and the slump drops', 'Both rise', 'Neither changes'],
      'The added water raises the water-cement ratio. A plasticizer raises the slump without that loss.'],
    ['Concrete was dropped freely from a great height into a column form, and the stones collected at the bottom. What is this defect called?',
      'Segregation', ['Bleeding', 'Creep', 'Carbonation'],
      'The heavy stones fall away from the mortar. A tremie or a drop chute limits the free fall.'],
    ['Water rises to the top of a newly placed slab as the solids settle. What is this called?',
      'Bleeding', ['Segregation', 'Hydration', 'Efflorescence'],
      'Some bleeding is normal. Finishing the surface while bleed water is on it gives a weak, dusty top.'],
    ['A sustained load makes a concrete beam sag more and more over the years. What is this behaviour called?',
      'Creep', ['Shrinkage', 'Fatigue', 'Bleeding'],
      'Creep is the slow growth of strain under constant stress. Shrinkage happens even with no load.'],
    ['A cold joint forms in a wall. What is its usual cause?',
      'New concrete was placed against concrete that had begun to set', ['Water for curing was applied for too many days after placing', 'The forms were removed several days later than planned', 'The bars were placed closer than the size of the aggregate'],
      'The two layers do not bond, which leaves a weak plane that can leak. Continuous placing or a retarder prevents it.'],
    ['Why is new concrete kept moist for several days after placing?',
      'So that the cement can keep hydrating', ['To wash the unused cement out of the pores', 'To raise its water-cement ratio after placing', 'To stop the reinforcing bars from expanding'],
      'If the surface dries early, hydration stops there. The result is lower strength, dusting and shrinkage cracks.'],
    ['At what age is the specified compressive strength of concrete normally tested, unless the plans say otherwise?',
      '28 days', ['3 days', '14 days', '60 days'],
      'Tests at 7 days give an early warning, but acceptance is normally based on 28 days.'],
    ['Compared with its compressive strength, how strong is plain concrete in direct tension?',
      'About one-tenth as strong', ['About equal in strength', 'About one-half as strong', 'About one-hundredth as strong'],
      'This weakness in tension is the reason for reinforcing bars on the tension side of a beam.'],
    ['Which admixture helps on a hot day when the concrete must travel a long way?',
      'Retarder', ['Accelerator', 'Foaming agent', 'Waterproofing agent'],
      'A retarder delays the setting, so that the concrete can still be placed and vibrated.'],
  ],

  refs: ['ASTM C143, slump', 'ASTM C31 and C39, cylinders and compressive strength'],
  status: 'verified',
});
