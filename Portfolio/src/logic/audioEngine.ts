// Cinematic Web Audio API soundscape & interactive SFX engine (zero external files, instant playback)
let sharedAudioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let ambientGain: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
let sharedMuted = true;

type MuteListener = (muted: boolean) => void;
const listeners = new Set<MuteListener>();

function notifyListeners() {
    listeners.forEach((fn) => fn(sharedMuted));
}

function createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 1.5;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
    }
    return buffer;
}

export function ensureAudioContext() {
    if (!sharedAudioCtx) {
        const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();

        const mGain = ctx.createGain();
        mGain.gain.setValueAtTime(1, ctx.currentTime);
        mGain.connect(ctx.destination);

        // Warm ethereal ambient pad (C3, G3, B3, D4 through a breathing low-pass filter)
        const aGain = ctx.createGain();
        aGain.gain.setValueAtTime(0, ctx.currentTime);

        const padFilter = ctx.createBiquadFilter();
        padFilter.type = 'lowpass';
        padFilter.frequency.setValueAtTime(520, ctx.currentTime);
        padFilter.Q.setValueAtTime(1.2, ctx.currentTime);

        // Slow LFO to make the ambient space pad gently breathe
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.14, ctx.currentTime);
        lfoGain.gain.setValueAtTime(190, ctx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(padFilter.frequency);
        lfo.start();

        const padVoices: Array<{ freq: number; type: OscillatorType; vol: number; detune: number }> = [
            { freq: 130.81, type: 'triangle', vol: 0.34, detune: -4 }, // C3 warm body
            { freq: 196.0, type: 'sine', vol: 0.24, detune: 3 },       // G3 fifth
            { freq: 246.94, type: 'sine', vol: 0.16, detune: -6 },     // B3 maj7 shimmer
            { freq: 293.66, type: 'sine', vol: 0.12, detune: 5 },      // D4 airy 9th
        ];

        padVoices.forEach(({ freq, type, vol, detune }) => {
            const osc = ctx.createOscillator();
            const vGain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            osc.detune.setValueAtTime(detune, ctx.currentTime);
            vGain.gain.setValueAtTime(vol, ctx.currentTime);
            osc.connect(vGain);
            vGain.connect(padFilter);
            osc.start();
        });

        padFilter.connect(aGain);
        aGain.connect(mGain);

        sharedAudioCtx = ctx;
        masterGain = mGain;
        ambientGain = aGain;
        noiseBuffer = createNoiseBuffer(ctx);
    }

    if (sharedAudioCtx.state === 'suspended') {
        sharedAudioCtx.resume().catch(() => { });
    }
}

function canPlaySfx(): boolean {
    if (sharedMuted) return false;
    ensureAudioContext();
    return Boolean(sharedAudioCtx && masterGain);
}

/** Soft crystalline chime tone */
export function triggerPing(freq = 880, vol = 0.08, duration = 0.35, type: OscillatorType = 'sine') {
    if (!canPlaySfx() || !sharedAudioCtx || !masterGain) return;
    const ctx = sharedAudioCtx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
}

/** Subtle glass tick on hover */
export function playHoverSound() {
    if (!canPlaySfx() || !sharedAudioCtx || !masterGain) return;
    const ctx = sharedAudioCtx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(1120, now + 0.065);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.045, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.09);
}

/** Crisp futuristic UI click */
export function playClickSound() {
    if (!canPlaySfx() || !sharedAudioCtx || !masterGain) return;
    const ctx = sharedAudioCtx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.07);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.1, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.16);
}

/** Ascending pitch tick while main orb counts from 0 to 66 */
export function playCountTickSound(progress: number) {
    if (!canPlaySfx() || !sharedAudioCtx || !masterGain) return;
    const freq = 320 + progress * 680;
    triggerPing(freq, 0.055, 0.09, 'triangle');
}

/** Luminous chord bloom when counter hits 66 */
export function playCountCompleteSound() {
    if (!canPlaySfx()) return;
    const notes = [523.25, 659.25, 783.99, 987.77]; // C5 E5 G5 B5
    notes.forEach((n, idx) => {
        setTimeout(() => triggerPing(n, 0.085, 0.85, 'sine'), idx * 45);
    });
}

/** Energy spin-up whoosh when a dual orb spins fast & rolls to center */
export function playOrbRollSound() {
    if (!canPlaySfx() || !sharedAudioCtx || !masterGain || !noiseBuffer) return;
    const ctx = sharedAudioCtx;
    const now = ctx.currentTime;

    // Rising synth turbine sweep
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 1.15);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(350, now);
    filter.frequency.exponentialRampToValueAtTime(1800, now + 1.15);

    oscGain.gain.setValueAtTime(0.001, now);
    oscGain.gain.linearRampToValueAtTime(0.09, now + 0.35);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

    osc.connect(filter);
    filter.connect(oscGain);
    oscGain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 1.22);

    // Airy whoosh noise sweep
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.setValueAtTime(400, now);
    band.frequency.exponentialRampToValueAtTime(2200, now + 1.1);
    band.Q.setValueAtTime(2.0, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(0.075, now + 0.5);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

    src.connect(band);
    band.connect(nGain);
    nGain.connect(masterGain);
    src.start(now);
    src.stop(now + 1.22);
}

