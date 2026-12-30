import React from 'react';
import {
  COMPANION_PROFILES,
  type CompanionId,
} from '../data/companionConfig';

interface CharacterSwitcherProps {
  selectedId: CompanionId;
  onSelect: (id: CompanionId) => void;
  portraits: Record<CompanionId, string>;
  compact?: boolean;
}

export const CharacterSwitcher: React.FC<CharacterSwitcherProps> = ({
  selectedId,
  onSelect,
  portraits,
  compact = false,
}) => {
  const ids: CompanionId[] = ['mikasa', 'hinata'];

  return (
    <div
      role="group"
      aria-label="Choose anime companion"
      className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-950/80 p-1.5 backdrop-blur-md"
    >
      {ids.map((id) => {
        const profile = COMPANION_PROFILES[id];
        const isSelected = selectedId === id;
        const isCyan = profile.accentColor === 'cyan';

        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            aria-pressed={isSelected}
            className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 transition-all duration-200 ${
              isSelected
                ? isCyan
                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100 shadow-[0_0_14px_rgba(34,211,238,0.28)]'
                  : 'border-purple-400 bg-purple-500/20 text-purple-100 shadow-[0_0_14px_rgba(168,85,247,0.3)]'
                : 'border-transparent bg-transparent text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
          >
            <img
              src={portraits[id]}
              alt={profile.fullName}
              className={`${
                compact ? 'h-6 w-6' : 'h-7 w-7'
              } rounded-full border border-slate-600 object-cover object-top`}
            />
            <div className="text-left">
              <div className="font-display text-[11px] font-bold tracking-wider uppercase">
                {profile.name}
              </div>
              {!compact && (
                <div className="hidden font-mono-tech text-[9px] text-slate-400 sm:block">
                  {profile.series}
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};
