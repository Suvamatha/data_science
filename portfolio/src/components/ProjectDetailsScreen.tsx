import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  Code2,
  ExternalLink,
  Flame,
  FolderGit2,
  Lightbulb,
  Rocket,
  Sparkles,
} from 'lucide-react';
import type { CompanionEvent, CompanionId } from '../data/companionConfig';
import type { Project, World } from '../types/portfolio';
import { AnimeCompanion } from './AnimeCompanion';
import { ProjectIllustration } from './ProjectIllustration';
import { ProjectShowcase } from './ProjectShowcase';

interface ProjectDetailsScreenProps {
  world: World;
  project: Project;
  companionId: CompanionId;
  onChangeCompanion: (id: CompanionId) => void;
  activeEvent?: CompanionEvent | null;
  eventVariation?: number;
  onTriggerEvent?: (event: CompanionEvent) => void;
  onCompanionInteract?: () => void;
}

export const ProjectDetailsScreen: React.FC<ProjectDetailsScreenProps> = ({
  world,
  project,
  companionId,
  onChangeCompanion,
  activeEvent,
  eventVariation,
  onTriggerEvent,
  onCompanionInteract,
}) => {
  const subcat = world.subcategories.find((s) => s.id === project.subcategoryId);

  return (
    <article className="animate-screen-enter mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Quest Briefing Header */}
      <div className="glass-panel corner-brackets mb-8 rounded-2xl border border-cyan-500/30 p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs">
            <span className="rounded border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-1 text-cyan-200">
              {project.code}
            </span>
            <span className="rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-slate-300">
              {world.code}: {world.title}
            </span>
            {subcat && (
              <span className="rounded border border-purple-400/40 bg-purple-500/15 px-2.5 py-1 text-purple-200">
                {subcat.name}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 font-mono-tech text-xs">
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-amber-200">
              <Flame className="h-3.5 w-3.5" />
              {project.difficulty}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {project.status}
            </span>
          </div>
        </div>

        <h1 className="font-display text-2xl font-black tracking-wide text-white sm:text-4xl">
          {project.name}
        </h1>
        <p className="mt-2 text-sm font-medium text-purple-300 sm:text-base">
          {project.tagline}
        </p>

        {/* Action Links */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/60 bg-cyan-500/20 px-5 py-2.5 text-sm font-semibold text-cyan-100 transition-all hover:bg-cyan-500/35 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
          >
            <FolderGit2 className="h-4 w-4" />
            <span>View Source on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-80" />
          </a>

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-purple-400/60 bg-purple-500/20 px-5 py-2.5 text-sm font-semibold text-purple-100 transition-all hover:bg-purple-500/35 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]"
            >
              <Rocket className="h-4 w-4" />
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          )}
        </div>
      </div>

      {/* Actual Application Showcase (Screenshots, Live Flask App, Original HTML Template) */}
      <section className="mb-8">
        <ProjectShowcase project={project} onCompanionEvent={onTriggerEvent} />
      </section>

      {/* Companion Context Panel (Compact & Unobtrusive) */}
      <section className="mb-8">
        <AnimeCompanion
          companionId={companionId}
          onChangeCompanion={onChangeCompanion}
          screen="details"
          activeWorldId={world.id}
          activeProjectName={project.name}
          activeEvent={activeEvent}
          eventVariation={eventVariation}
          onTriggerEvent={onTriggerEvent}
          variant="compact"
          onInteractSound={onCompanionInteract}
        />
      </section>

      {/* Interactive Architecture / Pipeline Illustration */}
      <section className="mb-8">
        <ProjectIllustration type={project.visualType} />
        <p className="mt-2 text-center font-mono-tech text-xs text-slate-400">
          {project.visualCaption}
        </p>
      </section>

      {/* Main Details Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Project Overview */}
        <section className="glass-panel rounded-2xl border border-slate-800 p-6">
          <h2 className="font-display mb-3 flex items-center gap-2 text-base font-bold tracking-wider text-cyan-300 uppercase">
            <BookOpen className="h-4 w-4" />
            <span>Project Overview</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">{project.overview}</p>
        </section>

        {/* Why I Built It */}
        <section className="glass-panel rounded-2xl border border-slate-800 p-6">
          <h2 className="font-display mb-3 flex items-center gap-2 text-base font-bold tracking-wider text-purple-300 uppercase">
            <Lightbulb className="h-4 w-4" />
            <span>Why I Built It</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">{project.whyBuilt}</p>
        </section>

        {/* What I Learned */}
        <section className="glass-panel rounded-2xl border border-slate-800 p-6">
          <h2 className="font-display mb-4 flex items-center gap-2 text-base font-bold tracking-wider text-emerald-300 uppercase">
            <Sparkles className="h-4 w-4" />
            <span>What I Learned</span>
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-300">
            {project.whatLearned.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Main Features */}
        <section className="glass-panel rounded-2xl border border-slate-800 p-6">
          <h2 className="font-display mb-4 flex items-center gap-2 text-base font-bold tracking-wider text-cyan-300 uppercase">
            <CheckCircle2 className="h-4 w-4" />
            <span>Main Features</span>
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-300">
            {project.mainFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Technologies Used */}
      <section className="glass-panel mt-6 rounded-2xl border border-slate-800 p-6">
        <h2 className="font-display mb-4 flex items-center gap-2 text-base font-bold tracking-wider text-white uppercase">
          <Code2 className="h-4 w-4 text-purple-300" />
          <span>Technologies Used</span>
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 font-mono-tech text-xs font-medium text-cyan-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </article>
  );
};
