import { useRef, useCallback } from 'react';

export function useAudio() {
    const audioCtxRef = useRef<AudioContext | null>(null);
    const oscillatorRef = useRef<OscillatorNode | null>(null);
    const gainNodeRef = useRef<GainNode | null>(null);
    const isMutedRef = useRef(true);

    const initAudio = useCallback(() => {
        if (audioCtxRef.current) return;
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(40, ctx.currentTime);
        gainNode.gain.setValueAtTime(0, ctx.currentTime);
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        oscillator.start();
        audioCtxRef.current = ctx;
        oscillatorRef.current = oscillator;
        gainNodeRef.current = gainNode;
    }, []);

    const playPing = useCallback((freq = 880, vol = 0.02) => {
        if (isMutedRef.current || !audioCtxRef.current) return;
        const ctx = audioCtxRef.current;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.connect(g);
        g.connect(ctx.destination);
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        g.gain.setValueAtTime(vol, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
    }, []);

    const toggleMute = useCallback(() => {
        initAudio();
        isMutedRef.current = !isMutedRef.current;
        if (gainNodeRef.current && audioCtxRef.current) {
            gainNodeRef.current.gain.setTargetAtTime(
                isMutedRef.current ? 0 : 0.05,
                audioCtxRef.current.currentTime,
                0.1
            );
        }
        playPing(660);
        return isMutedRef.current;
    }, [initAudio, playPing]);

    return { initAudio, playPing, toggleMute, isMutedRef };
}
