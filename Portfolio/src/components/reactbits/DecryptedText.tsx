import { useEffect, useState } from 'react';

interface DecryptedTextProps {
    text: string;
    trigger?: boolean;
    speed?: number;
    characters?: string;
    className?: string;
    encryptedClassName?: string;
}

const DEFAULT_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+';

interface DecodeFrame {
    source: string;
    locked: number;
    output: string;
}

/**
 * React Bits-style DecryptedText component:
 * Sequentially decodes scrambled cyber glyphs into readable text whenever
 * `trigger` transitions to true (such as scrolling a milestone into view or clicking).
 */
export function DecryptedText({
    text,
    trigger = true,
    speed = 28,
    characters = DEFAULT_GLYPHS,
    className = '',
    encryptedClassName = 'opacity-65',
}: DecryptedTextProps) {
    const [frame, setFrame] = useState<DecodeFrame>({
        source: text,
        locked: text.length,
        output: text,
    });

    useEffect(() => {
        if (!trigger) return;

        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        let cursor = 0;
        const stepSize = Math.max(0.45, text.length / 18);

        const interval = window.setInterval(() => {
            cursor += stepSize;
            const locked = Math.min(text.length, Math.floor(cursor));

            if (locked >= text.length) {
                setFrame({ source: text, locked: text.length, output: text });
                window.clearInterval(interval);
                return;
            }

            const next = text
                .split('')
                .map((char, idx) => {
                    if (char === ' ' || char === '–' || char === '·' || char === '-') return char;
                    if (idx < locked) return char;
                    return characters[Math.floor(Math.random() * characters.length)];
                })
                .join('');

            setFrame({ source: text, locked, output: next });
        }, speed);

        return () => window.clearInterval(interval);
    }, [text, trigger, speed, characters]);

    const activeOutput = trigger && frame.source === text ? frame.output : text;
    const activeLocked = trigger && frame.source === text ? frame.locked : text.length;

    const lockedPart = activeOutput.slice(0, activeLocked);
    const decodingPart = activeOutput.slice(activeLocked);

    return (
        <span className={`inline-block ${className}`} aria-label={text}>
            <span aria-hidden="true">{lockedPart}</span>
            {decodingPart && (
                <span aria-hidden="true" className={encryptedClassName}>
                    {decodingPart}
                </span>
            )}
        </span>
    );
}
