import { useEffect, useMemo, useState } from 'react';
import { ArcadeHeader } from './components/ArcadeHeader';
import { DangerZoneBanner } from './components/DangerZoneBanner';
import { ForfeitVotingPanel } from './components/ForfeitVotingPanel';
import { HallOfShamePanel } from './components/HallOfShamePanel';
import { MatchesAndTablePanel } from './components/MatchesAndTablePanel';
import {
  INITIAL_BALLOT_OPTIONS,
  INITIAL_GAMEWEEKS,
  INITIAL_SHAME_LOG,
  MANAGERS,
} from './data/initialData';
import {
  BallotOption,
  GameweekDataset,
  ManagerProfile,
  ShameEntry,
  SpiceLevel,
  StandingRow,
  TabId,
} from './types/fpl';
import { arcadeSound } from './utils/sound';

const STORAGE_KEY = 'fpl-arcade-tracker-v1';

interface PersistedState {
  gw15Matchups: GameweekDataset['matchups'];
  shameLog: ShameEntry[];
  ballots: BallotOption[];
  lockedWinnerId: string | null;
  soundEnabled: boolean;
}

function loadPersistedState(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedState;
  } catch {
    return null;
  }
}

export default function App() {
  const saved = useMemo(() => loadPersistedState(), []);

  const [activeTab, setActiveTab] = useState<TabId>('matches');
  const [selectedGw, setSelectedGw] = useState<number>(15);
  const [gameweeks, setGameweeks] = useState<GameweekDataset[]>(() => {
    if (!saved?.gw15Matchups) return INITIAL_GAMEWEEKS;
    return INITIAL_GAMEWEEKS.map((g) =>
      g.gw === 15 ? { ...g, matchups: saved.gw15Matchups } : g,
    );
  });
  const [shameLog, setShameLog] = useState<ShameEntry[]>(
    () => saved?.shameLog ?? INITIAL_SHAME_LOG,
  );
  const [ballots, setBallots] = useState<BallotOption[]>(
    () => saved?.ballots ?? INITIAL_BALLOT_OPTIONS,
  );
  const [lockedWinnerId, setLockedWinnerId] = useState<string | null>(
    () => saved?.lockedWinnerId ?? null,
  );
  const [soundEnabled, setSoundEnabled] = useState<boolean>(
    () => saved?.soundEnabled ?? true,
  );

  const gw15 = useMemo(
    () => gameweeks.find((g) => g.gw === 15) ?? gameweeks[0],
    [gameweeks],
  );

  useEffect(() => {
    try {
      const payload: PersistedState = {
        gw15Matchups: gw15.matchups,
        shameLog,
        ballots,
        lockedWinnerId,
        soundEnabled,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [gw15.matchups, shameLog, ballots, lockedWinnerId, soundEnabled]);

  const managersById = useMemo(() => {
    return MANAGERS.reduce<Record<string, ManagerProfile>>((acc, m) => {
      acc[m.id] = m;
      return acc;
    }, {});
  }, []);

  const activeGameweek = useMemo(
    () => gameweeks.find((g) => g.gw === selectedGw) ?? gameweeks[0],
    [gameweeks, selectedGw],
  );

  // Compute live GW scores for the currently viewed Gameweek
  const activeGwScores = useMemo(() => {
    const scores: Record<string, number> = {};
    for (const m of activeGameweek.matchups) {
      scores[m.homeManagerId] = m.homeScore;
      scores[m.awayManagerId] = m.awayScore;
    }
    return scores;
  }, [activeGameweek]);

  // Identify lowest-scoring manager for the selected Gameweek
  const lowestInfo = useMemo(() => {
    let lowestManager = MANAGERS[MANAGERS.length - 1];
    let lowestScore = Number.POSITIVE_INFINITY;

    for (const m of MANAGERS) {
      const pts = activeGwScores[m.id] ?? 0;
      if (pts < lowestScore) {
        lowestScore = pts;
        lowestManager = m;
      }
    }

    const matchWithLowest = activeGameweek.matchups.find(
      (mu) =>
        mu.homeManagerId === lowestManager.id ||
        mu.awayManagerId === lowestManager.id,
    );
    let reason = activeGameweek.alertNote;
    if (matchWithLowest) {
      const note =
        matchWithLowest.homeManagerId === lowestManager.id
          ? matchWithLowest.homeNote
          : matchWithLowest.awayNote;
      if (note) reason = note;
    }

    return {
      manager: lowestManager,
      score: lowestScore === Number.POSITIVE_INFINITY ? 0 : lowestScore,
      reason,
    };
  }, [activeGwScores, activeGameweek]);

  // Compute League Standings dynamically from pre-GW15 base + live GW 15 matchups
  const standings = useMemo<StandingRow[]>(() => {
    const gw15MatchResults: Record<
      string,
      { pts: number; w: number; d: number; l: number }
    > = {};

    for (const m of gw15.matchups) {
      const homeW = m.homeScore > m.awayScore ? 1 : 0;
      const awayW = m.awayScore > m.homeScore ? 1 : 0;
      const draw = m.homeScore === m.awayScore ? 1 : 0;
      gw15MatchResults[m.homeManagerId] = {
        pts: m.homeScore,
        w: homeW,
        d: draw,
        l: awayW,
      };
      gw15MatchResults[m.awayManagerId] = {
        pts: m.awayScore,
        w: awayW,
        d: draw,
        l: homeW,
      };
    }

    const unsorted = MANAGERS.map((manager) => {
      const gwRes = gw15MatchResults[manager.id] ?? { pts: 0, w: 0, d: 0, l: 0 };
      const wins = manager.preGw15Wins + gwRes.w;
      const draws = manager.preGw15Draws + gwRes.d;
      const losses = manager.preGw15Losses + gwRes.l;
      const leaguePoints = wins * 3 + draws;
      const totalPoints = manager.preGw15TotalPoints + gwRes.pts;
      const displayedGwPts =
        selectedGw === 15 ? gwRes.pts : activeGwScores[manager.id] ?? 0;

      return {
        manager,
        wins,
        draws,
        losses,
        gwPoints: displayedGwPts,
        totalPoints,
        leaguePoints,
      };
    });

    unsorted.sort(
      (a, b) =>
        b.leaguePoints - a.leaguePoints ||
        b.totalPoints - a.totalPoints ||
        b.gwPoints - a.gwPoints,
    );

    return unsorted.map((row, idx) => ({
      ...row,
      rank: idx + 1,
      isLeader: idx === 0,
      isDangerZone: idx === unsorted.length - 1,
    }));
  }, [gw15.matchups, selectedGw, activeGwScores]);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    arcadeSound.tabSwitch(soundEnabled);
  };

  const handleSelectGw = (gw: number) => {
    setSelectedGw(gw);
    arcadeSound.click(soundEnabled);
  };

  const handleUpdateMatchScore = (
    matchId: string,
    side: 'home' | 'away',
    delta: number,
  ) => {
    arcadeSound.click(soundEnabled);
    setGameweeks((prev) =>
      prev.map((gw) => {
        if (gw.gw !== 15) return gw;
        return {
          ...gw,
          matchups: gw.matchups.map((m) => {
            if (m.id !== matchId) return m;
            if (side === 'home') {
              return { ...m, homeScore: Math.max(0, m.homeScore + delta) };
            }
            return { ...m, awayScore: Math.max(0, m.awayScore + delta) };
          }),
        };
      }),
    );
  };

  const handleResetGw15Scores = () => {
    arcadeSound.click(soundEnabled);
    setGameweeks(INITIAL_GAMEWEEKS);
  };

  const handleToggleShameComplete = (id: string) => {
    arcadeSound.complete(soundEnabled);
    setShameLog((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  const handleCastVote = (id: string) => {
    if (lockedWinnerId) return;
    arcadeSound.vote(soundEnabled);
    setBallots((prev) =>
      prev.map((b) => (b.id === id ? { ...b, votes: b.votes + 1 } : b)),
    );
  };

  const handleAddBallot = (
    title: string,
    description: string,
    spice: SpiceLevel,
  ) => {
    arcadeSound.click(soundEnabled);
    const newOption: BallotOption = {
      id: `ballot-${Date.now()}`,
      title,
      description,
      spice,
      votes: 1,
    };
    setBallots((prev) => [...prev, newOption]);
  };

  const handleLockWinner = () => {
    if (lockedWinnerId || ballots.length === 0) return;
    const winner = ballots.reduce((best, curr) =>
      curr.votes > best.votes ? curr : best,
    );
    arcadeSound.lockWinner(soundEnabled);
    setLockedWinnerId(winner.id);

    // Assign the winning forfeit into the Hall of Shame for GW 15
    const target = lowestInfo.manager;
    const newShameId = `shame-gw15-locked`;
    const newEntry: ShameEntry = {
      id: newShameId,
      managerId: target.id,
      managerName: target.fullName.toUpperCase(),
      teamName: target.teamName,
      gw: 15,
      spice: winner.spice,
      description: `${winner.title}: ${winner.description}`,
      completed: false,
      avatarHatColor: target.avatarHatColor,
      avatarJerseyColor: target.avatarJerseyColor,
    };

    setShameLog((prev) => [
      newEntry,
      ...prev.filter((item) => item.id !== newShameId),
    ]);
  };

  const handleResetBallot = () => {
    arcadeSound.click(soundEnabled);
    setLockedWinnerId(null);
    setBallots(INITIAL_BALLOT_OPTIONS);
  };

  const pendingShameCount = useMemo(
    () => shameLog.filter((item) => !item.completed).length,
    [shameLog],
  );

  return (
    <div className="bg-dark-surface text-dark-on-surface min-h-screen relative overflow-x-hidden">
      {/* Subtle CRT Scanline Overlay */}
      <div
        className="crt-scanlines pointer-events-none fixed inset-0 z-50"
        aria-hidden="true"
      />

      <div className="pixel-grid-bg min-h-screen w-full">
        <div className="max-w-7xl mx-auto px-px-4 sm:px-px-6 py-px-6 flex flex-col gap-px-6 relative z-10">
          <ArcadeHeader
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            selectedGw={selectedGw}
            availableGws={gameweeks.map((g) => g.gw)}
            onSelectGw={handleSelectGw}
            matchCount={activeGameweek.matchups.length}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
            pendingShameCount={pendingShameCount}
          />

          <DangerZoneBanner
            gw={selectedGw}
            lowestManager={lowestInfo.manager}
            lowestScore={lowestInfo.score}
            alertReason={lowestInfo.reason}
            onInspectBallot={
              activeTab !== 'voting'
                ? () => handleSelectTab('voting')
                : undefined
            }
          />

          <main>
            {activeTab === 'matches' && (
              <MatchesAndTablePanel
                gameweek={activeGameweek}
                managersById={managersById}
                standings={standings}
                lowestManagerId={lowestInfo.manager.id}
                onUpdateMatchScore={handleUpdateMatchScore}
                onResetGw15Scores={handleResetGw15Scores}
              />
            )}

            {activeTab === 'shame' && (
              <HallOfShamePanel
                entries={shameLog}
                onToggleComplete={handleToggleShameComplete}
              />
            )}

            {activeTab === 'voting' && (
              <ForfeitVotingPanel
                gw={15}
                targetManager={lowestInfo.manager}
                ballots={ballots}
                lockedWinnerId={lockedWinnerId}
                onVote={handleCastVote}
                onAddBallot={handleAddBallot}
                onLockWinner={handleLockWinner}
                onResetBallot={handleResetBallot}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
