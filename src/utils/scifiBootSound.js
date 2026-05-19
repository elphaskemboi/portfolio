let audioContext = null;

function getContext() {
  if (!audioContext) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioContext = new Ctx();
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
  return audioContext;
}

/** Procedural high-tech boot / zoom-open sound */
export async function playSciFiBootSound() {
  const ctx = getContext();
  if (!ctx) return;

  try {
    await ctx.resume();
  } catch {
    return;
  }

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, now);
  master.gain.linearRampToValueAtTime(0.42, now + 0.04);
  master.gain.exponentialRampToValueAtTime(0.001, now + 2.6);
  master.connect(ctx.destination);

  // Deep power-up sweep
  const bass = ctx.createOscillator();
  bass.type = 'sawtooth';
  bass.frequency.setValueAtTime(55, now);
  bass.frequency.exponentialRampToValueAtTime(220, now + 1.6);

  const bassFilter = ctx.createBiquadFilter();
  bassFilter.type = 'lowpass';
  bassFilter.frequency.setValueAtTime(120, now);
  bassFilter.frequency.exponentialRampToValueAtTime(1800, now + 1.8);
  bassFilter.Q.value = 6;

  const bassGain = ctx.createGain();
  bassGain.gain.setValueAtTime(0.22, now);
  bassGain.gain.exponentialRampToValueAtTime(0.01, now + 2.2);

  bass.connect(bassFilter);
  bassFilter.connect(bassGain);
  bassGain.connect(master);
  bass.start(now);
  bass.stop(now + 2.3);

  // Zoom whoosh — noise through opening filter
  const bufferSize = Math.floor(ctx.sampleRate * 2.4);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.setValueAtTime(400, now);
  noiseFilter.frequency.exponentialRampToValueAtTime(4800, now + 1.4);
  noiseFilter.frequency.exponentialRampToValueAtTime(800, now + 2.3);
  noiseFilter.Q.value = 4;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0, now);
  noiseGain.gain.linearRampToValueAtTime(0.28, now + 0.08);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);

  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start(now);
  noise.stop(now + 2.4);

  // Digital chirp sequence
  for (let i = 0; i < 7; i += 1) {
    const t = now + 0.12 + i * 0.16;
    const chirp = ctx.createOscillator();
    chirp.type = 'square';
    chirp.frequency.setValueAtTime(600 + i * 180, t);
    chirp.frequency.exponentialRampToValueAtTime(1400 + i * 260, t + 0.09);

    const chirpGain = ctx.createGain();
    chirpGain.gain.setValueAtTime(0.07, t);
    chirpGain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);

    chirp.connect(chirpGain);
    chirpGain.connect(master);
    chirp.start(t);
    chirp.stop(t + 0.12);
  }

  // Final crystalline ping
  const ping = ctx.createOscillator();
  ping.type = 'sine';
  ping.frequency.setValueAtTime(880, now + 1.7);
  ping.frequency.exponentialRampToValueAtTime(1760, now + 2.1);

  const pingGain = ctx.createGain();
  pingGain.gain.setValueAtTime(0, now + 1.7);
  pingGain.gain.linearRampToValueAtTime(0.12, now + 1.75);
  pingGain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);

  ping.connect(pingGain);
  pingGain.connect(master);
  ping.start(now + 1.7);
  ping.stop(now + 2.5);
}

export function unlockBootAudio() {
  getContext();
}
