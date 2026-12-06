# Security Specification — neev pl FPL Arcade & Forfeit Tracker

## 1. Data Invariants
1. **Default Deny**: Every unmatched path under `/databases/{database}/documents` is explicitly denied.
2. **Verified Identity**: All reads and writes to league data require `request.auth != null && request.auth.token.email_verified == true`.
3. **Master Gate Membership**: Access to `/leagues/{leagueId}/forfeits/{forfeitId}` and `/leagues/{leagueId}/ballots/{ballotId}` requires an existing membership document at `/leagues/{leagueId}/members/$(request.auth.uid)`.
4. **No Self-Assigned Privilege Escalation**: Users creating their own `/leagues/{leagueId}/members/{userId}` document must set `userId == request.auth.uid` and `role == 'member'`. Client writes to `/admins/{userId}` are forbidden.
5. **Strict Key & Size Enforcement**: Every entity uses an `isValid[Entity](data)` helper enforcing `hasAll`, `hasOnly`, type checks, string `.size()` bounds, numeric bounds (`gw` 1–38, `votes` 0–10000), and regex ID guards (`^[a-zA-Z0-9_\-]+$`).
6. **Immutable Ownership & Timestamps**: `leagueId`, `createdBy`, and `createdAt` cannot change on update. `createdAt == request.time` on create; `updatedAt == request.time` on create and update.
7. **Action-Based Updates & Terminal State Locking**:
   - Forfeits: Standard members may only transition `PENDING` → `COMPLETED` (modifying only `['status', 'updatedAt']`). Once `COMPLETED`, only an admin can revert or edit.
   - Ballots: Standard members may only cast `+1` vote (`votes == existing.votes + 1`, modifying only `['votes', 'updatedAt']` while `status == 'OPEN'`) or lock an `OPEN` ballot (`OPEN` → `LOCKED`, modifying only `['status', 'updatedAt']`). Once `LOCKED`, only an admin can reset.
8. **Zero PII Storage**: No emails, phone numbers, or addresses are stored in Firestore documents.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Unauthenticated Read**: `get /leagues/2497227/forfeits/f1` with `auth = null`.
2. **Unverified Email Write**: `create /leagues/2497227/forfeits/f1` with `email_verified = false`.
3. **Non-Member Subcollection Access**: `list /leagues/2497227/forfeits` by a signed-in user lacking `/leagues/2497227/members/{uid}`.
4. **Self-Assigned Admin Escalation**: `create /leagues/2497227/members/user1` with `{ role: "admin" }`.
5. **Shadow Field Injection (Forfeit Create)**: `create /leagues/2497227/forfeits/f2` containing extra ghost field `isApproved: true`.
6. **Identity Spoofing**: `create /leagues/2497227/ballots/b2` where `createdBy: "victim_uid"` differs from `request.auth.uid`.
7. **ID Poisoning**: `create /leagues/2497227/forfeits/../../admins/evil` or 200-char document ID failing `isValidId()`.
8. **Resource Exhaustion (1MB String)**: `create /leagues/2497227/forfeits/f3` with `description` of 10,000 characters (`> 400`).
9. **Vote Stuffing (+100 Jump)**: `update /leagues/2497227/ballots/b1` changing `votes` from `3` to `103`.
10. **Terminal State Bypass (Locked Ballot Vote)**: `update /leagues/2497227/ballots/b_locked` incrementing `votes` when `existing.status == 'LOCKED'`.
11. **Terminal State Bypass (Completed Forfeit Revert by Non-Admin)**: `update /leagues/2497227/forfeits/f_done` changing `status` from `'COMPLETED'` to `'PENDING'` as a standard member.
12. **Client Timestamp Forgery**: `create /leagues/2497227/forfeits/f4` supplying a backdated client timestamp instead of `request.time`.
