import type {
  CompanionEvent,
  CompanionExpression,
  CompanionId,
  CompanionPose,
} from './companionConfig';
import type { ScreenId } from '../types/portfolio';

export interface ResolvedCompanionState {
  pose: CompanionPose;
  expression: CompanionExpression;
  text: string;
  event: CompanionEvent;
}

interface PoseRule {
  pose: CompanionPose;
  expression: CompanionExpression;
  messages: ((projectName?: string) => string)[];
}

const MIKASA_RULES: Record<CompanionEvent, PoseRule> = {
  landing: {
    pose: 'waving',
    expression: 'smiling',
    messages: [
      () => "You're here. Good. Let's explore what you've built.",
      () => "Ready when you are. Let's see your progress.",
    ],
  },
  worlds: {
    pose: 'confident',
    expression: 'smiling',
    messages: [
      () => "Pick a sector. You've made progress. Keep going.",
      () => 'Choose where we deploy next—Python or Data Science.',
    ],
  },
  world_python: {
    pose: 'arms_crossed',
    expression: 'smiling',
    messages: [
      () => "Your Python journey started here. Let's take a look.",
      () => 'Solid OOP fundamentals. Enter Python World when ready.',
    ],
  },
  world_data_science: {
    pose: 'thinking',
    expression: 'thinking',
    messages: [
      () => 'Interesting. You built a digit recognizer using NumPy.',
      () => 'Numerical computing from scratch. Let’s inspect the model.',
    ],
  },
  projects: {
    pose: 'confident',
    expression: 'neutral',
    messages: [
      () => "Let's see what this project can do.",
      () => 'Select a quest to inspect its architecture and live app.',
    ],
  },
  project_select: {
    pose: 'confident',
    expression: 'smiling',
    messages: [
      (name) => (name ? `Interesting. Show me how ${name} works.` : 'Interesting. Show me how it works.'),
      (name) => (name ? `${name} is locked in. Open it to inspect.` : "Let's see what this project can do."),
    ],
  },
  project_details: {
    pose: 'thinking',
    expression: 'neutral',
    messages: [
      (name) => (name ? `Go ahead. Show them what you created in ${name}.` : 'Go ahead. Show them what you created.'),
      () => "Clean structure. Let's review how it runs.",
    ],
  },
  live_preview: {
    pose: 'protective',
    expression: 'neutral',
    messages: [
      (name) => (name ? `${name} is live. Test its features directly.` : 'Live app connected. Test it yourself.'),
      () => "Watching the live preview. Everything is responding.",
    ],
  },
  preview_offline: {
    pose: 'protective',
    expression: 'surprised',
    messages: [
      () => 'The local Flask server is offline. Start it or inspect the screenshots.',
      () => 'Backend not detected on that port. Switch to Screenshots or run start_dev.sh.',
    ],
  },
  student_success: {
    pose: 'confident',
    expression: 'smiling',
    messages: [
      () => "Clean execution. You've made progress. Keep going.",
      () => 'Student record updated. The Flask API handled it cleanly.',
    ],
  },
  digit_predicted: {
    pose: 'confident',
    expression: 'smiling',
    messages: [
      () => 'Prediction locked in. Solid NumPy work.',
      () => 'KNN found the nearest neighbors cleanly.',
    ],
  },
  companion_switched: {
    pose: 'arms_crossed',
    expression: 'smiling',
    messages: [
      () => "I'll take over from here. Stay sharp.",
      () => "Good choice. Let's inspect your code.",
    ],
  },
  companion_clicked: {
    pose: 'arms_crossed',
    expression: 'surprised',
    messages: [
      () => 'Stay focused. Every project here runs on real Python and Flask code.',
      () => "You're clicking me instead of your projects? Fine. Keep moving forward.",
      () => 'Tip: Arrow keys, Enter, and Esc work across every screen.',
    ],
  },
};

