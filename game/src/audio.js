// Procedural Web Audio API soundscape for museum inspection actions.

export function createAudio() {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      ctx = new Ctor();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = 'sine', gainVal = 0.08, delay = 0) {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted: () => muted,
    toggleMute() {
      muted = !muted;
      return muted;
    },
    playFind(streak) {
      const base = 523.25 * (1 + Math.min(streak, 6) * 0.06);
      tone(base, 0.22, 'triangle', 0.09, 0);
      tone(base * 1.5, 0.3, 'sine', 0.07, 0.07);
    },
    playMiss() {
      tone(155, 0.16, 'sawtooth', 0.055, 0);
      tone(118, 0.2, 'triangle', 0.05, 0.05);
    },
    playLoupe() {
      tone(740, 0.07, 'sine', 0.04, 0);
    },
    playRaking() {
      tone(440, 0.38, 'sine', 0.05, 0);
      tone(660, 0.42, 'triangle', 0.045, 0.09);
    },
    playHint() {
      tone(587.33, 0.24, 'sine', 0.07, 0);
      tone(880, 0.28, 'sine', 0.055, 0.08);
    },
    playSolved() {
      tone(523.25, 0.28, 'triangle', 0.08, 0);
      tone(659.25, 0.3, 'triangle', 0.08, 0.1);
      tone(783.99, 0.36, 'triangle', 0.09, 0.2);
      tone(1046.5, 0.52, 'sine', 0.09, 0.3);
    },
  };
}
