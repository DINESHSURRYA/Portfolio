import { useEffect, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { useAudio } from '../../hooks/useAudio';
import { toggleFullscreenSafe } from '../../logic/bookNavigation';

export function AudioToggle() {
    const { toggleMute, isMuted } = useAudio();
    const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement));

    useEffect(() => {
        const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
        document.addEventListener('fullscreenchange', onFsChange);
        return () => document.removeEventListener('fullscreenchange', onFsChange);
    }, []);

    return (
        <>
            <button
                className="audio-toggle"
                id="audioToggle"
                title={isMuted ? 'Unmute Atmosphere' : 'Mute Atmosphere'}
                onClick={(e) => {
                    e.stopPropagation();
                    toggleMute();
                }}
            >
                <svg
                    viewBox="0 0 24 24"
                    id="audioIcon"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    {isMuted ? (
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

            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation();
                    toggleFullscreenSafe();
                }}
                title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                className="fullscreen-toggle"
            >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
        </>
    );
}
