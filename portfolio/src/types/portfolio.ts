export type ScreenId = 'landing' | 'worlds' | 'projects' | 'details';

export type WorldAccent = 'cyan' | 'purple';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Planned';

export type VisualIllustrationType = 'student-system' | 'digit-recognition';

export interface PlayerProfile {
  name: string;
  handle: string;
  roleTitle: string;
  githubUrl: string;
  repoUrl: string;
  gameTitle: string;
  gameSubtitle: string;
  intro: string;
}

export interface Subcategory {
  id: string;
  name: string;
  description: string;
  badge: string;
}

export interface ProjectScreenshot {
  src: string;
  title: string;
  caption: string;
}

export interface ProjectTemplateFile {
  name: string;
  sourcePath: string;
  publicUrl: string;
}

export interface FlaskBackendConfig {
  defaultUrl: string;
  secondaryUrl?: string;
  startCommand: string;
}

export interface Project {
  id: string;
  code: string;
  worldId: string;
  subcategoryId?: string;
  name: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  whyBuilt: string;
  whatLearned: string[];
  technologies: string[];
  mainFeatures: string[];
  difficulty: DifficultyLevel;
  status: ProjectStatus;
  githubUrl: string;
  liveDemoUrl?: string;
  visualType: VisualIllustrationType;
  visualCaption: string;
  screenshots: ProjectScreenshot[];
  templates: ProjectTemplateFile[];
  flaskBackend: FlaskBackendConfig;
}

export interface World {
  id: string;
  code: string;
  title: string;
  theme: string;
  description: string;
  accent: WorldAccent;
  environmentTag: string;
  subcategories: Subcategory[];
}
