export type CompanionId = 'mikasa' | 'hinata';

export type CompanionExpression =
  | 'neutral'
  | 'happy'
  | 'smiling'
  | 'surprised'
  | 'thinking'
  | 'blushing';

export interface CompanionProfile {
  id: CompanionId;
  name: string;
  fullName: string;
  series: string;
  personality: string[];
  accentColor: 'cyan' | 'purple';
  tagline: string;
}

export const COMPANION_PROFILES: Record<CompanionId, CompanionProfile> = {
  mikasa: {
    id: 'mikasa',
    name: 'Mikasa',
    fullName: 'Mikasa Ackerman',
    series: 'Attack on Titan',
    personality: ['Calm', 'Confident', 'Protective', 'Direct'],
    accentColor: 'cyan',
    tagline: 'Tactical & Focused Guide',
  },
  hinata: {
    id: 'hinata',
    name: 'Hinata',
    fullName: 'Hinata Hyuga',
    series: 'Naruto',
    personality: ['Sweet', 'Shy', 'Friendly', 'Encouraging'],
    accentColor: 'purple',
    tagline: 'Gentle & Encouraging Guide',
  },
};

export const DEFAULT_COMPANION_ID: CompanionId = 'mikasa';
export const COMPANION_STORAGE_KEY = 'ds_quest_selected_companion';
