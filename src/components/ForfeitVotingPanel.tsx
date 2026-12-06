import React, { useState } from 'react';
import { BallotOption, ManagerProfile, SpiceLevel } from '../types/fpl';
import { PlusIcon } from './PixelIcons';

interface ForfeitVotingPanelProps {
  gw: number;
  targetManager: ManagerProfile;
  ballots: BallotOption[];
  lockedWinnerId: string | null;
  onVote: (id: string) => void;
  onAddBallot: (title: string, description: string, spice: SpiceLevel) => void;
  onLockWinner: () => void;
  onResetBallot: () => void;
}

const SPICE_STYLES: Record<
  SpiceLevel,
  { border: string; tag: string; bar: string }
> = {
  MILD: {
    border: 'border-electric-blue',
    tag: 'bg-electric-blue text-dark-on-primary border-2 border-pixel-white',
    bar: 'bg-electric-blue',
  },
  SPICY: {
    border: 'border-vibrant-violet',
    tag: 'bg-vibrant-violet text-dark-on-secondary border-2 border-pixel-white',
    bar: 'bg-vibrant-violet',
  },
  BRUTAL: {
    border: 'border-crimson-red',
    tag: 'bg-dark-error-container text-dark-on-error-container border-2 border-crimson-red',
    bar: 'bg-crimson-red',
  },
};

