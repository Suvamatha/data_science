import React from 'react';
import { ArrowLeft, ChevronRight, Keyboard, Volume2, VolumeX } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface GameHudHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  onBack: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  keyboardHint?: string;
}

export const GameHudHeader: React.FC<GameHudHeaderProps> = ({
  breadcrumbs,
  onBack,
  soundEnabled,
  onToggleSound,
  keyboardHint = '← → Navigate • Enter Select • Esc Back',
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-cyan-500/20 bg-[#070b1d]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onBack}
            className="group flex items-center gap-2 rounded-lg border border-cyan-500/35 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold tracking-wider text-cyan-200 uppercase transition-all hover:border-cyan-400 hover:bg-cyan-500/15 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Back</span>
            <span className="hidden rounded border border-cyan-500/30 bg-slate-950/80 px-1.5 py-0.5 font-mono-tech text-[10px] text-cyan-400 sm:inline">
              ESC
            </span>
          </button>

          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm">
            {breadcrumbs.map((item, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <React.Fragment key={item.label}>
                  {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-500" />}
                  {item.onClick && !isLast ? (
                    <button
                      type="button"
                      onClick={item.onClick}
                      className="font-mono-tech text-slate-400 transition-colors hover:text-cyan-300"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <span
                      className={`font-mono-tech ${
                        isLast ? 'font-semibold text-cyan-300' : 'text-slate-400'
                      }`}
                    >
                      {item.label}
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1 text-xs text-slate-400 lg:flex">
            <Keyboard className="h-3.5 w-3.5 text-purple-400" />
            <span className="font-mono-tech">{keyboardHint}</span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute UI sound effects' : 'Enable UI sound effects'}
            className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all ${
              soundEnabled
                ? 'border-purple-400/60 bg-purple-500/20 text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                : 'border-slate-700/80 bg-slate-900/70 text-slate-400 hover:border-slate-500 hover:text-slate-200'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            <span className="hidden sm:inline">{soundEnabled ? 'SFX ON' : 'SFX OFF'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
