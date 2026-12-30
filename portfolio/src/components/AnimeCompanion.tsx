import React, { useEffect, useState } from 'react';
import {
  COMPANION_PROFILES,
  type CompanionExpression,
  type CompanionId,
} from '../data/companionConfig';
import { COMPANION_EXPRESSION_ASSETS, COMPANION_PORTRAITS } from '../data/companionAssets';
import { CLICK_DIALOGUES, getContextualDialogue } from '../data/companionDialogues';
import type { ScreenId } from '../types/portfolio';
import { CharacterSwitcher } from './CharacterSwitcher';
import { SpeechBubble } from './SpeechBubble';

interface AnimeCompanionProps {
  companionId: CompanionId;
  onChangeCompanion: (id: CompanionId) => void;
  screen: ScreenId;
  activeWorldId?: string;
  activeProjectName?: string;
  variant: 'hero' | 'panel' | 'compact';
  onInteractSound?: () => void;
}

export const AnimeCompanion: React.FC<AnimeCompanionProps> = ({
  companionId,
  onChangeCompanion,
  screen,
  activeWorldId,
  activeProjectName,
  variant,
  onInteractSound,
}) => {
  const [clickCount, setClickCount] = useState(0);
  const [overrideDialogue, setOverrideDialogue] = useState<{
    text: string;
    expression: CompanionExpression;
  } | null>(null);
  const [minimized, setMinimized] = useState(false);
  const [bouncing, setBouncing] = useState(false);

  // Reset click override when navigation context or companion changes
  useEffect(() => {
    setOverrideDialogue(null);
  }, [companionId, screen, activeWorldId, activeProjectName]);

  const profile = COMPANION_PROFILES[companionId];
  const contextual = getContextualDialogue(companionId, {
    screen,
    worldId: activeWorldId,
    projectName: activeProjectName,
  });

  const activeDialogue = overrideDialogue ?? contextual;
  const activeImage = COMPANION_EXPRESSION_ASSETS[companionId][activeDialogue.expression];
  const isCyan = profile.accentColor === 'cyan';

  const handleCharacterClick = () => {
    onInteractSound?.();
    const list = CLICK_DIALOGUES[companionId];
    const next = list[clickCount % list.length];
    setOverrideDialogue(next);
    setClickCount((c) => c + 1);
    setMinimized(false);
    setBouncing(true);
    window.setTimeout(() => setBouncing(false), 320);
  };

  if (variant === 'hero') {
    return (
      <div className="flex w-full max-w-sm flex-col items-center gap-3">
        {/* Character Switcher */}
        <CharacterSwitcher
          selectedId={companionId}
          onSelect={(id) => {
            onInteractSound?.();
            onChangeCompanion(id);
          }}
          portraits={COMPANION_PORTRAITS}
        />

        {/* Speech Bubble */}
        <div className="w-full">
          <SpeechBubble
            profile={profile}
            message={activeDialogue.text}
            minimized={minimized}
            onToggleMinimize={() => setMinimized((m) => !m)}
          />
        </div>

        {/* Half-Body 2D Anime Illustration */}
        <button
          type="button"
          onClick={handleCharacterClick}
          aria-label={`Interact with ${profile.fullName} (${activeDialogue.expression} expression)`}
          className={`glass-panel corner-brackets group relative flex h-[310px] w-[250px] items-end justify-center overflow-hidden rounded-2xl border transition-all duration-300 hover:scale-[1.01] sm:h-[350px] sm:w-[285px] ${
            isCyan
              ? 'border-cyan-400/45 shadow-[0_0_28px_rgba(34,211,238,0.2)]'
              : 'border-purple-400/45 shadow-[0_0_28px_rgba(168,85,247,0.22)]'
          }`}
        >
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-2/3 blur-2xl ${
              isCyan ? 'bg-cyan-500/15' : 'bg-purple-500/15'
            }`}
          />
          <img
            key={`${companionId}-${activeDialogue.expression}`}
            src={activeImage}
            alt={`${profile.fullName} (${activeDialogue.expression})`}
            className={`animate-float-slow relative z-10 h-[96%] w-auto object-contain object-bottom transition-all duration-300 ${
              bouncing ? '-translate-y-2 scale-[1.03]' : ''
            }`}
          />
          <span className="absolute right-2.5 bottom-2 z-20 rounded border border-slate-700/80 bg-slate-950/80 px-2 py-0.5 font-mono-tech text-[10px] text-slate-300 opacity-85 transition-opacity group-hover:opacity-100">
            {activeDialogue.expression.toUpperCase()} • CLICK ME
          </span>
        </button>
      </div>
    );
  }

  // Panel / Compact variant for World Selection, Project Selection, Project Inspection
  const isCompact = variant === 'compact';

  return (
    <div
      className={`glass-panel flex flex-col justify-between gap-3 rounded-2xl border p-3 sm:flex-row sm:items-center sm:p-4 ${
        isCyan
          ? 'border-cyan-500/35 shadow-[0_0_20px_rgba(34,211,238,0.12)]'
          : 'border-purple-500/35 shadow-[0_0_20px_rgba(168,85,247,0.14)]'
      }`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={handleCharacterClick}
          aria-label={`Interact with ${profile.fullName}`}
          className={`relative shrink-0 overflow-hidden rounded-xl border bg-slate-950/80 transition-transform hover:scale-105 ${
            isCompact ? 'h-16 w-16 sm:h-20 sm:w-20' : 'h-20 w-20 sm:h-24 sm:w-24'
          } ${isCyan ? 'border-cyan-400/50' : 'border-purple-400/50'}`}
        >
          <img
            key={`${companionId}-${activeDialogue.expression}`}
            src={activeImage}
            alt={`${profile.fullName} (${activeDialogue.expression})`}
            className={`h-full w-full object-cover object-top transition-all duration-300 ${
              bouncing ? 'scale-105' : ''
            }`}
          />
        </button>

        <div className="min-w-0 flex-1">
          <SpeechBubble
            profile={profile}
            message={activeDialogue.text}
            minimized={minimized}
            onToggleMinimize={() => setMinimized((m) => !m)}
          />
        </div>
      </div>

      <div className="flex shrink-0 justify-end">
        <CharacterSwitcher
          compact
          selectedId={companionId}
          onSelect={(id) => {
            onInteractSound?.();
            onChangeCompanion(id);
          }}
          portraits={COMPANION_PORTRAITS}
        />
      </div>
    </div>
  );
};
