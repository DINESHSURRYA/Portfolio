import { useState } from 'react';
import { useAudio } from '../../hooks/useAudio';

export function AudioToggle() {
    const { toggleMute } = useAudio();
    const [muted, setMuted] = useState(true);

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        const nowMuted = toggleMute();
        setMuted(nowMuted);
    };

    return (
        <button className="audio-toggle" id="audioToggle" title="Mute/Unmute Atmosphere" onClick={handleClick}>
            <svg viewBox="0 0 24 24" id="audioIcon" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                {muted ? (
                    <>
                        <path d="M11 5L6 9H2v6h4l5 4V5z" />
                        <line x1="23" y1="9" x2="17" y2="15" />
                        <line x1="17" y1="9" x2="23" y2="15" />
                    </>
                ) : (
                    <path d="M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                )}
            </svg>
        </button>
    );
}
