import React from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Cpu,
  Eye,
  Flame,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { CompanionEvent, CompanionId } from '../data/companionConfig';
import type { Project, World } from '../types/portfolio';
import { AnimeCompanion } from './AnimeCompanion';
import { ProjectIllustration } from './ProjectIllustration';

interface ProjectSelectionScreenProps {
  world: World;
  projects: Project[];
  selectedSubcategoryId: string | 'all';
  onSelectSubcategory: (subId: string | 'all') => void;
  selectedProjectId: string;
  onSelectProject: (projectId: string) => void;
  onOpenProject: (projectId: string) => void;
  companionId: CompanionId;
  onChangeCompanion: (id: CompanionId) => void;
  activeEvent?: CompanionEvent | null;
  eventVariation?: number;
  onTriggerEvent?: (event: CompanionEvent) => void;
  onCompanionInteract?: () => void;
}

export const ProjectSelectionScreen: React.FC<ProjectSelectionScreenProps> = ({
  world,
  projects,
  selectedSubcategoryId,
  onSelectSubcategory,
  selectedProjectId,
  onSelectProject,
  onOpenProject,
  companionId,
  onChangeCompanion,
  activeEvent,
  eventVariation,
  onTriggerEvent,
  onCompanionInteract,
}) => {
  const filteredProjects =
    selectedSubcategoryId === 'all'
      ? projects
      : projects.filter((p) => p.subcategoryId === selectedSubcategoryId);

  const activeProject =
    filteredProjects.find((p) => p.id === selectedProjectId) ?? filteredProjects[0];

  const isCyan = world.accent === 'cyan';

  return (
    <section className="animate-screen-enter mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      {/* World Banner + Subcategory Filter */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-800/90 pb-6 md:flex-row md:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span
              className={`rounded border px-2.5 py-0.5 font-mono-tech text-xs font-semibold ${
                isCyan
                  ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300'
                  : 'border-purple-400/40 bg-purple-500/15 text-purple-300'
              }`}
            >
              {world.code} — {world.title}
            </span>
            <span className="font-mono-tech text-xs text-slate-400">
              // PROJECT SELECTION
            </span>
          </div>
          <h2 className="font-display text-2xl font-extrabold tracking-wider text-white uppercase sm:text-3xl">
            Choose Your Quest
          </h2>
          <p className="mt-1 text-sm text-slate-400">{world.theme}</p>
        </div>

        {/* Subcategory Tabs (if the world has subcategories like NumPy) */}
        {world.subcategories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono-tech text-xs text-slate-400 uppercase">
              Sub-Zone:
            </span>
            <button
              type="button"
              onClick={() => onSelectSubcategory('all')}
              className={`rounded-lg border px-3 py-1.5 font-mono-tech text-xs transition-all ${
                selectedSubcategoryId === 'all'
                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                  : 'border-slate-700 bg-slate-900/70 text-slate-400 hover:text-slate-200'
              }`}
            >
              ALL ({projects.length})
            </button>
            {world.subcategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => onSelectSubcategory(sub.id)}
                className={`rounded-lg border px-3 py-1.5 font-mono-tech text-xs transition-all ${
                  selectedSubcategoryId === sub.id
                    ? 'border-purple-400 bg-purple-500/25 text-purple-200 shadow-[0_0_14px_rgba(168,85,247,0.3)]'
                    : 'border-slate-700 bg-slate-900/70 text-slate-400 hover:text-slate-200'
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Character-Select Style Layout: Left Roster + Right Inspector */}
      <div className="mb-6">
        <AnimeCompanion
          companionId={companionId}
          onChangeCompanion={onChangeCompanion}
          screen="projects"
          activeWorldId={world.id}
          activeProjectName={activeProject?.name}
          activeEvent={activeEvent}
          eventVariation={eventVariation}
          onTriggerEvent={onTriggerEvent}
          variant="compact"
          onInteractSound={onCompanionInteract}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left: Selectable Project Roster */}
        <div className="space-y-4 lg:col-span-5">
          <div className="font-mono-tech text-xs tracking-wider text-slate-400 uppercase">
            Available Projects ({filteredProjects.length})
          </div>

          {filteredProjects.map((project) => {
            const isSelected = activeProject?.id === project.id;
            const subcat = world.subcategories.find((s) => s.id === project.subcategoryId);

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project.id)}
                onDoubleClick={() => onOpenProject(project.id)}
                className={`glass-panel group relative w-full rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                  isSelected
                    ? isCyan
                      ? 'scale-[1.01] border-cyan-400 shadow-[0_0_28px_rgba(34,211,238,0.28)]'
                      : 'scale-[1.01] border-purple-400 shadow-[0_0_28px_rgba(168,85,247,0.32)]'
                    : 'border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isSelected
                          ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-200'
                          : 'border-slate-700 bg-slate-900 text-slate-400'
                      }`}
                    >
                      {project.visualType === 'student-system' ? (
                        <Terminal className="h-5 w-5" />
                      ) : (
                        <Cpu className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-tech text-xs font-bold text-cyan-300">
                          {project.code}
                        </span>
                        {subcat && (
                          <span className="rounded border border-purple-400/40 bg-purple-500/15 px-1.5 py-0.5 font-mono-tech text-[10px] text-purple-200">
                            {subcat.name}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display mt-0.5 text-base font-bold tracking-wide text-white sm:text-lg">
                        {project.name}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] uppercase ${
                      project.status === 'Completed'
                        ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                        : 'border-amber-400/40 bg-amber-500/15 text-amber-300'
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {project.status}
                  </span>
                </div>

                <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 font-mono-tech text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="font-mono-tech text-[10px] text-slate-400">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-amber-300">
                    <Flame className="h-3.5 w-3.5" />
                    {project.difficulty}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Detailed Selected Project Inspector Panel */}
        {activeProject && (
          <div className="lg:col-span-7">
            <div className="glass-panel corner-brackets sticky top-20 rounded-2xl border border-cyan-500/30 p-5 sm:p-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-cyan-300" />
                  <span className="font-mono-tech text-xs tracking-widest text-cyan-300 uppercase">
                    Selected Quest // {activeProject.code}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono-tech text-xs">
                  <span className="rounded border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 text-amber-200">
                    {activeProject.difficulty}
                  </span>
                  <span className="rounded border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-emerald-200">
                    {activeProject.status}
                  </span>
                </div>
              </div>

              <h3 className="font-display text-2xl font-extrabold tracking-wide text-white sm:text-3xl">
                {activeProject.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-purple-300">
                {activeProject.tagline}
              </p>

              {/* Compact Visual Illustration */}
              <div className="mt-5 h-36 sm:h-40">
                <ProjectIllustration type={activeProject.visualType} compact />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                {activeProject.shortDescription}
              </p>

              {/* Technologies */}
              <div className="mt-5">
                <div className="mb-2 font-mono-tech text-xs tracking-wider text-slate-400 uppercase">
                  Tech Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono-tech text-xs text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
                <span className="font-mono-tech text-xs text-slate-400">
                  Press <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-cyan-300">ENTER</kbd> to inspect
                </span>
                <button
                  type="button"
                  onClick={() => onOpenProject(activeProject.id)}
                  className="group inline-flex items-center gap-2.5 rounded-xl border border-cyan-400/70 bg-gradient-to-r from-cyan-500/25 to-purple-600/25 px-6 py-3 font-display text-xs font-bold tracking-widest text-white uppercase shadow-[0_0_20px_rgba(34,211,238,0.25)] transition-all hover:scale-[1.02] hover:border-cyan-300 hover:shadow-[0_0_28px_rgba(34,211,238,0.4)]"
                >
                  <Eye className="h-4 w-4 text-cyan-300" />
                  <span>VIEW PROJECT</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
