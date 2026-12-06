import React, { useState } from 'react';
import { ShameEntry, SpiceLevel } from '../types/fpl';
import { ManagerAvatar } from './PixelIcons';

interface HallOfShamePanelProps {
  entries: ShameEntry[];
  onToggleComplete: (id: string) => void;
}

type ShameFilter = 'ALL' | 'PENDING' | 'COMPLETED';

function getCardBorder(spice: SpiceLevel): string {
  if (spice === 'BRUTAL') return 'border-crimson-red';
  if (spice === 'SPICY') return 'border-vibrant-violet';
  return 'border-electric-blue';
}

function getSpiceBadgeClass(spice: SpiceLevel): string {
  if (spice === 'BRUTAL') {
    return 'bg-dark-error-container text-dark-on-error-container border-2 border-crimson-red';
  }
  if (spice === 'SPICY') {
    return 'bg-vibrant-violet text-dark-on-secondary border-2 border-pixel-white';
  }
  return 'bg-electric-blue text-dark-on-primary border-2 border-pixel-white';
}

export const HallOfShamePanel: React.FC<HallOfShamePanelProps> = ({
  entries,
  onToggleComplete,
}) => {
  const [filter, setFilter] = useState<ShameFilter>('ALL');

  const pendingCount = entries.filter((e) => !e.completed).length;
  const completedCount = entries.filter((e) => e.completed).length;

  const filteredEntries = entries.filter((entry) => {
    if (filter === 'PENDING') return !entry.completed;
    if (filter === 'COMPLETED') return entry.completed;
    return true;
  });

  return (
    <section
      role="tabpanel"
      id="panel-shame"
      aria-labelledby="tab-shame"
      tabIndex={0}
      className="flex flex-col gap-px-5 focus:outline-none"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-px-3 border-b-4 border-crimson-red pb-px-3">
        <div>
          <h2 className="font-headline text-headline-lg text-arcade-gold">
            HALL OF SHAME // FORFEIT LOG
          </h2>
          <p className="font-body text-body-md text-dark-on-surface-variant">
            Assigned weekly punishments for lowest-scoring managers. Toggle button to verify completion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-px-3">
          <div className="inline-flex items-center gap-px-1 bg-dark-surface-container-low border-4 border-dark-outline-variant p-px-1">
            {(['ALL', 'PENDING', 'COMPLETED'] as ShameFilter[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilter(mode)}
                className={`px-px-2 py-px-1 font-label text-label-sm cursor-pointer transition-colors ${
                  filter === mode
                    ? 'bg-electric-blue text-dark-on-primary'
                    : 'text-dark-on-surface-variant hover:text-pixel-white'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-px-3 bg-royal-purple border-4 border-electric-blue px-px-4 py-px-2 pixel-shadow">
            <span className="font-label text-label-sm text-arcade-gold tabular-nums">
              {pendingCount} PENDING / {completedCount} COMPLETED
            </span>
          </div>
        </div>
      </div>

      {filteredEntries.length === 0 ? (
        <div className="bg-royal-purple border-4 border-electric-blue p-px-6 pixel-shadow-lg text-center flex flex-col items-center gap-px-3">
          <p className="font-headline text-headline-md text-arcade-gold">
            NO {filter} FORFEITS FOUND
          </p>
          <p className="font-body text-body-lg text-dark-on-surface-variant">
            All recorded punishments in this view have been cleared.
          </p>
          <button
            type="button"
            onClick={() => setFilter('ALL')}
            className="bg-electric-blue text-dark-on-primary border-4 border-pixel-white px-px-4 py-px-2 pixel-bevel font-label text-label-sm cursor-pointer"
          >
            SHOW ALL ENTRIES
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px-5">
          {filteredEntries.map((entry) => (
            <article
              key={entry.id}
              className={`bg-royal-purple border-4 ${getCardBorder(
                entry.spice,
              )} p-px-4 pixel-shadow-lg flex flex-col justify-between gap-px-4`}
            >
              <div className="flex items-start justify-between gap-px-3">
                <div className="flex items-center gap-px-3">
                  <div className="w-12 h-12 bg-cobalt-blue border-4 border-pixel-white shrink-0 flex items-center justify-center">
                    <ManagerAvatar
                      hatColor={entry.avatarHatColor}
                      jerseyColor={entry.avatarJerseyColor}
                      className="w-9 h-9"
                    />
                  </div>
                  <div>
                    <p className="font-title text-title-md text-pixel-white">
                      {entry.managerName}
                    </p>
                    <p className="font-body text-body-sm text-dark-on-surface-variant">
                      {entry.teamName} • GW {entry.gw}
                    </p>
                  </div>
                </div>
                <span
                  className={`${getSpiceBadgeClass(
                    entry.spice,
                  )} px-px-2 py-px-1 font-label text-label-sm shrink-0`}
                >
                  {entry.spice}
                </span>
              </div>

              <p className="font-body text-body-lg text-pixel-white">
                {entry.description}
              </p>

              <footer className="flex items-center justify-between pt-px-3 border-t-2 border-dark-outline-variant">
                <span
                  className={`font-label text-label-sm ${
                    entry.completed
                      ? 'text-arcade-gold'
                      : 'text-dark-on-error-container'
                  }`}
                >
                  {entry.completed ? '[COMPLETED]' : '[PENDING]'}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleComplete(entry.id)}
                  aria-pressed={entry.completed}
                  className={`border-4 border-pixel-white px-px-3 py-px-2 pixel-bevel font-label text-label-sm cursor-pointer ${
                    entry.completed
                      ? 'bg-arcade-gold text-dark-on-tertiary'
                      : 'bg-cobalt-blue text-pixel-white'
                  }`}
                >
                  <span>
                    {entry.completed ? 'COMPLETED ✓' : 'MARK COMPLETED'}
                  </span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
