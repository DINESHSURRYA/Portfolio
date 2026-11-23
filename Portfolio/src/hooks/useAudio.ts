import { useCallback, useEffect, useRef, useState } from 'react';
import {
    ensureAudioContext,
    getAudioMuted,
    playClickSound,
    playCountCompleteSound,
    playCountTickSound,
    playHoverSound,
    playOrbRollSound,
    playOrbZoomSound,
    playPageTurnSound,
    setAudioMuted,
    subscribeAudio,
    toggleAudioMuted,
    triggerPing,
} from '../logic/audioEngine';

export function useAudio() {
    const [isMuted, setIsMutedState] = useState(getAudioMuted());
    const isMutedRef = useRef(getAudioMuted());

    useEffect(() => {
        return subscribeAudio((muted) => {
            isMutedRef.current = muted;
            setIsMutedState(muted);
        });
    }, []);

    const initAudio = useCallback(() => ensureAudioContext(), []);
    const playPing = useCallback((freq = 880, vol = 0.08) => triggerPing(freq, vol), []);
    const setMuted = useCallback((muted: boolean) => setAudioMuted(muted), []);
    const toggleMute = useCallback(() => toggleAudioMuted(), []);

    return {
        initAudio,
        playPing,
        playHover: playHoverSound,
        playClick: playClickSound,
        playCountTick: playCountTickSound,
        playCountComplete: playCountCompleteSound,
        playOrbRoll: playOrbRollSound,
        playOrbZoom: playOrbZoomSound,
        playPageTurn: playPageTurnSound,
        toggleMute,
        setMuted,
        isMuted,
        isMutedRef,
    };
}
