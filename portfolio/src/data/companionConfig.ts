export type CompanionId = 'mikasa' | 'hinata';

export type CompanionExpression =
  | 'neutral'
  | 'happy'
  | 'smiling'
  | 'surprised'
  | 'thinking'
  | 'blushing';

export type MikasaPose =
  | 'neutral_standing'
  | 'arms_crossed'
  | 'confident'
  | 'thinking'
  | 'protective'
  | 'waving';

export type HinataPose =
  | 'neutral_standing'
  | 'shy_hands_together'
  | 'happy'
  | 'thinking'
  | 'waving'
  | 'encouraging';

export type CompanionPose = MikasaPose | HinataPose;

export type CompanionEvent =
  | 'landing'
  | 'worlds'
  | 'world_python'
  | 'world_data_science'
  | 'projects'
  | 'project_select'
  | 'project_details'
  | 'live_preview'
  | 'preview_offline'
  | 'student_success'
  | 'digit_predicted'
  | 'companion_switched'
  | 'companion_clicked';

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
    personality: ['Calm', 'Confident', 'Protective', 'Direct', 'Occasionally teasing'],
    accentColor: 'cyan',
    tagline: 'Tactical & Focused Guide',
  },
  hinata: {
    id: 'hinata',
    name: 'Hinata',
    fullName: 'Hinata Hyuga',
    series: 'Naruto',
    personality: ['Sweet', 'Shy', 'Friendly', 'Encouraging', 'Gentle'],
    accentColor: 'purple',
    tagline: 'Gentle & Encouraging Guide',
  },
};

export const DEFAULT_COMPANION_ID: CompanionId = 'mikasa';
export const COMPANION_STORAGE_KEY = 'ds_quest_selected_companion';
