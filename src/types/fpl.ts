export type TabId = 'matches' | 'shame' | 'voting';

export type SpiceLevel = 'MILD' | 'SPICY' | 'BRUTAL';

export interface ManagerProfile {
  id: string;
  firstName: string;
  fullName: string;
  teamName: string;
  avatarHatColor: string;
  avatarJerseyColor: string;
  /** Cumulative stats prior to GW 15 so GW 15 edits recalculate live */
  preGw15Wins: number;
  preGw15Draws: number;
  preGw15Losses: number;
  preGw15TotalPoints: number;
}

export interface Matchup {
  id: string;
  matchNumber: number;
  homeManagerId: string;
  awayManagerId: string;
  homeScore: number;
  awayScore: number;
  homeNote: string;
  awayNote: string;
  homeCaptain: string;
  awayCaptain: string;
  homeHit: number;
  awayHit: number;
}

export interface GameweekDataset {
  gw: number;
  statusLabel: string;
  alertNote: string;
  matchups: Matchup[];
}

export interface StandingRow {
  rank: number;
  manager: ManagerProfile;
  wins: number;
  draws: number;
  losses: number;
  gwPoints: number;
  totalPoints: number;
  leaguePoints: number;
  isLeader: boolean;
  isDangerZone: boolean;
}

export interface ShameEntry {
  id: string;
  managerId: string;
  managerName: string;
  teamName: string;
  gw: number;
  spice: SpiceLevel;
  description: string;
  completed: boolean;
  avatarHatColor: string;
  avatarJerseyColor: string;
}

export interface BallotOption {
  id: string;
  title: string;
  description: string;
  spice: SpiceLevel;
  votes: number;
}
