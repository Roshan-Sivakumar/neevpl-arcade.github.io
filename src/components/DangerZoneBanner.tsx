import React from 'react';
import { ManagerProfile } from '../types/fpl';
import { DangerGhostIcon } from './PixelIcons';

interface DangerZoneBannerProps {
  gw: number;
  lowestManager: ManagerProfile;
  lowestScore: number;
  alertReason: string;
  onInspectBallot?: () => void;
}

export const DangerZoneBanner: React.FC<DangerZoneBannerProps> = ({
  gw,
  lowestManager,
  lowestScore,
  alertReason,
  onInspectBallot,
}) => {
  return (
    <section
      aria-label="Gameweek Danger Zone Alert"
      className="bg-dark-error-container border-4 border-crimson-red p-px-4 sm:p-px-5 pixel-shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-px-4"
    >
      <div className="flex items-center gap-px-4">
        <div className="bg-dark-surface border-4 border-crimson-red p-px-2 pixel-shadow shrink-0">
          <DangerGhostIcon className="w-10 h-10 text-crimson-red" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-px-2 mb-px-1">
            <span className="font-label text-label-sm bg-arcade-gold text-dark-on-tertiary px-px-2 py-px-1 border-2 border-pixel-white animate-arcade-blink">
              IN DANGER OF FORFEIT
            </span>
            <span className="font-title text-title-sm text-dark-on-error-container">
              GW {gw} LOWEST SCORE ALERT
            </span>
          </div>
          <p className="font-body text-body-lg text-pixel-white">
            {lowestManager.firstName.toUpperCase()} “{lowestManager.teamName.toUpperCase()}” IS ROCK BOTTOM — {alertReason.toUpperCase()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-px-3 shrink-0 self-start md:self-auto">
        {onInspectBallot && gw === 15 && (
          <button
            type="button"
            onClick={onInspectBallot}
            className="bg-arcade-gold text-dark-on-tertiary border-4 border-pixel-white px-px-3 py-px-2 pixel-bevel font-label text-label-sm cursor-pointer whitespace-nowrap"
          >
            VOTE FORFEIT
          </button>
        )}
        <div className="flex items-center gap-px-4 shrink-0 bg-dark-surface border-4 border-crimson-red px-px-4 py-px-2 pixel-shadow">
          <div className="text-right">
            <p className="font-label text-label-sm text-dark-on-surface-variant">
              GW {gw} PTS
            </p>
            <p className="font-headline text-headline-lg text-pixel-white tabular-nums">
              {lowestScore} PTS
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
