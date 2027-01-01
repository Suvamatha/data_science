import type {
  CompanionExpression,
  CompanionId,
  CompanionPose,
} from './companionConfig';

import mikasaNeutral from '../assets/companions/mikasa/neutral.png';

import hinataNeutral from '../assets/companions/hinata/neutral.png';
import hinataSmiling from '../assets/companions/hinata/smiling.png';
import hinataSurprised from '../assets/companions/hinata/surprised.png';
import hinataThinking from '../assets/companions/hinata/thinking.png';

export const COMPANION_PORTRAITS: Record<CompanionId, string> = {
  mikasa: mikasaNeutral,
  hinata: hinataSmiling,
};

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

/**
 * Resolves the best available 2D illustration for a (companion, pose, expression).
 * Dedicated pose PNGs can be registered here as they are added; until then,
 * it resolves to the character's matching expression illustration without fake filters.
 */
const POSE_ASSET_OVERRIDES: Partial<
  Record<CompanionId, Partial<Record<CompanionPose, string>>>
> = {};

export function getCompanionArtwork(
  companionId: CompanionId,
  pose: CompanionPose,
  expression: CompanionExpression,
): string {
  const poseMatch = POSE_ASSET_OVERRIDES[companionId]?.[pose];
  if (poseMatch) return poseMatch;
  return COMPANION_EXPRESSION_ASSETS[companionId][expression];
}

export const ARTWORK_INVENTORY = {
  available: [
    'mikasa/neutral.png',
    'hinata/neutral.png',
    'hinata/smiling.png',
    'hinata/surprised.png',
    'hinata/thinking.png',
  ],
  missingExpressions: [
    'mikasa/happy.png',
    'mikasa/smiling.png',
    'mikasa/surprised.png',
    'mikasa/thinking.png',
    'mikasa/blushing.png',
    'hinata/happy.png',
    'hinata/blushing.png',
  ],
  missingPoses: [
    'mikasa/arms_crossed.png',
    'mikasa/confident.png',
    'mikasa/thinking.png',
    'mikasa/protective.png',
    'mikasa/waving.png',
    'hinata/shy_hands_together.png',
    'hinata/happy.png',
    'hinata/thinking.png',
    'hinata/waving.png',
    'hinata/encouraging.png',
  ],
};
