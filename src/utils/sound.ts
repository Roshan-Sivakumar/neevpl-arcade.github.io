// Lightweight 8-bit chiptune sound effects using the browser Web Audio API

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  volume = 0.05,
  delay = 0,
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.01);
}

export const arcadeSound = {
  tabSwitch(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 0.05, 'square', 0.04, 0);
    playTone(659.25, 0.06, 'square', 0.04, 0.04);
  },
  vote(enabled: boolean) {
    if (!enabled) return;
    playTone(587.33, 0.05, 'square', 0.04, 0);
    playTone(880, 0.08, 'square', 0.04, 0.05);
  },
  complete(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 0.06, 'square', 0.04, 0);
    playTone(659.25, 0.06, 'square', 0.04, 0.06);
    playTone(783.99, 0.1, 'square', 0.04, 0.12);
  },
  lockWinner(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 0.07, 'square', 0.05, 0);
    playTone(659.25, 0.07, 'square', 0.05, 0.07);
    playTone(783.99, 0.07, 'square', 0.05, 0.14);
    playTone(1046.5, 0.18, 'square', 0.05, 0.21);
  },
  click(enabled: boolean) {
    if (!enabled) return;
    playTone(440, 0.04, 'square', 0.035, 0);
  },
};
