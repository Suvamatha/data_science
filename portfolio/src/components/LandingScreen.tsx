import React from 'react';
import {
  ChevronRight,
  Cpu,
  ExternalLink,
  Gamepad2,
  FolderGit2,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { CompanionEvent, CompanionId } from '../data/companionConfig';
import type { PlayerProfile } from '../types/portfolio';
import { AnimeCompanion } from './AnimeCompanion';

interface LandingScreenProps {
  profile: PlayerProfile;
  worldCount: number;
  projectCount: number;
  onStart: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  companionId: CompanionId;
  onChangeCompanion: (id: CompanionId) => void;
  activeEvent?: CompanionEvent | null;
  eventVariation?: number;
  onTriggerEvent?: (event: CompanionEvent) => void;
  onCompanionInteract?: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({
  profile,
  worldCount,
  projectCount,
  onStart,
  soundEnabled,
  onToggleSound,
  companionId,
  onChangeCompanion,
  activeEvent,
  eventVariation,
  onTriggerEvent,
  onCompanionInteract,
}) => {
  return (
    <div className="animate-screen-enter relative z-10 flex min-h-screen flex-col justify-between px-4 py-6 sm:px-8 sm:py-8">
      {/* Top Bar: Game Version & Audio Toggle */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <div className="flex items-center gap-2 rounded-full border border-cyan-500/30 bg-slate-900/70 px-3.5 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span className="font-mono-tech text-xs tracking-wider text-cyan-200">
            QUEST_OS v1.0 // READY
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase backdrop-blur-md transition-all ${
            soundEnabled
              ? 'border-purple-400/60 bg-purple-500/20 text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.3)]'
              : 'border-slate-700/80 bg-slate-900/70 text-slate-400 hover:border-cyan-500/40 hover:text-cyan-200'
          }`}
        >
          {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          <span>{soundEnabled ? 'Sound FX: ON' : 'Sound FX: OFF'}</span>
        </button>
      </div>

      {/* Center Hero: Game Title Screen + 3D Companion */}
      <main className="mx-auto my-8 grid w-full max-w-6xl items-center gap-8 lg:grid-cols-12">
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/40 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-purple-200 uppercase shadow-[0_0_20px_rgba(168,85,247,0.2)]">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            <span>Interactive Learning Portfolio</span>
          </div>

          <h1 className="font-display bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-4xl font-black tracking-wider text-transparent drop-shadow-[0_0_24px_rgba(34,211,238,0.3)] sm:text-5xl md:text-6xl">
            {profile.gameTitle}
          </h1>

          <p className="mt-4 font-display text-sm font-medium tracking-[0.18em] text-cyan-200/90 uppercase sm:text-lg">
            {profile.gameSubtitle}
          </p>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {profile.intro}
          </p>

          {/* Primary CTA */}
          <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
            <button
              type="button"
              onClick={onStart}
              className="animate-pulse-glow group relative inline-flex items-center gap-3 overflow-hidden rounded-xl border border-cyan-400/70 bg-gradient-to-r from-cyan-500/20 via-blue-600/25 to-purple-600/25 px-8 py-4 font-display text-base font-bold tracking-[0.16em] text-white uppercase transition-all duration-300 hover:scale-[1.03] hover:border-cyan-300 hover:from-cyan-500/35 hover:to-purple-600/35 active:scale-[0.99] sm:px-10 sm:py-4.5 sm:text-lg"
            >
              <Gamepad2 className="h-5 w-5 text-cyan-300 transition-transform duration-300 group-hover:rotate-12" />
              <span>START EXPLORING</span>
              <ChevronRight className="h-5 w-5 text-purple-300 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <span className="font-mono-tech text-xs text-slate-400">
              Press <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-cyan-300">ENTER</kbd> to begin
            </span>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <AnimeCompanion
            companionId={companionId}
            onChangeCompanion={onChangeCompanion}
            screen="landing"
            activeEvent={activeEvent}
            eventVariation={eventVariation}
            onTriggerEvent={onTriggerEvent}
            variant="hero"
            onInteractSound={onCompanionInteract}
          />
        </div>
      </main>

      {/* Bottom Player Profile HUD */}
      <footer className="mx-auto w-full max-w-4xl">
        <div className="glass-panel corner-brackets flex flex-col items-start justify-between gap-4 rounded-xl border border-cyan-500/25 px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/50 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 font-display text-lg font-bold text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.25)]">
              {profile.name.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-sm font-bold tracking-wider text-white uppercase">
                  {profile.name}
                </span>
                <span className="rounded border border-purple-500/40 bg-purple-500/15 px-2 py-0.5 font-mono-tech text-[10px] text-purple-200">
                  @{profile.handle}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-400">{profile.roleTitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-4 font-mono-tech text-xs">
              <div className="flex items-center gap-1.5 text-cyan-300">
                <Cpu className="h-4 w-4" />
                <span>{worldCount} Worlds</span>
              </div>
              <div className="flex items-center gap-1.5 text-purple-300">
                <Trophy className="h-4 w-4" />
                <span>{projectCount} Quests</span>
              </div>
            </div>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-cyan-400/60 hover:text-cyan-200 hover:shadow-[0_0_12px_rgba(34,211,238,0.25)]"
            >
              <FolderGit2 className="h-4 w-4" />
              <span>GitHub Profile</span>
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
