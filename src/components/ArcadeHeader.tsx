import React from 'react';
import { TabId } from '../types/fpl';
import {
  BallotTabIcon,
  CoinIcon,
  LiveMatchesIcon,
  MatchesTabIcon,
  SkullIcon,
  SpeakerIcon,
  TrophyIcon,
} from './PixelIcons';

interface ArcadeHeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  selectedGw: number;
  availableGws: number[];
  onSelectGw: (gw: number) => void;
  matchCount: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  pendingShameCount: number;
}

const TABS: { id: TabId; label: string; panelId: string; tabDomId: string }[] = [
  {
    id: 'matches',
    label: '[MATCHES & TABLE]',
    panelId: 'panel-matches',
    tabDomId: 'tab-matches',
  },
  {
    id: 'shame',
    label: '[HALL OF SHAME]',
    panelId: 'panel-shame',
    tabDomId: 'tab-shame',
  },
  {
    id: 'voting',
    label: '[FORFEIT VOTING]',
    panelId: 'panel-voting',
    tabDomId: 'tab-voting',
  },
];

export const ArcadeHeader: React.FC<ArcadeHeaderProps> = ({
  activeTab,
  onSelectTab,
  selectedGw,
  availableGws,
  onSelectGw,
  matchCount,
  soundEnabled,
  onToggleSound,
  pendingShameCount,
}) => {
  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = TABS[(index + 1) % TABS.length];
      onSelectTab(next.id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = TABS[(index - 1 + TABS.length) % TABS.length];
      onSelectTab(prev.id);
    }
  };

  return (
    <header className="bg-royal-purple border-4 border-electric-blue p-px-4 sm:p-px-6 pixel-shadow-lg flex flex-col gap-px-5">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-px-4 border-b-4 border-dark-outline-variant pb-px-4">
        <div className="flex items-center gap-px-4">
          <div className="bg-cobalt-blue border-4 border-arcade-gold p-px-2 pixel-shadow shrink-0 flex items-center justify-center">
            <TrophyIcon className="w-9 h-9 text-arcade-gold" />
          </div>
          <div>
            <h1 className="font-display text-headline-lg text-arcade-gold text-balance">
              FPL ARCADE &amp; FORFEIT TRACKER
            </h1>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              PREMIER LEAGUE H2H CABINET // 8-MANAGER EDITION // INSERT COIN
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-px-3">
          {/* Interactive Gameweek Switcher Badge */}
          <div className="inline-flex items-center gap-px-2 bg-cobalt-blue border-4 border-pixel-white px-px-3 py-px-2 pixel-shadow">
            <CoinIcon className="w-5 h-5 text-arcade-gold shrink-0" />
            <label htmlFor="gw-select" className="sr-only">
              Select Gameweek
            </label>
            <select
              id="gw-select"
              value={selectedGw}
              onChange={(e) => onSelectGw(Number(e.target.value))}
              className="bg-cobalt-blue font-label text-label-lg text-arcade-gold tabular-nums cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-arcade-gold pr-px-1"
            >
              {availableGws.map((gw) => (
                <option key={gw} value={gw} className="bg-midnight-indigo text-arcade-gold">
                  GW {gw}
                </option>
              ))}
            </select>
          </div>

          <div className="inline-flex items-center gap-px-2 bg-dark-surface-container-low border-4 border-vibrant-violet px-px-3 py-px-2 pixel-shadow">
            <LiveMatchesIcon className="w-5 h-5 text-pixel-white shrink-0" />
            <span className="font-title text-title-sm text-pixel-white tabular-nums whitespace-nowrap">
              {selectedGw === 15
                ? `${matchCount} MATCHES LIVE`
                : `${matchCount} ARCHIVED`}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            title={soundEnabled ? 'Mute 8-bit arcade audio' : 'Enable 8-bit arcade audio'}
            className="inline-flex items-center gap-px-2 bg-dark-surface-container-low hover:bg-cobalt-blue border-4 border-dark-outline-variant hover:border-electric-blue px-px-3 py-px-2 pixel-bevel cursor-pointer text-pixel-white"
          >
            <SpeakerIcon muted={!soundEnabled} className="w-4 h-4 text-arcade-gold shrink-0" />
            <span className="font-label text-label-sm whitespace-nowrap">
              {soundEnabled ? 'SFX ON' : 'SFX OFF'}
            </span>
          </button>
        </div>
      </div>

      {/* 3 Chunky Pixel Navigation Tabs */}
      <nav aria-label="Arcade Dashboard Views">
        <div role="tablist" className="flex flex-wrap gap-px-3">
          {TABS.map((tab, index) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={tab.tabDomId}
                aria-selected={isActive}
                aria-controls={tab.panelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onSelectTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`inline-flex items-center gap-px-2 border-4 px-px-4 py-px-3 pixel-bevel cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-electric-blue text-dark-on-primary border-pixel-white'
                    : 'bg-cobalt-blue text-pixel-white border-dark-outline-variant hover:border-electric-blue'
                }`}
              >
                {tab.id === 'matches' && <MatchesTabIcon className="w-4 h-4 shrink-0" />}
                {tab.id === 'shame' && (
                  <SkullIcon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-dark-on-primary' : 'text-crimson-red'
                    }`}
                  />
                )}
                {tab.id === 'voting' && (
                  <BallotTabIcon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-dark-on-primary' : 'text-arcade-gold'
                    }`}
                  />
                )}
                <span className="font-label text-label-lg">{tab.label}</span>
                {tab.id === 'shame' && pendingShameCount > 0 && (
                  <span
                    className={`font-label text-label-sm px-px-1 border-2 tabular-nums ${
                      isActive
                        ? 'bg-dark-surface text-arcade-gold border-dark-on-primary'
                        : 'bg-dark-error-container text-dark-on-error-container border-crimson-red'
                    }`}
                  >
                    {pendingShameCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
