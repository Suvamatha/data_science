import type { CompanionExpression, CompanionId } from './companionConfig';

import mikasaNeutral from '../assets/companions/mikasa/neutral.png';

import hinataNeutral from '../assets/companions/hinata/neutral.png';
import hinataSmiling from '../assets/companions/hinata/smiling.png';
import hinataSurprised from '../assets/companions/hinata/surprised.png';
import hinataThinking from '../assets/companions/hinata/thinking.png';

export const COMPANION_PORTRAITS: Record<CompanionId, string> = {
  mikasa: mikasaNeutral,
  hinata: hinataSmiling,
};

/**
 * Maps each character + expression to its PNG asset.
 * Note: Mikasa's 5 expression variants and Hinata's happy/blushing variants
 * fall back to the closest generated illustration until those 7 PNGs are added.
 */
export const COMPANION_EXPRESSION_ASSETS: Record<
  CompanionId,
  Record<CompanionExpression, string>
> = {
  mikasa: {
    neutral: mikasaNeutral,
    happy: mikasaNeutral,
    smiling: mikasaNeutral,
    surprised: mikasaNeutral,
    thinking: mikasaNeutral,
    blushing: mikasaNeutral,
  },
  hinata: {
    neutral: hinataNeutral,
    happy: hinataSmiling,
    smiling: hinataSmiling,
    surprised: hinataSurprised,
    thinking: hinataThinking,
    blushing: hinataSmiling,
  },
};
