// HGE-STRENGTH-THEORY-001 — Soil strength and tests: theory. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'HGE-STRENGTH-THEORY-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.lab-shear-tests',
  archetype: 'Soil strength and tests: theory',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json

  // [situation, three of [question, right answer, wrong answers, why]]
  situations: [
    ['A soils laboratory must choose shear tests for different samples.', [
      ['Which test shears the soil along a fixed horizontal plane?',
        'Direct shear test', ['Unconfined compression test', 'Triaxial test', 'Oedometer test'],
        'The box is split at mid-height, so the failure plane is forced and may not be the weakest one.'],
      ['Which test can control drainage and measure the pore water pressure?',
        'Triaxial test', ['Direct shear test', 'Unconfined compression test', 'Laboratory vane test'],
        'The sample is sealed in a rubber membrane with a drain line that can be opened, closed or joined to a gauge.'],
      ['Which sample cannot be tested in an unconfined compression test?',
        'Clean dry sand', ['Saturated soft clay', 'Stiff clay', 'Clayey silt'],
        'With no confining pressure, clean dry sand has no cohesion to hold it together and cannot stand as a cylinder.'],
    ]],
    ['Three triaxial tests are planned on a saturated clay: UU, CU and CD.', [
      ['What do the letters CD stand for?',
        'Consolidated-drained', ['Compacted-dry', 'Confined-direct', 'Cohesive-dense'],
        'The sample first consolidates under the cell pressure, then is sheared slowly enough for the water to drain.'],
      ['Which test best represents the end of rapid loading of a saturated clay, before any drainage?',
        'UU test', ['CD test', 'Consolidation test', 'Constant head test'],
        'No drainage is allowed at any stage, so it gives the short-term, undrained strength.'],
      ['For a saturated clay in UU tests at different cell pressures, how does the total stress strength line look?',
        'Horizontal, with a friction angle of zero', ['Vertical, at the cell pressure', 'Sloped at 45°, through the origin', 'Curved, and falling as the pressure rises'],
        'Added cell pressure only raises the pore pressure, so all the circles have the same size.'],
    ]],
    ['A sand sample is brought to failure in a drained triaxial test, and its Mohr circle is drawn.', [
      ['Which angle does the failure plane make with the major principal plane, on which the major principal stress acts?',
        '45° + φ/2', ['45° − φ/2', 'φ', '90° − φ'],
        'The major principal plane is horizontal in this test, so the failure plane is steeper than 45°. Measured from the direction of the major principal stress, the angle is 45° − φ/2.'],
      ['The cohesion of the clean sand is zero. Where does its strength line start?',
        'At the origin of the graph', ['On the shear axis, above the origin', 'On the normal stress axis, right of the origin', 'On the shear axis, below the origin'],
        'With no normal stress, clean dry sand has no strength.'],
      ['What happens to the deviator stress at failure when the cell pressure is doubled?',
        'It doubles', ['It stays the same', 'It becomes half as large', 'It becomes four times as large'],
        'For a soil with no cohesion, both principal stresses at failure keep the same ratio, so their difference grows in proportion.'],
    ]],
    ['Field tests are planned at a site with sand over very soft clay.', [
      ['Which test counts the blows of a hammer that drives a split-spoon sampler?',
        'Standard penetration test', ['Cone penetration test', 'Vane shear test', 'Plate load test'],
        'The N value is the number of blows for the last 300 mm of a 450 mm drive.'],
      ['Which field test is best for the undrained strength of the very soft clay?',
        'Vane shear test', ['Standard penetration test', 'Sand cone test', 'Plate load test at the ground surface'],
        'Four blades are turned in the clay, and the torque at failure gives its strength. The split spoon may sink under its own weight there.'],
      ['Which test pushes an instrumented rod at a steady speed and gives a nearly continuous record?',
        'Cone penetration test', ['Standard penetration test', 'Vane shear test', 'Pressuremeter test'],
        'It records tip resistance and side friction, but it brings up no soil sample.'],
    ]],
    ['A dense sand and a loose sand are sheared slowly under the same normal stress.', [
      ['How does the dense sand change in volume near failure?',
        'It expands', ['It shrinks at a steady rate', 'It keeps exactly the same volume', 'It first expands, then collapses'],
        'The interlocked grains must ride over each other. This is called dilation.'],
      ['How does the shear stress of the dense sand vary with displacement?',
        'It reaches a peak, then drops to a lower value', ['It rises steadily with no limit', 'It stays constant from the start', 'It drops first, then rises to a peak'],
        'Once the interlock is lost, the strength falls to the same final value as that of the loose sand.'],
      ['At large displacements, how do the strengths of the two sands compare?',
        'They become nearly equal', ['The dense sand stays twice as strong', 'The loose sand becomes much stronger', 'Both drop to zero'],
        'Both reach about the same void ratio in the shear zone, which is called the critical state.'],
    ]],
  ],

  refs: ['Mohr-Coulomb strength theory', 'ASTM D3080 (direct shear), D2166 (unconfined), D2850 (UU), D4767 (CU), D7181 (CD); D1586 (SPT), D2573 (field vane), D5778 (cone)'],
  status: 'verified',
});
