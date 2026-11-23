import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { playTypewriterBellSound, playTypewriterKeySound } from '../../logic/audioEngine';

interface TextTypeProps {
    text: string;
    typingSpeed?: number;
    initialDelay?: number;
    showCursor?: boolean;
    cursorCharacter?: string;
    soundEnabled?: boolean;
    className?: string;
    cursorClassName?: string;
    onComplete?: () => void;
}

interface TypingState {
    source: string;
    count: number;
}

/**
 * React Bits-style TextType component — types text character by character
 * with a glowing blinking cursor, optional typewriter SFX, and completion callback.
 */
export function TextType({
    text,
    typingSpeed = 75,
    initialDelay = 180,
    showCursor = true,
    cursorCharacter = '|',
    soundEnabled = false,
    className = '',
    cursorClassName = '',
    onComplete,
}: TextTypeProps) {
    const [state, setState] = useState<TypingState>({ source: text, count: 0 });
    const onCompleteRef = useRef(onComplete);

    useEffect(() => {
        onCompleteRef.current = onComplete;
    }, [onComplete]);

    useEffect(() => {
        let charCount = 0;
        let intervalId: number | null = null;

        const startTimer = window.setTimeout(() => {
            intervalId = window.setInterval(() => {
                if (charCount >= text.length) {
                    if (intervalId !== null) window.clearInterval(intervalId);
                    if (soundEnabled) playTypewriterBellSound();
                    onCompleteRef.current?.();
                    return;
                }

                if (soundEnabled) {
                    playTypewriterKeySound(text[charCount] === ' ');
                }
                charCount += 1;
                setState({ source: text, count: charCount });
            }, typingSpeed);
        }, initialDelay);

        return () => {
            window.clearTimeout(startTimer);
            if (intervalId !== null) window.clearInterval(intervalId);
        };
    }, [text, typingSpeed, initialDelay, soundEnabled]);

    const visibleCount = state.source === text ? state.count : 0;
    const visibleText = text.slice(0, visibleCount);

    return (
        <span className={`inline-flex items-baseline justify-center ${className}`}>
            <span>{visibleText}</span>
            {showCursor && (
                <motion.span
                    aria-hidden="true"
                    className={`inline-block ml-1 font-light ${cursorClassName}`}
                    animate={{ opacity: [1, 1, 0, 0] }}
                    transition={{
                        duration: 0.85,
                        repeat: Infinity,
                        times: [0, 0.49, 0.5, 1],
                        ease: 'linear',
                    }}
                >
                    {cursorCharacter}
                </motion.span>
            )}
        </span>
    );
}
