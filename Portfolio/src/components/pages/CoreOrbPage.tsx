import { useCallback, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ReactBitsOrb } from '../reactbits/Orb';
import { ShinyText } from '../reactbits/ShinyText';
import { requestFullscreenSafe } from '../../logic/bookNavigation';
import {
    playClickSound,
    playCountCompleteSound,
    playCountTickSound,
    playHoverSound,
} from '../../logic/audioEngine';

type CorePhase = 'idle' | 'counting' | 'fading';

export function CoreOrbPage() {
    const navigate = useNavigate();
    const [phase, setPhase] = useState<CorePhase>('idle');
    const [count, setCount] = useState(0);

    const handleCoreClick = useCallback(() => {
        if (phase !== 'idle') return;
        requestFullscreenSafe();
        playClickSound();
        setPhase('counting');
    }, [phase]);

    // Allow pressing Enter on the main orb page to trigger the exact same activation as clicking
    useEffect(() => {
        if (phase !== 'idle') return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key !== 'Enter' || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
            // Don't hijack Enter while the initial audio prompt modal is open
            if (document.querySelector('[data-audio-modal="open"]')) return;

            const target = e.target as HTMLElement | null;
            if (
                target instanceof HTMLInputElement ||
                target instanceof HTMLTextAreaElement ||
                target instanceof HTMLButtonElement ||
                target instanceof HTMLAnchorElement ||
                target?.isContentEditable
            ) {
                return;
            }

            e.preventDefault();
            handleCoreClick();
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [phase, handleCoreClick]);

    useEffect(() => {
        if (phase !== 'counting') return;

        const target = 66;
        const duration = 1150; // ms to count smoothly from 0 to 66
        let startTime: number | null = null;
        let lastSoundVal = -4;
        let rafId = 0;

        const step = (timestamp: number) => {
            if (startTime === null) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Smooth ease-out cubic so the final ticks to 66 feel crisp and deliberate
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentVal = Math.round(eased * target);
            setCount(currentVal);

            if (currentVal - lastSoundVal >= 4 && currentVal < target) {
                lastSoundVal = currentVal;
                playCountTickSound(currentVal / target);
            }

            if (progress < 1) {
                rafId = requestAnimationFrame(step);
            } else {
                setCount(target);
                playCountCompleteSound();
                // Hold briefly on 66, then fade out and open the second page
                setTimeout(() => {
                    setPhase('fading');
                }, 220);
            }
        };

        rafId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(rafId);
    }, [phase]);

    useEffect(() => {
        if (phase !== 'fading') return;
        const timer = setTimeout(() => {
            navigate('/binary');
        }, 600);
        return () => clearTimeout(timer);
    }, [phase, navigate]);

    const isActive = phase !== 'idle';

    return (
        <motion.div
            className="h-screen w-screen flex items-center justify-center bg-transparent overflow-hidden relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'fading' ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeInOut' }}
        >
            {/* Subtle ambient glow behind the React Bits orb */}
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        'radial-gradient(circle at center, rgba(112, 214, 255, 0.08) 0%, rgba(155, 81, 224, 0.05) 32%, transparent 65%)',
                }}
            />

            <div className="main-orb-wrapper relative z-20">
                {/* Main React Bits Rotating Orb */}
                <motion.div
                    onClick={handleCoreClick}
                    onMouseEnter={() => phase === 'idle' && playHoverSound()}
                    data-cursor="pointer"
                    className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[330px] sm:h-[330px] group"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={
                        phase === 'fading'
                            ? { scale: 1.06, opacity: 0 }
                            : phase === 'counting'
                            ? { scale: 1.03, opacity: 1 }
                            : { scale: 1, opacity: 1 }
                    }
                    whileHover={phase === 'idle' ? { scale: 1.05 } : undefined}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                    {/* React Bits WebGL Luminous Rotating Orb */}
                    <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-auto">
                        <ReactBitsOrb
                            hue={0}
                            hoverIntensity={0.4}
                            rotateOnHover={true}
                            forceHoverState={isActive}
                        />
                    </div>

                    {/* Prominent, Sleek DS + O -> 66 Center Display */}
                    <motion.div
                        className="pointer-events-none relative z-10 flex flex-col items-center justify-center select-none"
                        animate={
                            count === 66
                                ? { scale: [1, 1.08, 1] }
                                : { scale: 1 }
                        }
                        transition={{ duration: 0.25 }}
                    >
                        <div className="flex items-baseline justify-center gap-2.5">
                            <span
                                className="text-4xl sm:text-5xl font-black tracking-[0.14em] bg-gradient-to-b from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent"
                                style={{
                                    filter: 'drop-shadow(0 0 18px rgba(112, 214, 255, 0.55))',
                                }}
                            >
                                DS
                            </span>
                            <span
                                className={`text-4xl sm:text-5xl font-black tabular-nums tracking-tight bg-gradient-to-b from-cyan-200 via-white to-purple-300 bg-clip-text text-transparent ${
                                    phase === 'idle' ? 'text-center' : 'min-w-[2ch] text-left'
                                }`}
                                style={{
                                    filter:
                                        phase === 'counting'
                                            ? 'drop-shadow(0 0 24px rgba(112, 214, 255, 0.9))'
                                            : 'drop-shadow(0 0 16px rgba(168, 85, 247, 0.55))',
                                }}
                            >
                                {phase === 'idle' && count === 0 ? 'O' : count}
                            </span>
                        </div>

                        {/* Sleek minimal glowing underline accent */}
                        <motion.div
                            className="mt-2 h-[2px] rounded-full bg-gradient-to-r from-transparent via-cyan-300 to-transparent"
                            animate={{
                                width: phase === 'counting' ? `${Math.max(24, (count / 66) * 110)}px` : '56px',
                                opacity: phase === 'counting' ? 0.95 : 0.45,
                            }}
                            transition={{ duration: 0.12 }}
                        />
                    </motion.div>
                </motion.div>

                {/* React Bits ShinyText Hint */}
                <motion.div
                    className="mt-2 text-center pointer-events-none"
                    animate={isActive ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                >
                    <ShinyText
                        text="click or press enter ✦"
                        speed={3.5}
                        className="text-[11px] font-bold uppercase tracking-[4px]"
                    />
                </motion.div>

                <motion.button
                    onClick={(e) => {
                        e.stopPropagation();
                        playClickSound();
                        navigate('/kite');
                    }}
                    animate={isActive ? { opacity: 0, y: 12, pointerEvents: 'none' } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 px-5 py-2 border border-white/12 bg-white/[0.03] rounded-full text-white/55 hover:text-cyan-300 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all text-[10px] font-bold tracking-[0.22em] uppercase"
                >
                    Quick Recruiter View · Full Dossier ↗
                </motion.button>
            </div>
        </motion.div>
    );
}
