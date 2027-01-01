import React, { useCallback, useEffect, useState } from 'react';
import {
  Code2,
  ExternalLink,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  MonitorPlay,
  RefreshCw,
  ServerOff,
  Terminal,
} from 'lucide-react';
import type { CompanionEvent } from '../data/companionConfig';
import type { Project } from '../types/portfolio';

interface ProjectShowcaseProps {
  project: Project;
  onCompanionEvent?: (event: CompanionEvent) => void;
}

type ShowcaseTab = 'live' | 'screenshots' | 'html';

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  project,
  onCompanionEvent,
}) => {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('live');
  const [activeScreenshotIdx, setActiveScreenshotIdx] = useState(0);
  const [activeTemplateIdx, setActiveTemplateIdx] = useState(0);
  const [templateSource, setTemplateSource] = useState<string>('');
  const [templateLoading, setTemplateLoading] = useState(false);

  const [flaskUrl, setFlaskUrl] = useState(project.flaskBackend.defaultUrl);
  const [iframeNonce, setIframeNonce] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [backendStatus, setBackendStatus] = useState<'idle' | 'checking' | 'online' | 'offline'>(
    'idle',
  );

  // Reset state when switching projects
  useEffect(() => {
    setActiveTab('live');
    setActiveScreenshotIdx(0);
    setActiveTemplateIdx(0);
    setFlaskUrl(project.flaskBackend.defaultUrl);
    setIframeNonce(0);
    setExpanded(false);
    setBackendStatus('idle');
  }, [project]);

  const checkFlaskBackend = useCallback(async (urlToCheck: string) => {
    setBackendStatus('checking');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 1800);
    try {
      await fetch(urlToCheck, { mode: 'no-cors', signal: controller.signal });
      setBackendStatus('online');
      onCompanionEvent?.('live_preview');
    } catch {
      setBackendStatus('offline');
      onCompanionEvent?.('preview_offline');
    } finally {
      window.clearTimeout(timer);
    }
  }, [onCompanionEvent]);

  useEffect(() => {
    if (activeTab === 'live' && backendStatus === 'idle') {
      checkFlaskBackend(flaskUrl);
    }
  }, [activeTab, backendStatus, flaskUrl, checkFlaskBackend]);

  // Load real HTML template source when HTML tab is opened
  useEffect(() => {
    if (activeTab !== 'html') return;
    const tpl = project.templates[activeTemplateIdx];
    if (!tpl) return;

    let cancelled = false;
    setTemplateLoading(true);
    fetch(tpl.publicUrl)
      .then((res) => res.text())
      .then((text) => {
        if (!cancelled) setTemplateSource(text);
      })
      .catch(() => {
        if (!cancelled) setTemplateSource('Unable to load template source.');
      })
      .finally(() => {
        if (!cancelled) setTemplateLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeTab, activeTemplateIdx, project.templates]);

  const handleRefreshPreview = () => {
    setIframeNonce((n) => n + 1);
    checkFlaskBackend(flaskUrl);
  };

  const activeScreenshot = project.screenshots[activeScreenshotIdx] ?? project.screenshots[0];
  const activeTemplate = project.templates[activeTemplateIdx] ?? project.templates[0];

  return (
    <section
      className={`glass-panel corner-brackets rounded-2xl border border-cyan-500/35 p-4 sm:p-6 ${
        expanded ? 'fixed inset-3 z-50 flex flex-col overflow-auto bg-[#050816]/95 sm:inset-6' : ''
      }`}
    >
      {/* Top Bar: Mode Switcher */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="font-mono-tech text-[11px] tracking-widest text-cyan-300 uppercase">
            Live Application Showcase
          </span>
          <h2 className="font-display text-lg font-bold tracking-wide text-white sm:text-xl">
            {project.name}
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('live')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono-tech text-xs transition-all ${
              activeTab === 'live'
                ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
            }`}
          >
            <MonitorPlay className="h-3.5 w-3.5" />
            <span>Live Flask App</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('screenshots')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono-tech text-xs transition-all ${
              activeTab === 'screenshots'
                ? 'border-purple-400 bg-purple-500/20 text-purple-100 shadow-[0_0_12px_rgba(168,85,247,0.25)]'
                : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>Screenshots ({project.screenshots.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('html')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono-tech text-xs transition-all ${
              activeTab === 'html'
                ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100 shadow-[0_0_12px_rgba(52,211,153,0.25)]'
                : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>Flask HTML Template</span>
          </button>
        </div>
      </div>

      {/* TAB 1: Live Flask App Embed */}
      {activeTab === 'live' && (
        <div className="flex flex-1 flex-col space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/80 p-3">
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="flask-url-input" className="font-mono-tech text-xs text-slate-400">
                Flask URL:
              </label>
              <input
                id="flask-url-input"
                type="url"
                value={flaskUrl}
                onChange={(e) => setFlaskUrl(e.target.value)}
                className="w-52 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono-tech text-xs text-cyan-200 focus:border-cyan-400 focus:outline-none sm:w-64"
              />
              {project.flaskBackend.secondaryUrl && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setFlaskUrl(project.flaskBackend.defaultUrl);
                      setIframeNonce((n) => n + 1);
                      checkFlaskBackend(project.flaskBackend.defaultUrl);
                    }}
                    className={`rounded-lg border px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                      flaskUrl === project.flaskBackend.defaultUrl
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                        : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    / (Canvas)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextUrl = project.flaskBackend.secondaryUrl!;
                      setFlaskUrl(nextUrl);
                      setIframeNonce((n) => n + 1);
                      checkFlaskBackend(nextUrl);
                    }}
                    className={`rounded-lg border px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                      flaskUrl === project.flaskBackend.secondaryUrl
                        ? 'border-purple-400 bg-purple-500/25 text-purple-200'
                        : 'border-purple-500/40 bg-purple-500/10 text-purple-200 hover:bg-purple-500/20'
                    }`}
                  >
                    /dashboard
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRefreshPreview}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3 py-1 font-mono-tech text-xs text-cyan-200 hover:bg-cyan-500/25"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${backendStatus === 'checking' ? 'animate-spin' : ''}`}
                />
                <span>Refresh</span>
              </button>

              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 font-mono-tech text-xs text-slate-200 hover:border-cyan-400/50"
              >
                {expanded ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span>Collapse</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Expand</span>
                  </>
                )}
              </button>

              <a
                href={flaskUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/40 bg-purple-500/15 px-3 py-1 font-mono-tech text-xs text-purple-200 hover:bg-purple-500/25"
              >
                <span>Open Tab</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {backendStatus === 'online' ? (
            <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-emerald-500/40 bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2 font-mono-tech text-xs text-emerald-300">
                <span>● LIVE FLASK APP CONNECTED ({flaskUrl})</span>
                <span className="hidden text-slate-400 sm:inline">
                  Interactive original Flask application
                </span>
              </div>
              <iframe
                key={`${flaskUrl}-${iframeNonce}`}
                src={flaskUrl}
                title={`${project.name} Live Flask App`}
                className={`w-full border-0 bg-white ${
                  expanded ? 'min-h-[72vh] flex-1' : 'h-[560px]'
                }`}
              />
            </div>
          ) : (
            <div className="rounded-xl border border-amber-500/35 bg-slate-950/90 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <ServerOff className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div className="space-y-3">
                  <div>
                    <h3 className="font-display text-sm font-bold tracking-wider text-amber-200 uppercase">
                      {backendStatus === 'checking'
                        ? 'Connecting to Flask backend...'
                        : 'Local Flask Backend Not Running'}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      No Flask server responded at <code className="text-cyan-300">{flaskUrl}</code>.
                      Start all services with <code className="text-cyan-300">./start_dev.sh</code>{' '}
                      or run the Flask command below, then click <strong>Refresh</strong>.
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3 font-mono-tech text-xs text-cyan-200">
                    <div className="mb-1 flex items-center gap-1.5 text-[11px] text-slate-400">
                      <Terminal className="h-3.5 w-3.5" />
                      <span>Start Flask backend:</span>
                    </div>
                    <code className="break-all">{project.flaskBackend.startCommand}</code>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab('screenshots')}
                    className="inline-flex items-center gap-2 rounded-lg border border-purple-400/50 bg-purple-500/20 px-4 py-2 font-mono-tech text-xs text-purple-100 hover:bg-purple-500/30"
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>View Supplementary Screenshots</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Supplementary Genuine Screenshots */}
      {activeTab === 'screenshots' && activeScreenshot && (
        <div className="space-y-4">
          {project.screenshots.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {project.screenshots.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveScreenshotIdx(idx)}
                  className={`rounded-lg border px-3 py-1.5 font-mono-tech text-xs transition-all ${
                    idx === activeScreenshotIdx
                      ? 'border-purple-400 bg-purple-500/20 text-purple-200'
                      : 'border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {idx + 1}. {shot.title}
                </button>
              ))}
            </div>
          )}

          <div className="overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2">
              <span className="font-mono-tech text-xs text-slate-300">
                {activeScreenshot.title}
              </span>
              <a
                href={activeScreenshot.src}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-cyan-300 hover:underline"
              >
                <span>Open Full Size</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <img
              src={activeScreenshot.src}
              alt={activeScreenshot.title}
              className="max-h-[540px] w-full bg-white object-contain"
            />
          </div>

          <p className="font-mono-tech text-xs text-slate-400">{activeScreenshot.caption}</p>
        </div>
      )}

      {/* TAB 3: Original Flask HTML Template */}
      {activeTab === 'html' && activeTemplate && (
        <div className="space-y-4">
          {project.templates.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {project.templates.map((tpl, idx) => (
                <button
                  key={tpl.sourcePath}
                  type="button"
                  onClick={() => setActiveTemplateIdx(idx)}
                  className={`rounded-lg border px-3 py-1.5 font-mono-tech text-xs transition-all ${
                    idx === activeTemplateIdx
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                      : 'border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tpl.name}
                </button>
              ))}
            </div>
          )}

          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2 font-mono-tech text-xs text-slate-300">
              <span>{activeTemplate.sourcePath}</span>
              <span className="text-emerald-300">Original Flask Template</span>
            </div>
            <pre className="max-h-[460px] overflow-auto p-4 font-mono-tech text-xs leading-relaxed text-slate-200">
              {templateLoading ? 'Loading template...' : templateSource}
            </pre>
          </div>
        </div>
      )}
    </section>
  );
};
