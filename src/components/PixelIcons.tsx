import React from 'react';

interface IconProps {
  className?: string;
}

export const TrophyIcon: React.FC<IconProps> = ({ className = 'w-9 h-9 text-arcade-gold' }) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="4" y="2" width="8" height="6" />
    <rect x="2" y="3" width="2" height="3" />
    <rect x="12" y="3" width="2" height="3" />
    <rect x="6" y="8" width="4" height="3" />
    <rect x="4" y="11" width="8" height="3" />
    <rect x="7" y="4" width="2" height="2" fill="#1b2a6b" />
  </svg>
);

export const SmallTrophyIcon: React.FC<IconProps> = ({ className = 'w-4 h-4 text-arcade-gold shrink-0' }) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="4" y="2" width="8" height="6" />
    <rect x="2" y="3" width="2" height="3" />
    <rect x="12" y="3" width="2" height="3" />
    <rect x="6" y="8" width="4" height="3" />
    <rect x="4" y="11" width="8" height="3" />
  </svg>
);

export const CoinIcon: React.FC<IconProps> = ({ className = 'w-5 h-5 text-arcade-gold shrink-0' }) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="5" y="2" width="6" height="2" />
    <rect x="3" y="4" width="10" height="8" />
    <rect x="5" y="12" width="6" height="2" />
    <rect x="7" y="5" width="2" height="6" fill="#1b2a6b" />
  </svg>
);

export const LiveMatchesIcon: React.FC<IconProps> = ({ className = 'w-5 h-5 text-pixel-white shrink-0' }) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="5" y="2" width="6" height="2" />
    <rect x="3" y="4" width="2" height="8" />
    <rect x="11" y="4" width="2" height="8" />
    <rect x="5" y="12" width="6" height="2" />
    <rect x="6" y="6" width="4" height="4" />
    <rect x="5" y="4" width="6" height="2" fill="#2979ff" />
    <rect x="5" y="10" width="6" height="2" fill="#2979ff" />
  </svg>
);

export const MatchesTabIcon: React.FC<IconProps> = ({ className = 'w-4 h-4 shrink-0' }) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="12" height="3" />
    <rect x="2" y="7" width="12" height="2" />
    <rect x="2" y="11" width="12" height="3" />
  </svg>
);

export const SkullIcon: React.FC<IconProps> = ({ className = 'w-4 h-4 text-crimson-red shrink-0' }) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="4" y="2" width="8" height="2" />
    <rect x="2" y="4" width="12" height="6" />
    <rect x="4" y="10" width="8" height="2" />
    <rect x="5" y="12" width="2" height="2" />
    <rect x="9" y="12" width="2" height="2" />
    <rect x="4" y="5" width="2" height="2" fill="#140c24" />
    <rect x="10" y="5" width="2" height="2" fill="#140c24" />
  </svg>
);

export const DangerGhostIcon: React.FC<IconProps> = ({ className = 'w-10 h-10 text-crimson-red' }) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="4" y="1" width="8" height="2" />
    <rect x="2" y="3" width="12" height="7" />
    <rect x="4" y="10" width="8" height="2" />
    <rect x="4" y="12" width="2" height="3" />
    <rect x="7" y="12" width="2" height="3" />
    <rect x="10" y="12" width="2" height="3" />
    <rect x="4" y="5" width="3" height="3" fill="#140c24" />
    <rect x="9" y="5" width="3" height="3" fill="#140c24" />
    <rect x="7" y="8" width="2" height="2" fill="#140c24" />
  </svg>
);

export const BallotTabIcon: React.FC<IconProps> = ({ className = 'w-4 h-4 text-arcade-gold shrink-0' }) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="3" y="2" width="10" height="4" />
    <rect x="2" y="6" width="12" height="8" />
    <rect x="5" y="8" width="6" height="2" fill="#140c24" />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ className = 'w-4 h-4 shrink-0' }) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="7" y="2" width="2" height="12" />
    <rect x="2" y="7" width="12" height="2" />
  </svg>
);

export const SpeakerIcon: React.FC<IconProps & { muted?: boolean }> = ({
  className = 'w-4 h-4 shrink-0',
  muted = false,
}) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="2" y="6" width="3" height="4" />
    <rect x="5" y="4" width="2" height="8" />
    <rect x="7" y="2" width="2" height="12" />
    {muted ? (
      <>
        <rect x="11" y="5" width="2" height="2" fill="#ff2a4b" />
        <rect x="13" y="7" width="2" height="2" fill="#ff2a4b" />
        <rect x="11" y="9" width="2" height="2" fill="#ff2a4b" />
      </>
    ) : (
      <>
        <rect x="11" y="5" width="1" height="6" />
        <rect x="13" y="3" width="1" height="10" />
      </>
    )}
  </svg>
);

interface AvatarProps {
  hatColor: string;
  jerseyColor: string;
  className?: string;
}

export const ManagerAvatar: React.FC<AvatarProps> = ({
  hatColor,
  jerseyColor,
  className = 'w-9 h-9',
}) => (
  <svg
    className={className}
    viewBox="0 0 12 12"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="3" y="1" width="6" height="2" fill={hatColor} />
    <rect x="2" y="3" width="8" height="4" fill="#f8f9fa" />
    <rect x="4" y="4" width="1" height="1" fill="#140c24" />
    <rect x="7" y="4" width="1" height="1" fill="#140c24" />
    <rect x="2" y="7" width="8" height="4" fill={jerseyColor} />
  </svg>
);