const HINATA_RULES: Record<CompanionEvent, PoseRule> = {
  landing: {
    pose: 'waving',
    expression: 'happy',
    messages: [
      () => 'H-hello! Welcome to your learning adventure!',
      () => "I'm so glad you're here! Ready to explore together?",
    ],
  },
  worlds: {
    pose: 'shy_hands_together',
    expression: 'smiling',
    messages: [
      () => "Let's explore the next project together!",
      () => "You're doing great. Keep learning!",
    ],
  },
  world_python: {
    pose: 'encouraging',
    expression: 'happy',
    messages: [
      () => 'Wow! You learned Python and built your first project!',
      () => 'Your Python foundation looks really strong!',
    ],
  },
  world_data_science: {
    pose: 'thinking',
    expression: 'thinking',
    messages: [
      () => "That's amazing! Let's explore your digit recognition project!",
      () => 'NumPy and KNN from scratch—let’s take a closer look!',
    ],
  },
  projects: {
    pose: 'encouraging',
    expression: 'smiling',
    messages: [
      () => 'Which project would you like to explore first?',
      () => "Every quest here shows how much you've grown!",
    ],
  },
  project_select: {
    pose: 'encouraging',
    expression: 'happy',
    messages: [
      (name) => (name ? `Ooh, ${name}! Let's open it and see how it works!` : "Let's explore this project together!"),
      () => "You're doing great. Keep learning!",
    ],
  },
  project_details: {
    pose: 'shy_hands_together',
    expression: 'happy',
    messages: [
      (name) => (name ? `Wow! You built ${name} yourself!` : 'Wow! You built this yourself!'),
      () => "I hope you're proud of what you've created!",
    ],
  },
  live_preview: {
    pose: 'encouraging',
    expression: 'smiling',
    messages: [
      (name) => (name ? `${name} is running live! Go ahead and try it out!` : 'The live app is ready—go ahead and try it!'),
      () => "It's so exciting seeing your Flask app work live!",
    ],
  },
  preview_offline: {
    pose: 'shy_hands_together',
    expression: 'surprised',
    messages: [
      () => "Oh! The Flask server isn't running right now—you can still view the screenshots!",
      () => 'No worries! Start ./start_dev.sh or switch to the Screenshots tab.',
    ],
  },
  student_success: {
    pose: 'happy',
    expression: 'happy',
    messages: [
      () => "Yay! That worked smoothly! You're doing great!",
      () => 'The student register updated right away!',
    ],
  },
  digit_predicted: {
    pose: 'happy',
    expression: 'happy',
    messages: [
      () => "Ooh! It recognized the digit! That's so cool!",
      () => 'Your NumPy KNN model predicted it right away!',
    ],
  },
  companion_switched: {
    pose: 'shy_hands_together',
    expression: 'blushing',
    messages: [
      () => "E-eh, you picked me? I'll do my best to guide you!",
      () => "Thank you! Let's explore your projects together!",
    ],
  },
  companion_clicked: {
    pose: 'shy_hands_together',
    expression: 'blushing',
    messages: [
      () => "E-eh?! You clicked on me! I-I'll do my best to guide you!",
      () => 'You can test the live Flask apps right inside the project screen!',
      () => 'If you want to hear Mikasa’s thoughts too, you can switch anytime!',
    ],
  },
};

export function eventFromScreen(
  screen: ScreenId,
  worldId?: string,
): CompanionEvent {
  if (screen === 'landing') return 'landing';
  if (screen === 'worlds') {
    if (worldId === 'world-02-data-science') return 'world_data_science';
    if (worldId === 'world-01-python') return 'world_python';
    return 'worlds';
  }
  if (screen === 'projects') return 'projects';
  return 'project_details';
}

export function resolveCompanionState(
  companionId: CompanionId,
  event: CompanionEvent,
  options?: { projectName?: string; variationIndex?: number },
): ResolvedCompanionState {
  const rules = companionId === 'mikasa' ? MIKASA_RULES : HINATA_RULES;
  const rule = rules[event] ?? rules.landing;
  const idx = (options?.variationIndex ?? 0) % rule.messages.length;
  return {
    pose: rule.pose,
    expression: rule.expression,
    text: rule.messages[idx](options?.projectName),
    event,
  };
}
