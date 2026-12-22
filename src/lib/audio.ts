/** Memo's voice: short synthesized chirps, so there are no recordings or rights involved. */
let context: AudioContext | null = null;

function audio() {
  context ??= new AudioContext();
  if (context.state === "suspended") void context.resume();
  return context;
}

function tone(from: number, to: number, at: number, length: number, volume = 0.14) {
  const ac = audio();
  const start = ac.currentTime + at;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + length * 0.8);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(start);
  osc.stop(start + length + 0.03);
}

const CHIRPS = {
  listen: () => tone(620, 760, 0, 0.16, 0.05),
  happy: () => {
    tone(660, 990, 0, 0.12);
    tone(880, 1320, 0.12, 0.12);
    tone(990, 1660, 0.24, 0.24);
  },
  doubt: () => {
    tone(560, 520, 0, 0.13);
    tone(600, 1010, 0.13, 0.27);
  },
  worry: () => {
    tone(620, 470, 0, 0.2);
    tone(440, 300, 0.19, 0.32);
  },
};

export type Chirp = keyof typeof CHIRPS;

export function chirp(name: Chirp) {
  try {
    CHIRPS[name]();
  } catch {
    // Sound is an extra: every chirp also has a visible gesture.
  }
}

/** Follows the microphone's volume (0 to 1) until the returned function is called. */
export function followVolume(onLevel: (level: number) => void): () => void {
  let live = true;
  let frame = 0;
  let stream: MediaStream | undefined;
  const stop = () => {
    live = false;
    cancelAnimationFrame(frame);
    stream?.getTracks().forEach((track) => track.stop());
    onLevel(0);
  };
  navigator.mediaDevices
    ?.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
    .then((opened) => {
      stream = opened;
      if (!live) return stop();
      const ac = audio();
      const analyser = ac.createAnalyser();
      const samples = new Float32Array((analyser.fftSize = 1024));
      ac.createMediaStreamSource(opened).connect(analyser);
      const read = () => {
        analyser.getFloatTimeDomainData(samples);
        const energy = samples.reduce((sum, value) => sum + value * value, 0) / samples.length;
        onLevel(Math.min(1, Math.max(0, Math.sqrt(energy) * 9 - 0.05)));
        frame = requestAnimationFrame(read);
      };
      read();
    })
    .catch(() => {
      // Without the meter Memo still listens; only the body stops following the volume.
    });
  return stop;
}
