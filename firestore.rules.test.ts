/**
 * Security Rules Verification Spec for neev pl FPL Arcade & Forfeit Tracker.
 * Validates that all 12 "Dirty Dozen" adversarial payloads are rejected with PERMISSION_DENIED
 * against firestore.rules when executed under the Firebase Rules Unit Testing emulator.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Read',
    operation: 'get',
    path: '/leagues/2497227/forfeits/f1',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unverified Email Write',
    operation: 'create',
    path: '/leagues/2497227/forfeits/f1',
    auth: { uid: 'u1', email: 'unverified@example.com', email_verified: false },
    payload: {
      leagueId: '2497227',
      managerName: 'Dan Brooks',
      teamName: 'Benchwarmers Utd',
      gw: 15,
      spice: 'BRUTAL',
      description: 'Karaoke punishment',
      status: 'PENDING',
      createdBy: 'u1',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Non-Member Subcollection List',
    operation: 'list',
    path: '/leagues/2497227/forfeits',
    auth: { uid: 'outsider', email: 'outsider@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Self-Assigned Admin Escalation',
    operation: 'create',
    path: '/leagues/2497227/members/u1',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: {
      userId: 'u1',
      leagueId: '2497227',
      displayName: 'Hacker',
      role: 'admin',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Shadow Field Injection',
    operation: 'create',
    path: '/leagues/2497227/forfeits/f2',
    auth: { uid: 'member1', email: 'm1@example.com', email_verified: true },
    payload: {
      leagueId: '2497227',
      managerName: 'Dan Brooks',
      teamName: 'Benchwarmers Utd',
      gw: 15,
      spice: 'MILD',
      description: 'Buy coffees',
      status: 'PENDING',
      createdBy: 'member1',
      isApproved: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Identity Spoofing on Ballot Create',
    operation: 'create',
    path: '/leagues/2497227/ballots/b2',
    auth: { uid: 'member1', email: 'm1@example.com', email_verified: true },
    payload: {
      leagueId: '2497227',
      title: 'ICE BATH',
      description: 'Ice bath challenge',
      spice: 'BRUTAL',
      votes: 1,
      status: 'OPEN',
      createdBy: 'victim_uid',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'ID Poisoning with Oversized Document ID',
    operation: 'create',
    path: `/leagues/2497227/forfeits/${'a'.repeat(200)}`,
    auth: { uid: 'member1', email: 'm1@example.com', email_verified: true },
    payload: {
      leagueId: '2497227',
      managerName: 'Dan',
      teamName: 'FC',
      gw: 15,
      spice: 'MILD',
      description: 'Test',
      status: 'PENDING',
      createdBy: 'member1',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Resource Exhaustion Oversized Description',
    operation: 'create',
    path: '/leagues/2497227/forfeits/f3',
    auth: { uid: 'member1', email: 'm1@example.com', email_verified: true },
    payload: {
      leagueId: '2497227',
      managerName: 'Dan',
      teamName: 'FC',
      gw: 15,
      spice: 'MILD',
      description: 'X'.repeat(5000),
      status: 'PENDING',
      createdBy: 'member1',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Vote Stuffing (+100 Jump)',
    operation: 'update',
    path: '/leagues/2497227/ballots/b1',
    auth: { uid: 'member1', email: 'm1@example.com', email_verified: true },
    payload: { votes: 103 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Terminal State Bypass on Locked Ballot',
    operation: 'update',
    path: '/leagues/2497227/ballots/b_locked',
    auth: { uid: 'member1', email: 'm1@example.com', email_verified: true },
    payload: { votes: 10 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Terminal State Bypass Reverting Completed Forfeit',
    operation: 'update',
    path: '/leagues/2497227/forfeits/f_done',
    auth: { uid: 'member1', email: 'm1@example.com', email_verified: true },
    payload: { status: 'PENDING' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Client Timestamp Forgery',
    operation: 'create',
    path: '/leagues/2497227/forfeits/f4',
    auth: { uid: 'member1', email: 'm1@example.com', email_verified: true },
    payload: {
      leagueId: '2497227',
      managerName: 'Dan',
      teamName: 'FC',
      gw: 15,
      spice: 'SPICY',
      description: 'Wear rival kit',
      status: 'PENDING',
      createdBy: 'member1',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2020-01-01T00:00:00Z',
    },
    expected: 'PERMISSION_DENIED',
  },
];
