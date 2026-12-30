import type { CompanionExpression, CompanionId } from './companionConfig';
import type { ScreenId } from '../types/portfolio';

export interface DialogueEntry {
  text: string;
  expression: CompanionExpression;
}

export interface CompanionContextParams {
  screen: ScreenId;
  worldId?: string;
  projectName?: string;
}

export function getContextualDialogue(
  companionId: CompanionId,
  { screen, worldId, projectName }: CompanionContextParams,
): DialogueEntry {
  if (companionId === 'mikasa') {
    if (screen === 'landing') {
      return {
        text: "You're here. Good. Let's explore what you've built.",
        expression: 'smiling',
      };
    }
    if (screen === 'worlds') {
      if (worldId === 'world-02-data-science') {
        return {
          text: 'Interesting. You built a digit recognizer using NumPy.',
          expression: 'thinking',
        };
      }
      return {
        text: "Your Python journey started here. Let's take a look.",
        expression: 'smiling',
      };
    }
    if (screen === 'projects') {
      if (worldId === 'world-02-data-science') {
        return {
          text: 'Which NumPy quest are we inspecting? Pick one and stay sharp.',
          expression: 'thinking',
        };
      }
      return {
        text: 'Select a Python project to inspect its architecture and live Flask app.',
        expression: 'neutral',
      };
    }
    // details
    return {
      text: projectName
        ? `Go ahead. Show them what you created in ${projectName}.`
        : 'Go ahead. Show them what you created.',
      expression: 'smiling',
    };
  }

  // Hinata Hyuga
  if (screen === 'landing') {
    return {
      text: 'H-hello! Welcome to your learning adventure!',
      expression: 'happy',
    };
  }
  if (screen === 'worlds') {
    if (worldId === 'world-02-data-science') {
      return {
        text: "That's amazing! Let's explore your digit recognition project!",
        expression: 'thinking',
      };
    }
    return {
      text: 'Wow! You learned Python and built your first project!',
      expression: 'happy',
    };
  }
  if (screen === 'projects') {
    if (worldId === 'world-02-data-science') {
      return {
        text: 'Which Data Science quest would you like to explore next?',
        expression: 'smiling',
      };
    }
    return {
      text: 'Which Python project should we look at together?',
      expression: 'smiling',
    };
  }
  return {
    text: projectName
      ? `I hope you're proud of what you've created in ${projectName}!`
      : "I hope you're proud of what you've created!",
    expression: 'happy',
  };
}

export const CLICK_DIALOGUES: Record<CompanionId, DialogueEntry[]> = {
  mikasa: [
    {
      text: 'Stay focused. Every project here runs on real Python and Flask code.',
      expression: 'surprised',
    },
    {
      text: "You're actually clicking me? Fine. Let's keep moving forward.",
      expression: 'blushing',
    },
    {
      text: 'Tip: You can use the Arrow keys, Enter, and Esc to navigate.',
      expression: 'thinking',
    },
  ],
  hinata: [
    {
      text: 'E-eh?! You clicked on me! I-I’ll do my best to guide you!',
      expression: 'blushing',
    },
    {
      text: 'You can test the live Flask apps right inside the project screen!',
      expression: 'happy',
    },
    {
      text: 'If you ever want to switch guides, Mikasa is right there too!',
      expression: 'surprised',
    },
  ],
};
