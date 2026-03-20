import { useEffect, useRef } from 'react';
import { guidancePhrases } from '../../data/portfolioData';

interface GuidanceBarProps {
    visible: boolean;
}

export function GuidanceBar({ visible }: GuidanceBarProps) {
    const textRef = useRef<HTMLDivElement>(null);
    const phraseIdx = useRef(0);

    useEffect(() => {
        if (!visible) return;
        const interval = setInterval(() => {
            if (!textRef.current) return;
            textRef.current.style.opacity = '0';
            setTimeout(() => {
                phraseIdx.current = (phraseIdx.current + 1) % guidancePhrases.length;
                if (textRef.current) {
                    textRef.current.innerText = guidancePhrases[phraseIdx.current];
                    textRef.current.style.opacity = '1';
                }
            }, 500);
        }, 4000);
        return () => clearInterval(interval);
    }, [visible]);

    return (
        <div
            className="guidance-wrapper"
            id="guidanceWrapper"
            style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.5s ease' }}
        >
            <div className="assistant-orb" />
            <div ref={textRef} className="guidance-text" id="guidanceText">
                {guidancePhrases[0]}
            </div>
        </div>
    );
}
