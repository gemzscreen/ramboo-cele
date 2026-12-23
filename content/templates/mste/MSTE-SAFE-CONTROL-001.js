// MSTE-SAFE-CONTROL-001 — hazard control and protective equipment: definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-SAFE-CONTROL-001',
  subject: 'MSTE',
  topic: 'Construction Occupational Safety and Health',
  topic_id: 'mste.construction-occupational-safety-and-health',
  subtopic_id: 'mste.construction-occupational-safety-and-health.hazards-ppe',
  archetype: 'Hazard control and protective equipment',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['Roof trusses are painted on the ground before they are lifted, so that no painter has to work at height. Which control is this for the painters’ fall hazard?',
      'Elimination', ['Engineering control', 'Administrative control', 'Personal protective equipment'],
      'The painters no longer work at height, so their fall hazard is gone. Elimination is the first choice in the hierarchy of controls.'],
    ['Guardrails are fixed along the open edge of a slab. Which type of hazard control is this?',
      'Engineering control', ['Substitution', 'Administrative control', 'Elimination'],
      'The edge is still there, but a physical barrier separates people from it. That is an engineering control.'],
    ['Workers near a rock drill are rotated every two hours to limit their noise exposure. Which type of control is this?',
      'Administrative control', ['Engineering control', 'Substitution of the method', 'Elimination of the hazard'],
      'Job rotation changes how people work, not the source of the noise.'],
    ['A painter changes from a solvent-based to a water-based paint inside a closed room. Which type of control is this?',
      'Substitution', ['Elimination', 'Administrative control', 'Engineering control'],
      'The painting is still done, but with a less harmful material.'],
    ['Why does protective equipment rank last in the hierarchy of controls?',
      'The hazard remains, and protection depends on correct use', ['It costs more than the other measures over the whole project', 'It is needed only on projects with many workers', 'It may be used only after the DOLE has given approval'],
      'Protective equipment does nothing to the hazard itself. If it fails or is not worn, the worker is exposed.'],
    ['Which equipment stops a fall after it has started?',
      'Full-body harness with a lanyard and an anchor', ['Guardrail with midrail and toe board', 'Travel restraint line set short of the edge', 'Secured cover over a floor opening'],
      'A harness system is fall arrest. The guardrail, the restraint line and the cover all prevent the fall from starting.'],
    ['A worker cuts concrete with a power saw. Water is sprayed on the blade, but some fine silica dust remains in the air. What must the worker wear against the dust?',
      'A respirator suited to fine dust', ['A dust mask made of cotton cloth', 'A clear full-face plastic shield', 'Goggles and a pair of ear muffs'],
      'Fine silica reaches deep into the lungs and causes silicosis. Only a proper respirator filters it. A face shield stops chips, not dust.'],
    ['What is the main purpose of a toe board on a raised platform?',
      'To keep tools and materials from falling on people', ['To stiffen the edge of the platform against bending', 'To give workers a firm anchor for their lifelines', 'To stop a worker’s body from rolling under the midrail'],
      'A toe board is a low upright strip at the platform edge. The guardrail protects the people on the platform, the toe board protects those under it.'],
    ['Before repairing a concrete mixer, a mechanic isolates its power, secures the switch with a personal key and hangs a warning notice. What is this procedure called?',
      'Lockout and tagout', ['Hot work permit system', 'Job hazard analysis', 'Pre-use inspection'],
      'Isolating the energy and locking it keeps someone else from starting the machine during the repair.'],
    ['Which permit is required before welding or cutting near stored formwork lumber?',
      'Hot work permit', ['Confined space permit', 'Excavation permit', 'Lifting permit'],
      'Welding and cutting give off sparks. The permit confirms that combustibles are cleared or covered, with an extinguisher and a fire watch at hand.'],
    ['What should be done first before anyone enters a manhole that has been closed for months?',
      'Test the air for oxygen, flammable gas and toxic gas', ['Leave the cover open for an hour, then enter', 'Blow oxygen into the manhole to freshen the air', 'Lower a lighted candle to check for bad air'],
      'A confined space can kill without any smell or warning. The air is tested from outside, the space is ventilated, and an attendant stays at the opening. A flame could set off an explosion.'],
  ],

  refs: ['Hierarchy of controls: elimination, substitution, engineering, administrative, PPE', 'OSHS Rule 1080, personal protective equipment'],
  status: 'verified',
});