/** Deep shockwave burst when orb zooms & disappears */
export function playOrbZoomSound() {
    if (!canPlaySfx() || !sharedAudioCtx || !masterGain) return;
    const ctx = sharedAudioCtx;
    const now = ctx.currentTime;

    // Sub-punch impact drop
    const bass = ctx.createOscillator();
    const bGain = ctx.createGain();
    bass.type = 'sine';
    bass.frequency.setValueAtTime(220, now);
    bass.frequency.exponentialRampToValueAtTime(52, now + 0.55);

    bGain.gain.setValueAtTime(0.001, now);
    bGain.gain.linearRampToValueAtTime(0.22, now + 0.02);
    bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

    bass.connect(bGain);
    bGain.connect(masterGain);
    bass.start(now);
    bass.stop(now + 0.72);

    // Crystalline reveal sparkle
    triggerPing(659.25, 0.075, 0.75, 'sine');
    setTimeout(() => triggerPing(987.77, 0.07, 0.85, 'sine'), 80);
}

/** Airy book page-turn swish + soft chime */
export function playPageTurnSound(direction: 1 | -1 = 1) {
    if (!canPlaySfx() || !sharedAudioCtx || !masterGain || !noiseBuffer) return;
    const ctx = sharedAudioCtx;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.8, now);
    if (direction > 0) {
        filter.frequency.setValueAtTime(650, now);
        filter.frequency.exponentialRampToValueAtTime(2400, now + 0.24);
    } else {
        filter.frequency.setValueAtTime(2100, now);
        filter.frequency.exponentialRampToValueAtTime(600, now + 0.24);
    }

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.085, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    src.connect(filter);
    filter.connect(g);
    g.connect(masterGain);
    src.start(now);
    src.stop(now + 0.3);

    triggerPing(direction > 0 ? 740 : 587, 0.055, 0.22, 'sine');
}

/** Crisp tactile mechanical typewriter keystroke sound */
export function playTypewriterKeySound(isSpace = false) {
    if (!canPlaySfx() || !sharedAudioCtx || !masterGain || !noiseBuffer) return;
    const ctx = sharedAudioCtx;
    const now = ctx.currentTime;

    // Sharp mechanical key click (short noise burst)
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const startOffset = Math.random() * 0.8;

    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.setValueAtTime(
        isSpace ? 1350 + Math.random() * 250 : 2100 + Math.random() * 750,
        now
    );
    band.Q.setValueAtTime(2.4, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(isSpace ? 0.14 : 0.17, now + 0.003);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + (isSpace ? 0.048 : 0.036));

    src.connect(band);
    band.connect(nGain);
    nGain.connect(masterGain);
    src.start(now, startOffset, 0.06);

    // Subtle keycap thock body
    const thock = ctx.createOscillator();
    const tGain = ctx.createGain();
    thock.type = 'triangle';
    thock.frequency.setValueAtTime(isSpace ? 165 : 250 + Math.random() * 55, now);
    thock.frequency.exponentialRampToValueAtTime(isSpace ? 72 : 95, now + 0.032);

    tGain.gain.setValueAtTime(0.001, now);
    tGain.gain.linearRampToValueAtTime(isSpace ? 0.095 : 0.075, now + 0.004);
    tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    thock.connect(tGain);
    tGain.connect(masterGain);
    thock.start(now);
    thock.stop(now + 0.045);
}

/** Soft metallic typewriter bell ding when a line finishes typing */
export function playTypewriterBellSound() {
    if (!canPlaySfx()) return;
    triggerPing(1567.98, 0.06, 0.55, 'sine'); // G6 bell fundamental
    triggerPing(3135.96, 0.025, 0.35, 'sine'); // bright overtone shimmer
}

/** Lush ascending welcome chime when unmuting */
export function playWelcomeChime() {
    if (!canPlaySfx()) return;
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, i) => {
        setTimeout(() => triggerPing(freq, 0.085, 0.7, 'sine'), i * 85);
    });
}

export function setAudioMuted(muted: boolean) {
    if (!muted) {
        ensureAudioContext();
    }
    sharedMuted = muted;

    if (ambientGain && sharedAudioCtx) {
        ambientGain.gain.cancelScheduledValues(sharedAudioCtx.currentTime);
        ambientGain.gain.setTargetAtTime(
            muted ? 0 : 0.14,
            sharedAudioCtx.currentTime,
            0.35
        );
    }

    if (!muted) {
        playWelcomeChime();
    }

    notifyListeners();
    return sharedMuted;
}

export function toggleAudioMuted() {
    return setAudioMuted(!sharedMuted);
}

export function getAudioMuted() {
    return sharedMuted;
}

export function subscribeAudio(listener: MuteListener) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}
