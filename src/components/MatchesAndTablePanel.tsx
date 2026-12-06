import React, { useState } from 'react';
import {
  GameweekDataset,
  ManagerProfile,
  Matchup,
  StandingRow,
} from '../types/fpl';
import { SkullIcon, SmallTrophyIcon } from './PixelIcons';

interface MatchesAndTablePanelProps {
  gameweek: GameweekDataset;
  managersById: Record<string, ManagerProfile>;
  standings: StandingRow[];
  lowestManagerId: string;
  onUpdateMatchScore: (
    matchId: string,
    side: 'home' | 'away',
    delta: number,
  ) => void;
  onResetGw15Scores: () => void;
}

type SortKey = 'rank' | 'gw' | 'tot';

export const MatchesAndTablePanel: React.FC<MatchesAndTablePanelProps> = ({
  gameweek,
  managersById,
  standings,
  lowestManagerId,
  onUpdateMatchScore,
  onResetGw15Scores,
}) => {
  const [expandedMatchId, setExpandedMatchId] = useState<string | null>(null);
  const [highlightedManagerId, setHighlightedManagerId] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>('rank');

  const sortedStandings = [...standings].sort((a, b) => {
    if (sortKey === 'gw') return b.gwPoints - a.gwPoints || a.rank - b.rank;
    if (sortKey === 'tot') return b.totalPoints - a.totalPoints || a.rank - b.rank;
    return a.rank - b.rank;
  });

  const getMatchCardMeta = (match: Matchup) => {
    const isDangerMatch =
      match.homeManagerId === lowestManagerId ||
      match.awayManagerId === lowestManagerId;
    const isDraw = match.homeScore === match.awayScore;
    const diff = Math.abs(match.homeScore - match.awayScore);

    let borderClass = 'border-electric-blue';
    let badgeText = 'WIN';
    let badgeClass =
      'bg-dark-primary-container text-pixel-white border-2 border-electric-blue';
    let centerText = `MARGIN +${diff}`;
    let centerClass = 'text-dark-on-surface-variant';

    if (isDangerMatch) {
      borderClass = 'border-crimson-red';
      badgeText = 'FORFEIT DANGER';
      badgeClass =
        'bg-dark-error-container text-dark-on-error-container border-2 border-crimson-red';
      centerText = 'SKULL ZONE';
      centerClass = 'text-dark-on-error-container';
    } else if (isDraw) {
      borderClass = 'border-vibrant-violet';
      badgeText = 'DRAW';
      badgeClass = 'bg-vibrant-violet text-dark-on-secondary border-2 border-transparent';
      centerText = 'SPLIT PTS';
      centerClass = 'text-dark-on-surface-variant';
    } else if (diff >= 14) {
      badgeText = 'KO WIN';
    }

    return {
      isDangerMatch,
      isDraw,
      borderClass,
      badgeText,
      badgeClass,
      centerText,
      centerClass,
    };
  };

  return (
    <section
      role="tabpanel"
      id="panel-matches"
      aria-labelledby="tab-matches"
      tabIndex={0}
      className="grid grid-cols-1 lg:grid-cols-12 gap-px-6 items-start focus:outline-none"
    >
      {/* LEFT COLUMN: HEAD-TO-HEAD MATCHUPS (5 COLS) */}
      <div className="lg:col-span-5 flex flex-col gap-px-4">
        <div className="flex items-center justify-between border-b-4 border-electric-blue pb-px-2">
          <h2 className="font-headline text-headline-md text-pixel-white">
            H2H MATCHUPS
          </h2>
          <div className="flex items-center gap-px-3">
            {gameweek.gw === 15 && (
              <button
                type="button"
                onClick={onResetGw15Scores}
                className="font-label text-label-sm text-dark-on-surface-variant hover:text-arcade-gold underline cursor-pointer"
                title="Reset GW 15 scores to default"
              >
                RESET
              </button>
            )}
            <span className="font-title text-title-sm text-arcade-gold tabular-nums">
              {gameweek.statusLabel}
            </span>
          </div>
        </div>

        {gameweek.matchups.map((match) => {
          const home = managersById[match.homeManagerId];
          const away = managersById[match.awayManagerId];
          const meta = getMatchCardMeta(match);
          const homeWins = match.homeScore > match.awayScore;
          const awayWins = match.awayScore > match.homeScore;
          const isExpanded = expandedMatchId === match.id;
          const isHighlighted =
            highlightedManagerId === match.homeManagerId ||
            highlightedManagerId === match.awayManagerId;

          const homeResult = homeWins ? 'WIN' : awayWins ? 'LOSS' : 'DRAW';
          const awayResult = awayWins ? 'WIN' : homeWins ? 'LOSS' : 'DRAW';

          return (
            <article
              key={match.id}
              className={`bg-royal-purple border-4 ${meta.borderClass} p-px-4 pixel-shadow-lg transition-colors ${
                isHighlighted ? 'ring-4 ring-arcade-gold' : ''
              }`}
            >
              <header className="flex items-center justify-between border-b-2 border-dark-outline-variant pb-px-2 mb-px-3">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedMatchId(isExpanded ? null : match.id)
                  }
                  aria-expanded={isExpanded}
                  className="inline-flex items-center gap-px-2 font-label text-label-sm text-arcade-gold hover:text-pixel-white cursor-pointer text-left"
                >
                  <span>MATCH #{String(match.matchNumber).padStart(2, '0')}</span>
                  <span className="text-dark-on-surface-variant font-body text-body-sm">
                    {isExpanded ? '[-]' : '[+]'}
                  </span>
                </button>
                <span
                  className={`font-label text-label-sm px-px-2 py-px-1 ${meta.badgeClass}`}
                >
                  {meta.badgeText}
                </span>
              </header>

              <div
                onClick={() => setExpandedMatchId(isExpanded ? null : match.id)}
                className="cursor-pointer"
              >
                <div className="grid grid-cols-7 items-center gap-px-2">
                  <div className="col-span-3">
                    <p
                      className={`font-title text-title-sm text-balance ${
                        homeWins || meta.isDraw
                          ? 'text-pixel-white'
                          : match.homeManagerId === lowestManagerId
                            ? 'text-dark-on-error-container'
                            : 'text-dark-on-surface-variant'
                      }`}
                    >
                      {home.teamName.toUpperCase()}
                    </p>
                    <p
                      className={`font-body text-body-sm ${
                        homeResult === 'LOSS'
                          ? 'text-dark-on-error-container'
                          : 'text-dark-on-surface-variant'
                      }`}
                    >
                      {home.firstName} • {homeResult}
                    </p>
                  </div>

                  <div className="col-span-1 text-center">
                    <span className="font-headline text-label-sm text-arcade-gold">
                      VS
                    </span>
                  </div>

                  <div className="col-span-3 text-right">
                    <p
                      className={`font-title text-title-sm text-balance ${
                        awayWins || meta.isDraw
                          ? 'text-pixel-white'
                          : match.awayManagerId === lowestManagerId
                            ? 'text-dark-on-error-container'
                            : 'text-dark-on-surface-variant'
                      }`}
                    >
                      {away.teamName.toUpperCase()}
                    </p>
                    <p
                      className={`font-body text-body-sm ${
                        awayResult === 'LOSS'
                          ? 'text-dark-on-error-container'
                          : 'text-dark-on-surface-variant'
                      }`}
                    >
                      {away.firstName} • {awayResult}
                    </p>
                  </div>
                </div>

                <div className="mt-px-3 pt-px-2 border-t-2 border-dark-outline-variant flex items-center justify-between">
                  <span
                    className={`font-headline text-headline-lg tabular-nums ${
                      homeWins ? 'text-arcade-gold' : 'text-pixel-white'
                    }`}
                  >
                    {match.homeScore}
                  </span>
                  <span className={`font-body text-body-sm ${meta.centerClass}`}>
                    {meta.centerText}
                  </span>
                  <span
                    className={`font-headline text-headline-lg tabular-nums ${
                      awayWins ? 'text-arcade-gold' : 'text-pixel-white'
                    }`}
                  >
                    {match.awayScore}
                  </span>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-px-3 pt-px-3 border-t-2 border-dark-outline-variant bg-dark-surface-container-low p-px-3 flex flex-col gap-px-3">
                  <div className="grid grid-cols-2 gap-px-3 font-body text-body-sm">
                    <div>
                      <p className="text-arcade-gold">
                        C: {match.homeCaptain}
                        {match.homeHit < 0 ? ` (${match.homeHit} HIT)` : ''}
                      </p>
                      <p className="text-dark-on-surface-variant">{match.homeNote}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-arcade-gold">
                        C: {match.awayCaptain}
                        {match.awayHit < 0 ? ` (${match.awayHit} HIT)` : ''}
                      </p>
                      <p className="text-dark-on-surface-variant">{match.awayNote}</p>
                    </div>
                  </div>

                  {gameweek.gw === 15 && (
                    <div className="flex items-center justify-between pt-px-2 border-t-2 border-dark-outline-variant">
                      <div className="flex items-center gap-px-1">
                        <button
                          type="button"
                          onClick={() => onUpdateMatchScore(match.id, 'home', -1)}
                          aria-label={`Decrease ${home.firstName} score`}
                          className="bg-cobalt-blue text-pixel-white border-2 border-pixel-white px-px-2 py-px-1 font-label text-label-sm pixel-bevel cursor-pointer"
                        >
                          -1
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateMatchScore(match.id, 'home', 1)}
                          aria-label={`Increase ${home.firstName} score`}
                          className="bg-electric-blue text-dark-on-primary border-2 border-pixel-white px-px-2 py-px-1 font-label text-label-sm pixel-bevel cursor-pointer"
                        >
                          +1
                        </button>
                      </div>
                      <span className="font-label text-label-sm text-dark-on-surface-variant">
                        LIVE SIM
                      </span>
                      <div className="flex items-center gap-px-1">
                        <button
                          type="button"
                          onClick={() => onUpdateMatchScore(match.id, 'away', -1)}
                          aria-label={`Decrease ${away.firstName} score`}
                          className="bg-cobalt-blue text-pixel-white border-2 border-pixel-white px-px-2 py-px-1 font-label text-label-sm pixel-bevel cursor-pointer"
                        >
                          -1
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateMatchScore(match.id, 'away', 1)}
                          aria-label={`Increase ${away.firstName} score`}
                          className="bg-electric-blue text-dark-on-primary border-2 border-pixel-white px-px-2 py-px-1 font-label text-label-sm pixel-bevel cursor-pointer"
                        >
                          +1
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* RIGHT COLUMN: 8-BIT LEAGUE STANDINGS TABLE (7 COLS) */}
      <div className="lg:col-span-7 flex flex-col gap-px-4">
        <div className="flex flex-wrap items-center justify-between gap-px-2 border-b-4 border-electric-blue pb-px-2">
          <h2 className="font-headline text-headline-md text-pixel-white">
            LEAGUE STANDINGS
          </h2>
          <span className="font-title text-title-sm text-dark-on-surface-variant">
            TOP 8 MANAGERS
          </span>
        </div>

        <div className="w-full bg-cobalt-blue border-4 border-electric-blue pixel-shadow-lg overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-dark-primary-container border-b-4 border-electric-blue">
              <tr>
                <th scope="col" className="px-px-2 sm:px-px-3 py-px-3">
                  <button
                    type="button"
                    onClick={() => setSortKey('rank')}
                    className={`font-label text-label-sm cursor-pointer whitespace-nowrap ${
                      sortKey === 'rank'
                        ? 'text-arcade-gold underline'
                        : 'text-pixel-white hover:text-arcade-gold'
                    }`}
                  >
                    RNK
                  </button>
                </th>
                <th scope="col" className="px-px-2 sm:px-px-3 py-px-3">
                  <span className="font-label text-label-sm text-pixel-white">
                    MANAGER / TEAM
                  </span>
                </th>
                <th scope="col" className="px-px-2 sm:px-px-3 py-px-3 text-right">
                  <span className="font-label text-label-sm text-pixel-white">
                    W-D-L
                  </span>
                </th>
                <th scope="col" className="px-px-2 sm:px-px-3 py-px-3 text-right">
                  <button
                    type="button"
                    onClick={() => setSortKey('gw')}
                    className={`font-label text-label-sm cursor-pointer whitespace-nowrap ${
                      sortKey === 'gw'
                        ? 'text-arcade-gold underline'
                        : 'text-pixel-white hover:text-arcade-gold'
                    }`}
                  >
                    GW
                  </button>
                </th>
                <th scope="col" className="px-px-2 sm:px-px-3 py-px-3 text-right">
                  <button
                    type="button"
                    onClick={() => setSortKey('tot')}
                    className={`font-label text-label-sm cursor-pointer whitespace-nowrap ${
                      sortKey === 'tot'
                        ? 'text-arcade-gold underline'
                        : 'text-pixel-white hover:text-arcade-gold'
                    }`}
                  >
                    TOT
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-dark-outline-variant">
              {sortedStandings.map((row, idx) => {
                const isSelected = highlightedManagerId === row.manager.id;
                let rowBg = idx % 2 === 0 ? 'bg-royal-purple' : 'bg-cobalt-blue';
                if (row.isDangerZone) {
                  rowBg = 'bg-dark-error-container';
                }

                return (
                  <tr
                    key={row.manager.id}
                    onClick={() =>
                      setHighlightedManagerId(
                        isSelected ? null : row.manager.id,
                      )
                    }
                    className={`${rowBg} cursor-pointer transition-colors hover:brightness-110 ${
                      isSelected ? 'outline-2 outline-arcade-gold' : ''
                    }`}
                  >
                    <td className="px-px-2 sm:px-px-3 py-px-3">
                      {row.isLeader ? (
                        <div className="inline-flex items-center gap-px-1">
                          <SmallTrophyIcon className="w-4 h-4 text-arcade-gold shrink-0" />
                          <span className="font-headline text-label-lg text-arcade-gold tabular-nums">
                            {String(row.rank).padStart(2, '0')}
                          </span>
                        </div>
                      ) : row.isDangerZone ? (
                        <div className="inline-flex items-center gap-px-1">
                          <SkullIcon className="w-4 h-4 text-crimson-red shrink-0" />
                          <span className="font-headline text-label-lg text-dark-on-error-container tabular-nums">
                            {String(row.rank).padStart(2, '0')}
                          </span>
                        </div>
                      ) : (
                        <span className="font-headline text-label-lg text-pixel-white tabular-nums">
                          {String(row.rank).padStart(2, '0')}
                        </span>
                      )}
                    </td>

                    <td className="px-px-2 sm:px-px-3 py-px-3">
                      <p
                        className={`font-title text-title-sm text-balance ${
                          row.isLeader
                            ? 'text-arcade-gold'
                            : row.isDangerZone
                              ? 'text-dark-on-error-container'
                              : 'text-pixel-white'
                        }`}
                      >
                        {row.manager.teamName}
                      </p>
                      <p
                        className={`font-body text-body-sm ${
                          row.isDangerZone
                            ? 'text-dark-on-error-container'
                            : 'text-dark-on-surface-variant'
                        }`}
                      >
                        {row.manager.fullName}
                        {row.isDangerZone ? ' (Forfeit Zone)' : ''}
                      </p>
                    </td>

                    <td className="px-px-2 sm:px-px-3 py-px-3 text-right">
                      <span
                        className={`font-body text-body-lg tabular-nums ${
                          row.isDangerZone
                            ? 'text-dark-on-error-container'
                            : 'text-pixel-white'
                        }`}
                      >
                        {row.wins}-{row.draws}-{row.losses}
                      </span>
                    </td>

                    <td className="px-px-2 sm:px-px-3 py-px-3 text-right">
                      <span
                        className={`font-body text-body-lg tabular-nums ${
                          row.isLeader
                            ? 'text-arcade-gold'
                            : row.isDangerZone
                              ? 'text-dark-on-error-container'
                              : 'text-pixel-white'
                        }`}
                      >
                        {row.gwPoints}
                      </span>
                    </td>

                    <td className="px-px-2 sm:px-px-3 py-px-3 text-right">
                      <span
                        className={`font-headline text-label-lg tabular-nums ${
                          row.isLeader
                            ? 'text-arcade-gold'
                            : row.isDangerZone
                              ? 'text-dark-on-error-container'
                              : 'text-pixel-white'
                        }`}
                      >
                        {row.totalPoints}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