export const ForfeitVotingPanel: React.FC<ForfeitVotingPanelProps> = ({
  gw,
  targetManager,
  ballots,
  lockedWinnerId,
  onVote,
  onAddBallot,
  onLockWinner,
  onResetBallot,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [spice, setSpice] = useState<SpiceLevel>('SPICY');
  const [formError, setFormError] = useState('');

  const lockedWinner = ballots.find((b) => b.id === lockedWinnerId) || null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setFormError('ENTER A FORFEIT TITLE FIRST.');
      return;
    }
    const finalDesc =
      description.trim() ||
      'League-voted penalty to be completed before next GW deadline.';
    onAddBallot(trimmedTitle.toUpperCase(), finalDesc, spice);
    setTitle('');
    setDescription('');
    setSpice('SPICY');
    setFormError('');
    setShowAddForm(false);
  };

  return (
    <section
      role="tabpanel"
      id="panel-voting"
      aria-labelledby="tab-voting"
      tabIndex={0}
      className="flex flex-col gap-px-5 focus:outline-none"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-px-4 border-b-4 border-arcade-gold pb-px-3">
        <div>
          <h2 className="font-headline text-headline-lg text-arcade-gold">
            GW {gw} FORFEIT BALLOT BOX
          </h2>
          <p className="font-body text-body-md text-dark-on-surface-variant">
            Vote on {targetManager.firstName}&apos;s GW {gw} punishment. Highest 8-bit meter wins when locked.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-px-3">
          <button
            type="button"
            onClick={() => {
              setShowAddForm((prev) => !prev);
              setFormError('');
            }}
            aria-expanded={showAddForm}
            disabled={Boolean(lockedWinnerId)}
            className={`inline-flex items-center gap-px-2 bg-vibrant-violet text-dark-on-secondary border-4 border-pixel-white px-px-4 py-px-3 pixel-bevel ${
              lockedWinnerId ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            <PlusIcon className="w-4 h-4 shrink-0" />
            <span className="font-label text-label-lg">ADD FORFEIT</span>
          </button>

          <button
            type="button"
            onClick={onLockWinner}
            disabled={Boolean(lockedWinnerId) || ballots.length === 0}
            className={`bg-arcade-gold text-dark-on-tertiary border-4 border-pixel-white px-px-4 py-px-3 pixel-bevel ${
              lockedWinnerId ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            <span className="font-label text-label-lg">
              {lockedWinnerId ? 'WINNER LOCKED' : 'LOCK WINNER & ASSIGN'}
            </span>
          </button>

          {lockedWinnerId && (
            <button
              type="button"
              onClick={onResetBallot}
              className="bg-cobalt-blue text-pixel-white border-4 border-pixel-white px-px-3 py-px-3 pixel-bevel cursor-pointer"
            >
              <span className="font-label text-label-sm">NEW BALLOT</span>
            </button>
          )}
        </div>
      </div>

      {/* Inline Add Forfeit Drawer */}
      {showAddForm && !lockedWinnerId && (
        <form
          onSubmit={handleSubmit}
          className="bg-cobalt-blue border-4 border-vibrant-violet p-px-4 pixel-shadow-lg"
        >
          <h3 className="font-title text-title-md text-arcade-gold mb-px-3">
            SUBMIT NEW FORFEIT IDEA
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-px-3 items-end">
            <div className="md:col-span-4">
              <label
                htmlFor="new-forfeit-title"
                className="block font-label text-label-sm text-pixel-white mb-px-1"
              >
                FORFEIT TITLE
              </label>
              <input
                id="new-forfeit-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="e.g. ICE BATH CHALLENGE"
                className="w-full bg-dark-surface text-pixel-white border-4 border-electric-blue px-px-3 py-px-2 font-body text-body-md focus:outline-none focus:border-arcade-gold"
              />
            </div>
            <div className="md:col-span-5">
              <label
                htmlFor="new-forfeit-desc"
                className="block font-label text-label-sm text-pixel-white mb-px-1"
              >
                DESCRIPTION
              </label>
              <input
                id="new-forfeit-desc"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short punishment details..."
                className="w-full bg-dark-surface text-pixel-white border-4 border-electric-blue px-px-3 py-px-2 font-body text-body-md focus:outline-none focus:border-arcade-gold"
              />
            </div>
            <div className="md:col-span-2">
              <label
                htmlFor="new-forfeit-spice"
                className="block font-label text-label-sm text-pixel-white mb-px-1"
              >
                SPICE
              </label>
              <select
                id="new-forfeit-spice"
                value={spice}
                onChange={(e) => setSpice(e.target.value as SpiceLevel)}
                className="w-full bg-dark-surface text-pixel-white border-4 border-electric-blue px-px-3 py-px-2 font-body text-body-md focus:outline-none focus:border-arcade-gold"
              >
                <option value="MILD">MILD</option>
                <option value="SPICY">SPICY</option>
                <option value="BRUTAL">BRUTAL</option>
              </select>
            </div>
            <div className="md:col-span-1">
              <button
                type="submit"
                className="w-full bg-arcade-gold text-dark-on-tertiary border-4 border-pixel-white px-px-3 py-px-2 pixel-bevel font-label text-label-sm cursor-pointer"
              >
                ADD
              </button>
            </div>
          </div>
          {formError && (
            <p className="mt-px-2 font-label text-label-sm text-dark-on-error-container">
              {formError}
            </p>
          )}
        </form>
      )}

      {/* Ballot Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px-5 items-stretch">
        {ballots.map((ballot) => {
          const style = SPICE_STYLES[ballot.spice];
          const filledSegments = Math.min(10, ballot.votes);
          const isWinner = lockedWinnerId === ballot.id;

          return (
            <article
              key={ballot.id}
              className={`bg-royal-purple border-4 ${
                isWinner ? 'border-arcade-gold' : style.border
              } p-px-4 pixel-shadow-lg flex flex-col justify-between gap-px-4 h-full`}
            >
              <div>
                <header className="flex items-center justify-between gap-px-2 mb-px-2">
                  <h3 className="font-title text-title-sm text-pixel-white">
                    {ballot.title}
                  </h3>
                  <span
                    className={`${style.tag} px-px-2 py-px-1 font-label text-label-sm shrink-0`}
                  >
                    {ballot.spice}
                  </span>
                </header>
                <p className="font-body text-body-md text-dark-on-surface-variant mb-px-4">
                  {ballot.description}
                </p>
              </div>

              <div className="flex flex-col gap-px-3">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-arcade-gold">
                    {isWinner ? 'WINNER LOCKED' : 'HEALTH METER'}
                  </span>
                  <span className="font-headline text-label-lg text-arcade-gold tabular-nums">
                    {ballot.votes} {ballot.votes === 1 ? 'VOTE' : 'VOTES'}
                  </span>
                </div>

                <div
                  className="grid grid-cols-10 gap-px-1 bg-dark-surface border-2 border-pixel-white p-px-1"
                  aria-label={`${ballot.title} vote meter: ${ballot.votes} votes`}
                >
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-4 ${
                        idx < filledSegments
                          ? style.bar
                          : 'bg-dark-surface-container-low'
                      }`}
                    />
                  ))}
                </div>

                <footer className="pt-px-2">
                  <button
                    type="button"
                    onClick={() => onVote(ballot.id)}
                    disabled={Boolean(lockedWinnerId)}
                    className={`w-full border-4 border-pixel-white px-px-3 py-px-2 pixel-bevel font-label text-label-lg ${
                      lockedWinnerId
                        ? 'bg-cobalt-blue text-dark-on-surface-variant opacity-60 cursor-not-allowed'
                        : 'bg-electric-blue text-dark-on-primary cursor-pointer'
                    }`}
                  >
                    <span>{isWinner ? 'ASSIGNED ★' : '+1 VOTE'}</span>
                  </button>
                </footer>
              </div>
            </article>
          );
        })}
      </div>

      {lockedWinner && (
        <div
          role="status"
          className="bg-arcade-gold text-dark-on-tertiary border-4 border-pixel-white p-px-4 pixel-shadow-lg font-label text-label-lg text-center"
        >
          LOCKED: &ldquo;{lockedWinner.title}&rdquo; ({lockedWinner.votes} VOTES) ASSIGNED TO{' '}
          {targetManager.fullName.toUpperCase()}! ADDED TO HALL OF SHAME.
        </div>
      )}
    </section>
  );
};
