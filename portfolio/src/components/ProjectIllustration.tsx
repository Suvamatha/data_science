import React, { useState } from 'react';
import type { VisualIllustrationType } from '../types/portfolio';

interface ProjectIllustrationProps {
  type: VisualIllustrationType;
  compact?: boolean;
}

// 8x8 sample matrix representing a handwritten "3" for the NumPy KNN illustration
const DIGIT_3_GRID = [
  [0, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 0, 0, 0, 1, 1, 0],
  [0, 0, 0, 0, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 1, 1, 0, 0],
  [0, 0, 0, 0, 0, 1, 1, 0],
  [0, 1, 0, 0, 0, 1, 1, 0],
  [0, 0, 1, 1, 1, 1, 0, 0],
];

export const ProjectIllustration: React.FC<ProjectIllustrationProps> = ({
  type,
  compact = false,
}) => {
  const [activeLayer, setActiveLayer] = useState<'models' | 'service' | 'api'>('models');

  if (type === 'student-system') {
    if (compact) {
      return (
        <div className="flex h-full w-full flex-col justify-between rounded-lg border border-cyan-500/30 bg-slate-950/90 p-3 font-mono-tech text-[11px] text-cyan-200">
          <div className="flex items-center justify-between border-b border-cyan-500/20 pb-1.5">
            <span className="text-cyan-400">api.py // FLASK</span>
            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] text-emerald-300">
              200 OK
            </span>
          </div>
          <div className="my-2 space-y-1 text-[10px] text-slate-300">
            <div>class Student(User):</div>
            <div className="pl-3 text-cyan-300">GET /students</div>
            <div className="pl-3 text-purple-300">POST /students</div>
          </div>
          <div className="text-[9px] text-slate-500">students.json • OOP 3-Layer</div>
        </div>
      );
    }

    return (
      <div className="rounded-xl border border-cyan-500/30 bg-slate-950/90 p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono-tech text-xs text-slate-400">
              student_management_system // Architecture Preview
            </span>
          </div>
          <div className="flex gap-1.5">
            {(['models', 'service', 'api'] as const).map((layer) => (
              <button
                key={layer}
                type="button"
                onClick={() => setActiveLayer(layer)}
                className={`rounded px-2.5 py-1 font-mono-tech text-[11px] uppercase transition-all ${
                  activeLayer === layer
                    ? 'bg-cyan-500/25 text-cyan-200 ring-1 ring-cyan-400/60'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                {layer}.py
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3.5 font-mono-tech text-xs">
            {activeLayer === 'models' && (
              <div className="space-y-1.5 text-slate-300">
                <div className="text-cyan-400"># models.py — Abstract Base &amp; Inheritance</div>
                <div>
                  <span className="text-purple-400">class</span> User(ABC):
                </div>
                <div className="pl-4 text-slate-400">@property email + setter validation</div>
                <div className="mt-2">
                  <span className="text-purple-400">class</span> Student(User):
                </div>
                <div className="pl-4 text-emerald-300">enroll_course(), add_grade()</div>
                <div className="pl-4 text-emerald-300">get_average(), get_letter_grade()</div>
              </div>
            )}
            {activeLayer === 'service' && (
              <div className="space-y-1.5 text-slate-300">
                <div className="text-cyan-400"># service.py — Collection &amp; JSON Persistence</div>
                <div>
                  <span className="text-purple-400">class</span> StudentService:
                </div>
                <div className="pl-4 text-emerald-300">add_student(), search_student()</div>
                <div className="pl-4 text-emerald-300">update_student(), delete_student()</div>
                <div className="pl-4 text-amber-300">save_to_file() / load_from_file()</div>
              </div>
            )}
            {activeLayer === 'api' && (
              <div className="space-y-1.5 text-slate-300">
                <div className="text-cyan-400"># api.py — Flask REST Endpoints</div>
                <div>
                  <span className="text-emerald-400">GET</span> /students
                </div>
                <div>
                  <span className="text-emerald-400">GET</span> /students/&lt;id&gt;
                </div>
                <div>
                  <span className="text-cyan-400">POST</span> /students{' '}
                  <span className="text-slate-500">(409 duplicate check)</span>
                </div>
                <div>
                  <span className="text-amber-400">PUT / DELETE</span> /students/&lt;id&gt;
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-cyan-500/20 bg-slate-900/50 p-3.5 font-mono-tech text-xs">
            <div className="text-slate-400">students.json (Persisted State)</div>
            <pre className="mt-2 overflow-x-auto text-[11px] leading-relaxed text-cyan-200">
{`{
  "student_id": 1,
  "name": "Suvam",
  "email": "suvam@gmail.com",
  "courses": ["Python"],
  "grades": { "Python": 94 }
}`}
            </pre>
            <div className="mt-2 flex items-center justify-between text-[11px] text-emerald-300">
              <span>CLI (main.py) + Web (api.py)</span>
              <span>unittest verified</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Handwritten Digit Recognition illustration
  if (compact) {
    return (
      <div className="flex h-full w-full items-center justify-between gap-3 rounded-lg border border-purple-500/30 bg-slate-950/90 p-3">
        <div className="grid grid-cols-8 gap-0.5 rounded border border-purple-500/30 bg-slate-900 p-1">
          {DIGIT_3_GRID.flat().map((cell, i) => (
            <span
              key={i}
              className={`h-2 w-2 rounded-[1px] ${
                cell ? 'bg-cyan-400 shadow-[0_0_4px_rgba(34,211,238,0.8)]' : 'bg-slate-800/80'
              }`}
            />
          ))}
        </div>
        <div className="flex flex-col items-end font-mono-tech text-[10px]">
          <span className="text-purple-300">KNN (k=3)</span>
          <span className="text-lg font-bold text-cyan-300">3</span>
          <span className="text-slate-400">8×8 NumPy</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-purple-500/30 bg-slate-950/90 p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <span className="font-mono-tech text-xs text-purple-300">
          digit_recognition // NumPy KNN Pipeline Preview
        </span>
        <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono-tech text-[11px] text-cyan-300">
          1,797 digits + own.npz
        </span>
      </div>

      <div className="grid items-center gap-5 md:grid-cols-3">
        {/* 8x8 Matrix */}
        <div className="flex flex-col items-center rounded-lg border border-slate-800 bg-slate-900/70 p-3">
          <span className="mb-2 font-mono-tech text-[11px] text-slate-400">
            Downsampled 8×8 Ink Grid
          </span>
          <div className="grid grid-cols-8 gap-1 rounded-md border border-purple-500/30 bg-slate-950 p-2">
            {DIGIT_3_GRID.flat().map((cell, i) => (
              <span
                key={i}
                className={`h-3.5 w-3.5 rounded-[2px] transition-colors ${
                  cell
                    ? 'bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.75)]'
                    : 'bg-slate-800/70'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Euclidean Distance & Voting */}
        <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-900/70 p-3.5 font-mono-tech text-xs">
          <div className="text-purple-300">model.py (k=3)</div>
          <div className="rounded bg-slate-950 p-2 text-[11px] text-cyan-200">
            distances = ((X_train - picture) ** 2).sum(axis=1)
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-300">
            <span>Nearest Votes:</span>
            <span className="font-bold text-cyan-300">[3, 3, 3]</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-300">
            <span>Prediction:</span>
            <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-bold text-emerald-300">
              Digit 3
            </span>
          </div>
        </div>

        {/* Routes & Dashboard */}
        <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-900/70 p-3.5 font-mono-tech text-xs">
          <div className="text-cyan-300">Flask Endpoints</div>
          <div className="space-y-1 text-[11px] text-slate-300">
            <div>
              <span className="text-purple-400">POST</span> /predict
            </div>
            <div>
              <span className="text-purple-400">POST</span> /teach → own.npz
            </div>
            <div>
              <span className="text-emerald-400">GET</span> /dashboard (10×10 matrix)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
