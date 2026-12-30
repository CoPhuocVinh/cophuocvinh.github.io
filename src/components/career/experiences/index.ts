/** Career details partials keyed by `Experience.event` (see `src/config/experiences.ts`). */
import type { ExperienceEvent } from '~/config/experiences';
import Efl from './Efl.astro';
import Fpt from './Fpt.astro';
import Fptu from './Fptu.astro';
import Mwg from './Mwg.astro';
import Ocb from './Ocb.astro';
import Younet from './Younet.astro';

export const EXPERIENCE_DETAILS: Record<ExperienceEvent, typeof Efl> = {
  'career-ocb': Ocb,
  'career-efl': Efl,
  'career-younet': Younet,
  'career-fpt': Fpt,
  'career-mwg': Mwg,
  'career-fptu': Fptu,
};
