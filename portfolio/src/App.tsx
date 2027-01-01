import { useCallback, useEffect, useMemo, useState } from 'react';
import { AtmosphericBackground } from './components/AtmosphericBackground';
import { GameHudHeader } from './components/GameHudHeader';
import { LandingScreen } from './components/LandingScreen';
import { ProjectDetailsScreen } from './components/ProjectDetailsScreen';
import { ProjectSelectionScreen } from './components/ProjectSelectionScreen';
import { WorldSelectionScreen } from './components/WorldSelectionScreen';
import {
  COMPANION_STORAGE_KEY,
  DEFAULT_COMPANION_ID,
  type CompanionEvent,
  type CompanionId,
} from './data/companionConfig';
import { PLAYER_PROFILE, PROJECTS, WORLDS } from './data/questData';
import type { ScreenId } from './types/portfolio';
import { soundEngine } from './utils/sound';

function loadSavedCompanion(): CompanionId {
  try {
    const saved = window.localStorage.getItem(COMPANION_STORAGE_KEY);
    if (saved === 'mikasa' || saved === 'hinata') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_COMPANION_ID;
}

export function App() {
  const [screen, setScreen] = useState<ScreenId>('landing');
  const [focusedWorldId, setFocusedWorldId] = useState<string>(WORLDS[0].id);
  const [activeWorldId, setActiveWorldId] = useState<string>(WORLDS[0].id);
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string | 'all'>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS[0].id);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [companionId, setCompanionId] = useState<CompanionId>(loadSavedCompanion);
  const [companionEvent, setCompanionEvent] = useState<CompanionEvent | null>(null);
  const [eventVariation, setEventVariation] = useState<number>(0);

  const triggerCompanionEvent = useCallback((event: CompanionEvent | null) => {
    setCompanionEvent(event);
    setEventVariation((v) => v + 1);
  }, []);

  const handleChangeCompanion = useCallback((id: CompanionId) => {
    setCompanionId(id);
    setCompanionEvent('companion_switched');
    setEventVariation((v) => v + 1);
    try {
      window.localStorage.setItem(COMPANION_STORAGE_KEY, id);
    } catch {
      // ignore storage errors
    }
  }, []);

  const activeWorld = useMemo(
    () => WORLDS.find((w) => w.id === activeWorldId) ?? WORLDS[0],
    [activeWorldId],
  );

  const worldProjects = useMemo(
    () => PROJECTS.filter((p) => p.worldId === activeWorld.id),
    [activeWorld.id],
  );

  const filteredProjects = useMemo(
    () =>
      selectedSubcategoryId === 'all'
        ? worldProjects
        : worldProjects.filter((p) => p.subcategoryId === selectedSubcategoryId),
    [worldProjects, selectedSubcategoryId],
  );

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? worldProjects[0],
    [selectedProjectId, worldProjects],
  );

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) {
        soundEngine.play('select');
      }
      return next;
    });
  }, []);

  const handleStart = useCallback(() => {
    soundEngine.play('confirm');
    setCompanionEvent(null);
    setScreen('worlds');
  }, []);

  const handleSelectWorld = useCallback((worldId: string) => {
    soundEngine.play('confirm');
    setCompanionEvent(null);
    setFocusedWorldId(worldId);
    setActiveWorldId(worldId);
    setSelectedSubcategoryId('all');
    const firstProject = PROJECTS.find((p) => p.worldId === worldId);
    if (firstProject) {
      setSelectedProjectId(firstProject.id);
    }
    setScreen('projects');
  }, []);

  const handleSelectProject = useCallback((projectId: string) => {
    soundEngine.play('select');
    setSelectedProjectId(projectId);
    triggerCompanionEvent('project_select');
  }, [triggerCompanionEvent]);

  const handleOpenProject = useCallback((projectId: string) => {
    soundEngine.play('confirm');
    setCompanionEvent(null);
    setSelectedProjectId(projectId);
    setScreen('details');
  }, []);

  const handleBack = useCallback(() => {
    soundEngine.play('back');
    setCompanionEvent(null);
    setScreen((prev) => {
      if (prev === 'details') return 'projects';
      if (prev === 'projects') return 'worlds';
      if (prev === 'worlds') return 'landing';
      return 'landing';
    });
  }, []);

  // Keyboard navigation across all game screens
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (screen === 'landing') {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleStart();
        }
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        handleBack();
        return;
      }

      if (screen === 'worlds') {
        const idx = WORLDS.findIndex((w) => w.id === focusedWorldId);
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = WORLDS[(idx + 1) % WORLDS.length];
          soundEngine.play('hover');
          setFocusedWorldId(next.id);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = WORLDS[(idx - 1 + WORLDS.length) % WORLDS.length];
          soundEngine.play('hover');
          setFocusedWorldId(prev.id);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          handleSelectWorld(focusedWorldId);
        }
        return;
      }

      if (screen === 'projects' && filteredProjects.length > 0) {
        const idx = Math.max(
          0,
          filteredProjects.findIndex((p) => p.id === selectedProjectId),
        );
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          const next = filteredProjects[(idx + 1) % filteredProjects.length];
          handleSelectProject(next.id);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev =
            filteredProjects[(idx - 1 + filteredProjects.length) % filteredProjects.length];
          handleSelectProject(prev.id);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const target = filteredProjects[idx] ?? filteredProjects[0];
          if (target) {
            handleOpenProject(target.id);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    screen,
    focusedWorldId,
    filteredProjects,
    selectedProjectId,
    handleStart,
    handleBack,
    handleSelectWorld,
    handleSelectProject,
    handleOpenProject,
  ]);

  const bgAccent =
    screen === 'landing'
      ? 'default'
      : screen === 'worlds'
        ? (WORLDS.find((w) => w.id === focusedWorldId)?.accent ?? 'default')
        : activeWorld.accent;

  const breadcrumbs = useMemo(() => {
    const items: { label: string; onClick?: () => void }[] = [
      { label: 'MENU', onClick: () => setScreen('landing') },
    ];
    if (screen === 'worlds') {
      items.push({ label: 'WORLDS' });
    } else if (screen === 'projects') {
      items.push({ label: 'WORLDS', onClick: () => setScreen('worlds') });
      items.push({ label: activeWorld.code });
    } else if (screen === 'details' && activeProject) {
      items.push({ label: 'WORLDS', onClick: () => setScreen('worlds') });
      items.push({ label: activeWorld.code, onClick: () => setScreen('projects') });
      items.push({ label: activeProject.code });
    }
    return items;
  }, [screen, activeWorld.code, activeProject]);

  return (
    <div className="relative min-h-screen text-slate-100">
      <AtmosphericBackground accent={bgAccent} />

      {screen === 'landing' ? (
        <LandingScreen
          profile={PLAYER_PROFILE}
          worldCount={WORLDS.length}
          projectCount={PROJECTS.length}
          onStart={handleStart}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          companionId={companionId}
          onChangeCompanion={handleChangeCompanion}
          activeEvent={companionEvent}
          eventVariation={eventVariation}
          onTriggerEvent={triggerCompanionEvent}
          onCompanionInteract={() => soundEngine.play('select')}
        />
      ) : (
        <div className="relative z-10 flex min-h-screen flex-col">
          <GameHudHeader
            breadcrumbs={breadcrumbs}
            onBack={handleBack}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
          />
          <main className="flex-1">
            {screen === 'worlds' && (
              <WorldSelectionScreen
                worlds={WORLDS}
                projects={PROJECTS}
                focusedWorldId={focusedWorldId}
                onFocusWorld={(id) => {
                  if (id !== focusedWorldId) {
                    soundEngine.play('hover');
                    setCompanionEvent(null);
                    setFocusedWorldId(id);
                  }
                }}
                onSelectWorld={handleSelectWorld}
                companionId={companionId}
                onChangeCompanion={handleChangeCompanion}
                activeEvent={companionEvent}
                eventVariation={eventVariation}
                onTriggerEvent={triggerCompanionEvent}
                onCompanionInteract={() => soundEngine.play('select')}
              />
            )}

            {screen === 'projects' && (
              <ProjectSelectionScreen
                world={activeWorld}
                projects={worldProjects}
                selectedSubcategoryId={selectedSubcategoryId}
                onSelectSubcategory={(subId) => {
                  soundEngine.play('select');
                  setSelectedSubcategoryId(subId);
                }}
                selectedProjectId={selectedProjectId}
                onSelectProject={handleSelectProject}
                onOpenProject={handleOpenProject}
                companionId={companionId}
                onChangeCompanion={handleChangeCompanion}
                activeEvent={companionEvent}
                eventVariation={eventVariation}
                onTriggerEvent={triggerCompanionEvent}
                onCompanionInteract={() => soundEngine.play('select')}
              />
            )}

            {screen === 'details' && activeProject && (
              <ProjectDetailsScreen
                world={activeWorld}
                project={activeProject}
                companionId={companionId}
                onChangeCompanion={handleChangeCompanion}
                activeEvent={companionEvent}
                eventVariation={eventVariation}
                onTriggerEvent={triggerCompanionEvent}
                onCompanionInteract={() => soundEngine.play('select')}
              />
            )}
          </main>
        </div>
      )}
    </div>
  );
}

export default App;
