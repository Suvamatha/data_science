import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import type { CompanionProfile } from '../data/companionConfig';

interface SpeechBubbleProps {
  profile: CompanionProfile;
  message: string;
  minimized: boolean;
  onToggleMinimize: () => void;
  enableTyping?: boolean;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  profile,
  message,
  minimized,
  onToggleMinimize,
  enableTyping = true,
}) => {
  const [displayedText, setDisplayedText] = useState(message);

  useEffect(() => {
    if (!enableTyping || minimized) {
      setDisplayedText(message);
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDisplayedText(message);
      return;
    }

    setDisplayedText('');
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 2;
      setDisplayedText(message.slice(0, idx));
      if (idx >= message.length) {
        window.clearInterval(timer);
      }
    }, 18);

    return () => window.clearInterval(timer);
  }, [message, enableTyping, minimized]);

  const isCyan = profile.accentColor === 'cyan';

  if (minimized) {
    return (
      <button
        type="button"
        onClick={onToggleMinimize}
        className={`glass-panel inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-tech text-[11px] transition-all hover:scale-105 ${
          isCyan
            ? 'border-cyan-400/50 text-cyan-200'
            : 'border-purple-400/50 text-purple-200'
        }`}
      >
        <Sparkles className="h-3 w-3" />
        <span>Show {profile.name} Dialogue</span>
        <ChevronUp className="h-3 w-3" />
      </button>
    );
  }

  return (
    <div
      className={`glass-panel animate-screen-enter relative rounded-2xl border px-4 py-3 text-left shadow-xl ${
        isCyan
          ? 'border-cyan-400/45 shadow-[0_0_24px_rgba(34,211,238,0.16)]'
          : 'border-purple-400/45 shadow-[0_0_24px_rgba(168,85,247,0.18)]'
      }`}
    >
      <div className="mb-1 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-widest uppercase">
          <Sparkles
            className={`h-3 w-3 ${isCyan ? 'text-cyan-300' : 'text-purple-300'}`}
          />
          <span className={isCyan ? 'text-cyan-300' : 'text-purple-300'}>
            {profile.fullName}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleMinimize}
          aria-label="Minimize dialogue"
          className="rounded p-0.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>

      <p className="min-h-[2.5rem] text-xs leading-relaxed text-slate-100 sm:text-sm">
        {displayedText}
      </p>
    </div>
  );
};
