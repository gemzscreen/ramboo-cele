// The lectures of all subjects, keyed by topic id, in taxonomy order.
import { PSAD_LECTURES } from './psad.js';
import { MSTE_LECTURES } from './mste.js';
import { HGE_LECTURES } from './hge.js';

export const LECTURES = [['PSAD', PSAD_LECTURES], ['MSTE', MSTE_LECTURES], ['HGE', HGE_LECTURES]].flatMap(([subject, lectures]) =>
  Object.entries(lectures).map(([topic_id, lecture]) => ({ subject, topic_id, code: [], ...lecture })));
