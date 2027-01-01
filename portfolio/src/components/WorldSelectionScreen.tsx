import React from 'react';
import {
  BrainCircuit,
  ChevronRight,
  Code2,
  FolderGit2,
  Layers,
  Terminal,
} from 'lucide-react';
import type { CompanionEvent, CompanionId } from '../data/companionConfig';
import type { Project, World } from '../types/portfolio';
import { AnimeCompanion } from './AnimeCompanion';

interface WorldSelectionScreenProps {
  worlds: World[];
  projects: Project[];
  focusedWorldId: string;
  onFocusWorld: (worldId: string) => void;
  onSelectWorld: (worldId: string) => void;
  companionId: CompanionId;
  onChangeCompanion: (id: CompanionId) => void;
  activeEvent?: CompanionEvent | null;
  eventVariation?: number;
  onTriggerEvent?: (event: CompanionEvent) => void;
  onCompanionInteract?: () => void;
}

export const WorldSelectionScreen: React.FC<WorldSelectionScreenProps> = ({
  worlds,
  projects,
  focusedWorldId,
  onFocusWorld,
  onSelectWorld,
  companionId,
  onChangeCompanion,
  activeEvent,
  eventVariation,
  onTriggerEvent,
  onCompanionInteract,
}) => {
  return (
    <section className="animate-screen-enter mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Screen Header */}
      <div className="mb-8 text-center sm:mb-10">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono-tech text-xs tracking-widest text-cyan-300 uppercase">
          <Layers className="h-3.5 w-3.5" />
          <span>Campaign Map</span>
        </div>
        <h2 className="font-display text-2xl font-extrabold tracking-wider text-white uppercase sm:text-4xl">
          Select a Learning World
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">
          Choose a sector to explore the projects, tools, and concepts mastered along the quest.
        </p>
      </div>

      {/* Companion Guide Panel */}
      <div className="mb-8">
        <AnimeCompanion
          companionId={companionId}
          onChangeCompanion={onChangeCompanion}
          screen="worlds"
          activeWorldId={focusedWorldId}
          activeEvent={activeEvent}
          eventVariation={eventVariation}
          onTriggerEvent={onTriggerEvent}
          variant="panel"
          onInteractSound={onCompanionInteract}
        />
      </div>

      {/* World Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {worlds.map((world) => {
          const isFocused = world.id === focusedWorldId;
          const worldProjects = projects.filter((p) => p.worldId === world.id);
          const isCyan = world.accent === 'cyan';

          const borderClass = isFocused
            ? isCyan
              ? 'border-cyan-400 shadow-[0_0_35px_rgba(34,211,238,0.28)]'
              : 'border-purple-400 shadow-[0_0_35px_rgba(168,85,247,0.3)]'
            : 'border-slate-800 hover:border-slate-600';

          const badgeClass = isCyan
            ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300'
            : 'border-purple-400/40 bg-purple-500/15 text-purple-300';

          const buttonClass = isCyan
            ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-100 hover:bg-cyan-500/35'
            : 'border-purple-400/60 bg-purple-500/20 text-purple-100 hover:bg-purple-500/35';

          return (
            <div
              key={world.id}
              role="button"
              tabIndex={0}
              onMouseEnter={() => onFocusWorld(world.id)}
              onFocus={() => onFocusWorld(world.id)}
              onClick={() => onSelectWorld(world.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectWorld(world.id);
                }
              }}
              className={`glass-panel group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${borderClass}`}
            >
              {/* Distinct Atmospheric Sector Pattern */}
              <div
                className={`pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full blur-[80px] transition-opacity duration-300 ${
                  isCyan ? 'bg-cyan-500/20' : 'bg-purple-600/25'
                } ${isFocused ? 'opacity-100' : 'opacity-40 group-hover:opacity-80'}`}
              />

              <div>
                {/* Top Meta Row */}
                <div className="mb-5 flex items-center justify-between gap-2">
                  <span
                    className={`rounded-md border px-2.5 py-1 font-mono-tech text-xs font-semibold tracking-wider ${badgeClass}`}
                  >
                    {world.code}
                  </span>
                  <span className="font-mono-tech text-[11px] tracking-wider text-slate-400">
                    {world.environmentTag}
                  </span>
                </div>

                {/* World Icon + Title */}
                <div className="mb-4 flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                      isCyan
                        ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                        : 'border-purple-400/50 bg-purple-500/15 text-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.22)]'
                    }`}
                  >
                    {isCyan ? (
                      <Terminal className="h-7 w-7" />
                    ) : (
                      <BrainCircuit className="h-7 w-7" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-wider text-white uppercase sm:text-2xl">
                      {world.title}
                    </h3>
                    <p
                      className={`text-xs font-medium sm:text-sm ${
                        isCyan ? 'text-cyan-300' : 'text-purple-300'
                      }`}
                    >
                      {world.theme}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm leading-relaxed text-slate-300">{world.description}</p>

                {/* Subcategories (if any) */}
                {world.subcategories.length > 0 && (
                  <div className="mt-5">
                    <div className="mb-2 font-mono-tech text-[11px] tracking-wider text-slate-400 uppercase">
                      Unlocked Sub-Zones
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {world.subcategories.map((sub) => (
                        <span
                          key={sub.id}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/40 bg-purple-500/15 px-3 py-1 font-mono-tech text-xs text-purple-200"
                        >
                          <Code2 className="h-3.5 w-3.5 text-cyan-300" />
                          <span>{sub.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Available Projects Preview */}
                <div className="mt-5 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3.5">
                  <div className="mb-2 flex items-center justify-between font-mono-tech text-[11px] text-slate-400 uppercase">
                    <span className="flex items-center gap-1.5">
                      <FolderGit2 className="h-3.5 w-3.5 text-cyan-400" />
                      Available Quests
                    </span>
                    <span className="text-slate-300">{worldProjects.length}</span>
                  </div>
                  <div className="space-y-1.5">
                    {worldProjects.map((prj) => (
                      <div
                        key={prj.id}
                        className="flex items-center justify-between text-xs text-slate-200"
                      >
                        <span className="font-medium">{prj.name}</span>
                        <span className="font-mono-tech text-[11px] text-slate-400">
                          {prj.code}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Enter World CTA */}
              <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
                <span className="font-mono-tech text-xs text-slate-400">
                  {isFocused ? '● SELECTED' : 'CLICK TO ENTER'}
                </span>
                <span
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 font-display text-xs font-bold tracking-wider uppercase transition-all ${buttonClass}`}
                >
                  <span>ENTER WORLD</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
