import React, { useState } from 'react';
import {
  COMPANION_PROFILES,
  type CompanionEvent,
  type CompanionId,
} from '../data/companionConfig';
import { COMPANION_PORTRAITS, getCompanionArtwork } from '../data/companionAssets';
import { eventFromScreen, resolveCompanionState } from '../data/companionPoseSystem';
import type { ScreenId } from '../types/portfolio';
import { CharacterSwitcher } from './CharacterSwitcher';
import { SpeechBubble } from './SpeechBubble';

interface AnimeCompanionProps {
  companionId: CompanionId;
  onChangeCompanion: (id: CompanionId) => void;
  screen: ScreenId;
  activeWorldId?: string;
  activeProjectName?: string;
  activeEvent?: CompanionEvent | null;
  eventVariation?: number;
  onTriggerEvent?: (event: CompanionEvent) => void;
  variant: 'hero' | 'panel' | 'compact';
  onInteractSound?: () => void;
}

export const AnimeCompanion: React.FC<AnimeCompanionProps> = ({
  companionId,
  onChangeCompanion,
  screen,
  activeWorldId,
  activeProjectName,
  activeEvent,
  eventVariation = 0,
  onTriggerEvent,
  variant,
  onInteractSound,
}) => {
  const [minimized, setMinimized] = useState(false);
  const [bouncing, setBouncing] = useState(false);

  const profile = COMPANION_PROFILES[companionId];
  const resolvedEvent = activeEvent ?? eventFromScreen(screen, activeWorldId);
  const state = resolveCompanionState(companionId, resolvedEvent, {
    projectName: activeProjectName,
    variationIndex: eventVariation,
  });

  const activeImage = getCompanionArtwork(companionId, state.pose, state.expression);
  const isCyan = profile.accentColor === 'cyan';

  const handleCharacterClick = () => {
    onInteractSound?.();
    onTriggerEvent?.('companion_clicked');
    setMinimized(false);
    setBouncing(true);
    window.setTimeout(() => setBouncing(false), 300);
  };

  const handleSwitch = (id: CompanionId) => {
    if (id === companionId) return;
    onInteractSound?.();
    onChangeCompanion(id);
  };

  const poseLabel = `${state.pose.replace(/_/g, ' ')} • ${state.expression}`;

  if (variant === 'hero') {
    return (
      <div className="flex w-full max-w-sm flex-col items-center gap-3">
        <CharacterSwitcher
          selectedId={companionId}
          onSelect={handleSwitch}
          portraits={COMPANION_PORTRAITS}
        />

        <div className="w-full">
          <SpeechBubble
            profile={profile}
            message={state.text}
            minimized={minimized}
            onToggleMinimize={() => setMinimized((m) => !m)}
          />
        </div>

        <button
          type="button"
          onClick={handleCharacterClick}
          aria-label={`Interact with ${profile.fullName} (${poseLabel})`}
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
            key={`${companionId}-${state.pose}-${state.expression}`}
            src={activeImage}
            alt={`${profile.fullName} — ${poseLabel}`}
            className={`animate-float-slow animate-screen-enter relative z-10 h-[96%] w-auto object-contain object-bottom transition-all duration-300 ${
              bouncing ? '-translate-y-2 scale-[1.03]' : ''
            }`}
          />
          <span className="absolute right-2.5 bottom-2 z-20 rounded border border-slate-700/80 bg-slate-950/80 px-2 py-0.5 font-mono-tech text-[10px] text-slate-300 uppercase opacity-90">
            {poseLabel}
          </span>
        </button>
      </div>
    );
  }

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
          aria-label={`Interact with ${profile.fullName} (${poseLabel})`}
          className={`relative shrink-0 overflow-hidden rounded-xl border bg-slate-950/80 transition-transform hover:scale-105 ${
            isCompact ? 'h-16 w-16 sm:h-20 sm:w-20' : 'h-20 w-20 sm:h-24 sm:w-24'
          } ${isCyan ? 'border-cyan-400/50' : 'border-purple-400/50'}`}
        >
          <img
            key={`${companionId}-${state.pose}-${state.expression}`}
            src={activeImage}
            alt={`${profile.fullName} — ${poseLabel}`}
            className={`animate-screen-enter h-full w-full object-cover object-top transition-all duration-300 ${
              bouncing ? 'scale-105' : ''
            }`}
          />
        </button>

        <div className="min-w-0 flex-1">
          <SpeechBubble
            profile={profile}
            message={state.text}
            minimized={minimized}
            onToggleMinimize={() => setMinimized((m) => !m)}
          />
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1.5">
        <CharacterSwitcher
          compact
          selectedId={companionId}
          onSelect={handleSwitch}
          portraits={COMPANION_PORTRAITS}
        />
        <span className="font-mono-tech text-[10px] text-slate-400 uppercase">{poseLabel}</span>
      </div>
    </div>
  );
};
