import {
    useEffect,
    useId,
    useMemo,
    useRef,
    useState,
    type CSSProperties,
    type MouseEvent,
} from 'react';
import {
    AnimatePresence,
    motion,
    useMotionValue,
    useSpring,
    useTransform,
} from 'framer-motion';
import {
    ArrowUpRight,
    BrainCircuit,
    Code2,
    Download,
    FileText,
    Flame,
    GraduationCap,
    MapPin,
    Server,
    Sparkles,
    Trophy,
} from 'lucide-react';
import { ShinyText } from '../reactbits/ShinyText';
import { RESUME_URL, SOCIAL_PROFILES } from '../../data/portfolioData';
import { playClickSound, playHoverSound, triggerPing } from '../../logic/audioEngine';

interface ProfileShowcaseProps {
    /** Becomes true once the full-page typing intro finishes (or is dismissed) */
    isRevealed: boolean;
}

interface PillarItem {
    label: string;
    icon: typeof Server;
    color: string;
    bg: string;
    border: string;
    glow: string;
}

interface StatItem {
    indexLabel: string;
    target: number;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    label: string;
    sublabel: string;
    progress: number;
    icon: typeof Code2;
    color: string;
    border: string;
    spotlight: string;
    glow: string;
    barGradient: string;
}

const FULL_NAME = 'Dinesh Surrya G';
const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';

/**
 * Kinetic Holographic Name Effect for "Dinesh Surrya G":
 * - 3D blur-to-crisp per-letter entrance
 * - Continuous flowing prismatic neon sheen wave
 * - Magnetic hover wave (lifts hovered letter + gently ripples neighbors)
 * - Click-to-decode cyber scramble pulse with glowing laser underline
 */
export function HolographicName({ isRevealed }: { isRevealed: boolean }) {
    const [displayText, setDisplayText] = useState(FULL_NAME);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [isScrambling, setIsScrambling] = useState(false);
    const scrambleTimerRef = useRef<number | null>(null);

    const runScrambleWave = () => {
        if (scrambleTimerRef.current) {
            window.clearInterval(scrambleTimerRef.current);
        }
        setIsScrambling(true);
        triggerPing(880, 0.055, 0.35, 'sine');
        window.setTimeout(() => triggerPing(1318.5, 0.045, 0.42, 'sine'), 80);

        let iteration = 0;
        scrambleTimerRef.current = window.setInterval(() => {
            iteration += 0.55;
            const next = FULL_NAME.split('')
                .map((char, idx) => {
                    if (char === ' ') return ' ';
                    if (idx < iteration) return FULL_NAME[idx];
                    return SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
                })
                .join('');

            setDisplayText(next);

            if (iteration >= FULL_NAME.length) {
                if (scrambleTimerRef.current) {
                    window.clearInterval(scrambleTimerRef.current);
                    scrambleTimerRef.current = null;
                }
                setDisplayText(FULL_NAME);
                setIsScrambling(false);
            }
        }, 32);
    };

    useEffect(() => {
        return () => {
            if (scrambleTimerRef.current) {
                window.clearInterval(scrambleTimerRef.current);
            }
        };
    }, []);

    // Group characters into words so mobile wrapping never splits a word in half
    const words = useMemo(() => {
        const result: Array<{ word: string; startIndex: number }> = [];
        let cursor = 0;
        for (const part of displayText.split(' ')) {
            result.push({ word: part, startIndex: cursor });
            cursor += part.length + 1;
        }
        return result;
    }, [displayText]);

    return (
        <div className="relative flex flex-col items-center">
            {/* Soft Neon Backlight Bloom Behind Name */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 -inset-y-2 rounded-full blur-2xl"
                style={{
                    background:
                        'radial-gradient(ellipse at center, rgba(56,189,248,0.28) 0%, rgba(192,132,252,0.18) 50%, transparent 75%)',
                }}
                animate={{
                    opacity: hoveredIndex !== null || isScrambling ? 0.95 : [0.42, 0.72, 0.42],
                    scale: hoveredIndex !== null || isScrambling ? 1.08 : [0.98, 1.04, 0.98],
                }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />

            <h2
                role="button"
                tabIndex={0}
                aria-label={FULL_NAME}
                title="Click for holographic decode shimmer"
                onClick={runScrambleWave}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        runScrambleWave();
                    }
                }}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ perspective: '700px' }}
                className="relative z-10 inline-flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-3.5 text-3xl sm:text-5xl font-black tracking-tight leading-tight cursor-pointer select-none"
            >
                {words.map(({ word, startIndex }) => (
                    <span key={startIndex} className="inline-flex items-baseline whitespace-nowrap">
                        {Array.from(word).map((char, offset) => {
                            const charIdx = startIndex + offset;
                            const dist =
                                hoveredIndex !== null ? Math.abs(charIdx - hoveredIndex) : 99;
                            const isDirect = dist === 0;
                            const isNeighbor = dist === 1;
                            const isFarNeighbor = dist === 2;

                            const hoverY = isDirect ? -7 : isNeighbor ? -3.5 : isFarNeighbor ? -1.5 : 0;
                            const hoverScale = isDirect ? 1.18 : isNeighbor ? 1.07 : 1;

                            return (
                                <motion.span
                                    key={charIdx}
                                    aria-hidden="true"
                                    initial={{ opacity: 0, y: 20, rotateX: -75, filter: 'blur(8px)' }}
                                    animate={
                                        isRevealed
                                            ? {
                                                  opacity: 1,
                                                  y: hoverY,
                                                  scale: hoverScale,
                                                  rotateX: 0,
                                                  filter: 'blur(0px)',
                                              }
                                            : { opacity: 0, y: 20, rotateX: -75, filter: 'blur(8px)' }
                                    }
                                    transition={
                                        hoveredIndex !== null
                                            ? { type: 'spring', stiffness: 420, damping: 18 }
                                            : {
                                                  delay: 0.08 + charIdx * 0.032,
                                                  duration: 0.55,
                                                  ease: [0.16, 1, 0.3, 1],
                                              }
                                    }
                                    onMouseEnter={() => {
                                        setHoveredIndex(charIdx);
                                        playHoverSound();
                                    }}
                                    className={`profile-name-char ${
                                        isDirect || isScrambling ? 'profile-name-char--active' : ''
                                    }`}
                                    style={{
                                        animationDelay: `${charIdx * -0.18}s`,
                                    }}
                                >
                                    {char}
                                </motion.span>
                            );
                        })}
                    </span>
                ))}
            </h2>

            {/* Traveling Holographic Laser Underline Beam */}
            <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={isRevealed ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                transition={{ delay: 0.45, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="profile-name-laser relative mt-2 h-[2px] w-44 sm:w-64 rounded-full overflow-hidden"
                style={{
                    background:
                        'linear-gradient(90deg, transparent, rgba(56,189,248,0.65), rgba(192,132,252,0.75), transparent)',
                    boxShadow: '0 0 14px rgba(56, 189, 248, 0.55)',
                }}
            />
        </div>
    );
}

const ROLE_ROTATION = [
    'Full-Stack Engineer · Java 17 & React 19',
    'AI & ML Systems Builder · VETRI-DQX',
    'Competitive Coder · TCS CodeVita #985',
    'B.E. ECE · Karpagam Institute of Technology',
];

const FOCUS_PILLARS: PillarItem[] = [
    {
        label: 'Java 17 & Spring Boot',
        icon: Server,
        color: '#38bdf8',
        bg: 'rgba(56, 189, 248, 0.11)',
        border: 'rgba(56, 189, 248, 0.34)',
        glow: 'rgba(56, 189, 248, 0.32)',
    },
    {
        label: 'React 19 & TypeScript',
        icon: Code2,
        color: '#c084fc',
        bg: 'rgba(192, 132, 252, 0.11)',
        border: 'rgba(192, 132, 252, 0.34)',
        glow: 'rgba(192, 132, 252, 0.32)',
    },
    {
        label: 'AI & Systems',
        icon: BrainCircuit,
        color: '#fb7185',
        bg: 'rgba(251, 113, 133, 0.11)',
        border: 'rgba(251, 113, 133, 0.34)',
        glow: 'rgba(251, 113, 133, 0.32)',
    },
];

const PROFILE_STATS: StatItem[] = [
    {
        indexLabel: '01',
        target: 700,
        suffix: '+',
        label: 'LeetCode Solved',
        sublabel: 'DSA & Algorithms',
        progress: 88,
        icon: Code2,
        color: '#38bdf8',
        border: 'rgba(56, 189, 248, 0.5)',
        spotlight: 'rgba(56, 189, 248, 0.24)',
        glow: 'rgba(56, 189, 248, 0.22)',
        barGradient: 'linear-gradient(90deg, #38bdf8, #818cf8)',
    },
    {
        indexLabel: '02',
        target: 500,
        suffix: '+',
        label: 'Day Streak',
        sublabel: 'Daily Consistency',
        progress: 94,
        icon: Flame,
        color: '#fbbf24',
        border: 'rgba(251, 191, 36, 0.5)',
        spotlight: 'rgba(251, 191, 36, 0.22)',
        glow: 'rgba(251, 191, 36, 0.2)',
        barGradient: 'linear-gradient(90deg, #fbbf24, #fb7185)',
    },
    {
        indexLabel: '03',
        target: 985,
        prefix: '#',
        label: 'CodeVita Rank',
        sublabel: 'TCS Global S12',
        progress: 92,
        icon: Trophy,
        color: '#c084fc',
        border: 'rgba(192, 132, 252, 0.5)',
        spotlight: 'rgba(192, 132, 252, 0.24)',
        glow: 'rgba(192, 132, 252, 0.22)',
        barGradient: 'linear-gradient(90deg, #c084fc, #f472b6)',
    },
    {
        indexLabel: '04',
        target: 7.9,
        decimals: 1,
        label: 'CGPA · ECE',
        sublabel: 'KIT Coimbatore',
        progress: 79,
        icon: GraduationCap,
        color: '#34d399',
        border: 'rgba(52, 211, 153, 0.5)',
        spotlight: 'rgba(52, 211, 153, 0.22)',
        glow: 'rgba(52, 211, 153, 0.2)',
        barGradient: 'linear-gradient(90deg, #34d399, #38bdf8)',
    },
];

/** Smooth cubic-out animated counter that fires once the profile stage is visible */
function AnimatedMetricValue({
    target,
    decimals = 0,
    prefix = '',
    suffix = '',
    active,
    delayMs = 0,
}: {
    target: number;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    active: boolean;
    delayMs?: number;
}) {
    const [displayVal, setDisplayVal] = useState(0);

    useEffect(() => {
        if (!active) return;
        let rafId = 0;
        let startTime: number | null = null;
        const duration = 1250;

        const timeoutId = window.setTimeout(() => {
            const tick = (now: number) => {
                if (startTime === null) startTime = now;
                const progress = Math.min((now - startTime) / duration, 1);
                // Cubic ease-out for silky deceleration into the final digit
                const eased = 1 - Math.pow(1 - progress, 3);
                setDisplayVal(target * eased);
                if (progress < 1) {
                    rafId = requestAnimationFrame(tick);
                } else {
                    setDisplayVal(target);
                }
            };
            rafId = requestAnimationFrame(tick);
        }, delayMs);

        return () => {
            window.clearTimeout(timeoutId);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [active, target, delayMs]);

    const formatted =
        decimals > 0 ? displayVal.toFixed(decimals) : Math.round(displayVal).toString();

    return (
        <span className="tabular-nums">
            {prefix}
            {formatted}
            {suffix}
        </span>
    );
}

/** Holographic 3D-tilt metric telemetry card with mouse spotlight + animated meter */
function StatTiltCard({
    stat,
    index,
    isRevealed,
}: {
    stat: StatItem;
    index: number;
    isRevealed: boolean;
}) {
    const Icon = stat.icon;
    const cardRef = useRef<HTMLDivElement>(null);

    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [9, -9]), {
        stiffness: 260,
        damping: 22,
    });
    const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-9, 9]), {
        stiffness: 260,
        damping: 22,
    });

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const el = cardRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const localX = e.clientX - rect.left;
        const localY = e.clientY - rect.top;
        el.style.setProperty('--stat-x', `${localX}px`);
        el.style.setProperty('--stat-y', `${localY}px`);
        rawX.set(localX / rect.width - 0.5);
        rawY.set(localY / rect.height - 0.5);
    };

    const handleMouseLeave = () => {
        rawX.set(0);
        rawY.set(0);
    };

    const cardVars = {
        '--stat-border': stat.border,
        '--stat-spotlight': stat.spotlight,
        '--stat-glow': stat.glow,
    } as CSSProperties;

    return (
        <div style={{ perspective: '900px' }} className="w-full">
            <motion.div
                ref={cardRef}
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={
                    isRevealed
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 24, scale: 0.94 }
                }
                transition={{
                    delay: 0.24 + index * 0.08,
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                    ...cardVars,
                    rotateX,
                    rotateY,
                }}
                whileHover={{ y: -6 }}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => playHoverSound()}
                onMouseLeave={handleMouseLeave}
                className="profile-stat-card group p-5 sm:p-6 text-left flex flex-col justify-between min-h-[156px]"
            >
                {/* Top Row: Floating Icon Badge + Tech Index */}
                <div className="relative z-10 flex items-center justify-between mb-3.5">
                    <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                        style={{
                            color: stat.color,
                            background: `${stat.color}18`,
                            borderColor: `${stat.color}45`,
                            boxShadow: `0 0 18px ${stat.color}25`,
                        }}
                    >
                        <Icon className="w-4 h-4" />
                    </div>

                    <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-white/30 group-hover:text-white/65 transition-colors">
                        {stat.indexLabel}
                    </span>
                </div>

                {/* Animated Metric Value & Labels */}
                <div className="relative z-10">
                    <div
                        className="text-3xl sm:text-[34px] font-black tracking-tight leading-none mb-1.5 transition-transform duration-300 group-hover:translate-x-0.5"
                        style={{
                            color: stat.color,
                            textShadow: `0 0 24px ${stat.color}48`,
                        }}
                    >
                        <AnimatedMetricValue
                            target={stat.target}
                            decimals={stat.decimals}
                            prefix={stat.prefix}
                            suffix={stat.suffix}
                            active={isRevealed}
                            delayMs={260 + index * 110}
                        />
                    </div>
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white/85">
                        {stat.label}
                    </div>
                    <div className="text-[10px] font-medium tracking-wide text-white/45 mt-0.5">
                        {stat.sublabel}
                    </div>
                </div>

                {/* Animated Neon Progress Meter */}
                <div className="relative z-10 mt-4 h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                        className="h-full rounded-full"
                        style={{
                            background: stat.barGradient,
                            boxShadow: `0 0 12px ${stat.color}`,
                        }}
                        initial={{ width: '0%' }}
                        animate={isRevealed ? { width: `${stat.progress}%` } : { width: '0%' }}
                        transition={{
                            delay: 0.42 + index * 0.1,
                            duration: 1.05,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                    />
                </div>

                {/* Corner Ambient Glow */}
                <div
                    className="pointer-events-none absolute -bottom-10 -right-10 w-28 h-28 rounded-full blur-2xl opacity-15 group-hover:opacity-45 transition-opacity duration-500"
                    style={{ background: stat.color }}
                />
            </motion.div>
        </div>
    );
}

/**
 * Reusable Interactive Multi-Ring Celestial Avatar Medallion (used on Page 04 & Flight Mode).
 */
export function CelestialAvatarCrest() {
    const orbitPathId = useId();
    const [avatarHovered, setAvatarHovered] = useState(false);
    const [pulseKey, setPulseKey] = useState(0);

    const avatarRef = useRef<HTMLDivElement>(null);
    const avX = useMotionValue(0);
    const avY = useMotionValue(0);
    const avRotateX = useSpring(useTransform(avY, [-0.5, 0.5], [14, -14]), {
        stiffness: 240,
        damping: 20,
    });
    const avRotateY = useSpring(useTransform(avX, [-0.5, 0.5], [-14, 14]), {
        stiffness: 240,
        damping: 20,
    });

    const handleAvatarMove = (e: MouseEvent<HTMLDivElement>) => {
        const el = avatarRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        avX.set((e.clientX - rect.left) / rect.width - 0.5);
        avY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handleAvatarLeave = () => {
        setAvatarHovered(false);
        avX.set(0);
        avY.set(0);
    };

    const handleAvatarPulse = () => {
        setPulseKey((k) => k + 1);
        triggerPing(784, 0.065, 0.48, 'sine');
        window.setTimeout(() => triggerPing(1174.66, 0.045, 0.55, 'sine'), 70);
    };

    return (
        <div
            ref={avatarRef}
            role="button"
            tabIndex={0}
            aria-label="Dinesh Surrya G holographic crest — click for pulse effect"
            onClick={handleAvatarPulse}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleAvatarPulse();
                }
            }}
            onMouseMove={handleAvatarMove}
            onMouseEnter={() => {
                setAvatarHovered(true);
                playHoverSound();
            }}
            onMouseLeave={handleAvatarLeave}
            style={{ perspective: '800px' }}
            className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center cursor-pointer select-none group"
        >
            {/* Ambient Breathing Halo Glow Behind Medallion */}
            <motion.div
                className="pointer-events-none absolute inset-4 rounded-full blur-2xl"
                style={{
                    background:
                        'radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(192,132,252,0.28) 52%, transparent 76%)',
                }}
                animate={{
                    scale: avatarHovered ? [1.06, 1.18, 1.06] : [0.94, 1.06, 0.94],
                    opacity: avatarHovered ? [0.65, 0.9, 0.65] : [0.38, 0.62, 0.38],
                }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Subtle Expanding Sonar Pulse Ring */}
            <motion.div
                className="pointer-events-none absolute inset-7 rounded-full border border-cyan-300/35"
                animate={{
                    scale: [1, 1.55],
                    opacity: [0.55, 0],
                }}
                transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: 'easeOut',
                }}
            />

            {/* Interactive Click Shockwave Burst */}
            <AnimatePresence>
                {pulseKey > 0 && (
                    <motion.div
                        key={pulseKey}
                        className="pointer-events-none absolute inset-8 rounded-full border-2 border-cyan-300 shadow-[0_0_24px_#38bdf8]"
                        initial={{ scale: 0.85, opacity: 0.95 }}
                        animate={{ scale: 2.15, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                    />
                )}
            </AnimatePresence>

            {/* Outer Orbiting Ring with Dual Glowing Satellite Nodes */}
            <motion.div
                className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-cyan-300/25"
                animate={{ rotate: 360 }}
                transition={{
                    duration: avatarHovered ? 9 : 26,
                    repeat: Infinity,
                    ease: 'linear',
                }}
            >
                <span
                    className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-300"
                    style={{ boxShadow: '0 0 12px #38bdf8, 0 0 22px #38bdf8' }}
                />
                <span
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-purple-300"
                    style={{ boxShadow: '0 0 12px #c084fc, 0 0 22px #c084fc' }}
                />
            </motion.div>

            {/* Curved SVG Circular Orbital Text Ring */}
            <motion.svg
                viewBox="0 0 200 200"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-65 group-hover:opacity-100 transition-opacity duration-300"
                animate={{ rotate: -360 }}
                transition={{
                    duration: avatarHovered ? 12 : 30,
                    repeat: Infinity,
                    ease: 'linear',
                }}
            >
                <defs>
                    <path
                        id={orbitPathId}
                        d="M 100, 100 m -82, 0 a 82,82 0 1,1 164,0 a 82,82 0 1,1 -164,0"
                    />
                </defs>
                <text
                    fill="rgba(186, 230, 253, 0.78)"
                    fontSize="7.9"
                    fontWeight="800"
                    letterSpacing="3.25"
                >
                    <textPath
                        href={`#${orbitPathId}`}
                        startOffset="0%"
                        textLength="504"
                        lengthAdjust="spacing"
                    >
                        FULL-STACK ENGINEER • AI SYSTEMS • DS_66 • CODEVITA #985 •
                    </textPath>
                </text>
            </motion.svg>

            {/* 3D Tiltable Portrait Core with Spinning Conic Holographic Rim */}
            <motion.div
                style={{
                    rotateX: avRotateX,
                    rotateY: avRotateY,
                    transformStyle: 'preserve-3d',
                }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[3px] shadow-[0_0_48px_rgba(112,214,255,0.42)]"
            >
                <div className="profile-conic-ring absolute inset-0 rounded-full" />

                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#050b1d] ring-2 ring-[#050b1d]">
                    <img
                        src="/assets/ds.jpeg"
                        alt="Dinesh Surrya G"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
                    />
                    <div
                        className="pointer-events-none absolute inset-0 opacity-45 group-hover:opacity-75 transition-opacity duration-300"
                        style={{
                            background:
                                'linear-gradient(135deg, rgba(255,255,255,0.28) 0%, transparent 45%, rgba(112,214,255,0.16) 100%)',
                        }}
                    />
                </div>

                <span
                    className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#060e24]/95 border border-cyan-300/60 text-[9px] font-black tracking-[0.24em] text-cyan-200 whitespace-nowrap"
                    style={{
                        boxShadow:
                            '0 4px 16px rgba(0, 0, 0, 0.7), 0 0 18px rgba(56, 189, 248, 0.45)',
                    }}
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
                    DS_66
                </span>
            </motion.div>
        </div>
    );
}

/** Reusable Dynamic Crossfading Role Ticker Pill */
export function ProfileRoleTicker() {
    const [roleIdx, setRoleIdx] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setRoleIdx((prev) => (prev + 1) % ROLE_ROTATION.length);
        }, 3100);
        return () => window.clearInterval(timer);
    }, []);

    return (
        <div className="mt-3.5 h-8 flex items-center justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
                <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-300 shadow-[0_0_8px_#38bdf8]" />
                </span>
                <div className="overflow-hidden min-w-[215px] sm:min-w-[290px] text-center">
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={roleIdx}
                            initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="block text-[11px] sm:text-xs font-semibold tracking-wide text-cyan-100/90"
                        >
                            {ROLE_ROTATION[roleIdx]}
                        </motion.span>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

/** Reusable Color-Coded Interactive Specialty Pillars */
export function ProfileFocusPillars({ isRevealed }: { isRevealed: boolean }) {
    return (
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            {FOCUS_PILLARS.map((pillar, i) => {
                const PillarIcon = pillar.icon;
                return (
                    <motion.div
                        key={pillar.label}
                        initial={{ opacity: 0, y: 12, scale: 0.92 }}
                        animate={
                            isRevealed
                                ? { opacity: 1, y: 0, scale: 1 }
                                : { opacity: 0, y: 12, scale: 0.92 }
                        }
                        transition={{
                            delay: 0.16 + i * 0.07,
                            duration: 0.45,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                        whileHover={{
                            y: -3,
                            scale: 1.04,
                            boxShadow: `0 8px 24px ${pillar.glow}`,
                        }}
                        onMouseEnter={() => playHoverSound()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold tracking-wide backdrop-blur-md transition-colors cursor-default"
                        style={{
                            background: pillar.bg,
                            border: `1px solid ${pillar.border}`,
                            color: '#f0f9ff',
                        }}
                    >
                        <PillarIcon
                            className="w-3.5 h-3.5 shrink-0"
                            style={{
                                color: pillar.color,
                                filter: `drop-shadow(0 0 6px ${pillar.color})`,
                            }}
                        />
                        <span>{pillar.label}</span>
                    </motion.div>
                );
            })}
        </div>
    );
}

/** Reusable Holographic 3D-Tilt 4-Metric Telemetry Grid */
export function ProfileTelemetryGrid({ isRevealed }: { isRevealed: boolean }) {
    return (
        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 w-full pt-1">
            {PROFILE_STATS.map((stat, i) => (
                <StatTiltCard
                    key={stat.label}
                    stat={stat}
                    index={i}
                    isRevealed={isRevealed}
                />
            ))}
        </div>
    );
}

export function ProfileShowcase({ isRevealed }: ProfileShowcaseProps) {
    // Deterministic ambient floating stardust motes
    const motes = useMemo(
        () =>
            Array.from({ length: 14 }, (_, i) => ({
                id: i,
                left: `${7 + ((i * 23) % 86)}%`,
                top: `${10 + ((i * 19) % 78)}%`,
                size: i % 3 === 0 ? 3 : 2,
                duration: 5.5 + (i % 5) * 1.4,
                delay: (i % 4) * 0.7,
                color:
                    i % 3 === 0
                        ? 'rgba(112, 214, 255, 0.65)'
                        : i % 3 === 1
                          ? 'rgba(192, 132, 252, 0.55)'
                          : 'rgba(255, 255, 255, 0.45)',
            })),
        []
    );

    // Quick-access top 4 profiles for the compact verification strip
    const featuredProfiles = useMemo(
        () => SOCIAL_PROFILES.filter((p) => ['github', 'linkedin', 'leetcode', 'codeforces'].includes(p.id)),
        []
    );

    return (
        <div className="relative mt-6 sm:mt-8 w-full max-w-4xl mx-auto flex flex-col items-center text-center space-y-6 sm:space-y-8">
            {/* Ambient Floating Stardust Motes */}
            <div className="pointer-events-none absolute -inset-x-8 -inset-y-6 overflow-hidden">
                {motes.map((m) => (
                    <motion.span
                        key={m.id}
                        className="absolute rounded-full will-change-transform"
                        style={{
                            left: m.left,
                            top: m.top,
                            width: m.size,
                            height: m.size,
                            background: m.color,
                            boxShadow: `0 0 10px ${m.color}`,
                        }}
                        animate={{
                            y: [-16, 16, -16],
                            x: [-8, 8, -8],
                            opacity: [0.18, 0.75, 0.18],
                            scale: [0.85, 1.35, 0.85],
                        }}
                        transition={{
                            duration: m.duration,
                            delay: m.delay,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                ))}
            </div>

            {/* ── INTERACTIVE CELESTIAL AVATAR MEDALLION & IDENTITY ── */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 14 }}
                animate={
                    isRevealed
                        ? { opacity: 1, scale: 1, y: 0 }
                        : { opacity: 0, scale: 0.9, y: 14 }
                }
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex flex-col items-center gap-3.5"
            >
                <CelestialAvatarCrest />

                {/* ── PRISMATIC ANIMATED NAME + SHINY MONOGRAM + DYNAMIC ROLE TICKER ── */}
                <div className="pt-1 flex flex-col items-center">
                    <HolographicName isRevealed={isRevealed} />

                    {/* Flanked Shiny DS_66 Callsign */}
                    <div className="mt-2 flex items-center justify-center gap-3">
                        <motion.span
                            initial={{ scaleX: 0 }}
                            animate={isRevealed ? { scaleX: 1 } : { scaleX: 0 }}
                            transition={{ duration: 0.7, delay: 0.25 }}
                            style={{ originX: 1 }}
                            className="h-[1px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-cyan-300/75"
                        />
                        <span className="w-1.5 h-1.5 rotate-45 bg-cyan-300/80 shadow-[0_0_8px_#38bdf8]" />
                        <ShinyText
                            text="DS_66"
                            speed={3}
                            className="font-mono text-xs sm:text-sm font-black tracking-[0.38em] pl-[0.38em]"
                        />
                        <span className="w-1.5 h-1.5 rotate-45 bg-purple-300/80 shadow-[0_0_8px_#c084fc]" />
                        <motion.span
                            initial={{ scaleX: 0 }}
                            animate={isRevealed ? { scaleX: 1 } : { scaleX: 0 }}
                            transition={{ duration: 0.7, delay: 0.25 }}
                            style={{ originX: 0 }}
                            className="h-[1px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-purple-300/75"
                        />
                    </div>

                    <ProfileRoleTicker />
                </div>

                <ProfileFocusPillars isRevealed={isRevealed} />
            </motion.div>

            {/* ── PREMIUM ANIMATED RESUME ACTION BAR ── */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ delay: 0.22, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto"
            >
                <motion.a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClickSound()}
                    onMouseEnter={() => playHoverSound()}
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-sheen-sweep group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl font-extrabold text-sm text-[#050b1d] bg-gradient-to-r from-cyan-300 via-sky-200 to-purple-300 shadow-[0_0_30px_rgba(112,214,255,0.42)] hover:shadow-[0_0_46px_rgba(112,214,255,0.72)] transition-shadow"
                >
                    <FileText size={16} className="transition-transform duration-300 group-hover:-rotate-6" />
                    <span>View Resume CV</span>
                    <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                </motion.a>

                <motion.a
                    href={RESUME_URL}
                    download="Dinesh_Surrya_Resume.pdf"
                    onClick={() => playClickSound()}
                    onMouseEnter={() => playHoverSound()}
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl font-bold text-sm text-white/90 bg-white/[0.06] border border-white/15 hover:bg-cyan-400/12 hover:border-cyan-300/55 hover:shadow-[0_0_30px_rgba(112,214,255,0.22)] backdrop-blur-md transition-all"
                >
                    <Download
                        size={16}
                        className="text-cyan-300 transition-transform duration-300 group-hover:translate-y-0.5"
                    />
                    <span>Download PDF</span>
                </motion.a>
            </motion.div>

            {/* ── COMPACT VERIFIED QUICK-PROFILE & LOCATION DOCK ── */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ delay: 0.28, duration: 0.5 }}
                className="relative z-10 flex flex-wrap items-center justify-center gap-2"
            >
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.08] text-[11px] font-semibold text-white/60">
                    <MapPin size={12} className="text-cyan-300" />
                    Coimbatore · TN
                </span>
                {featuredProfiles.map((profile) => (
                    <motion.a
                        key={profile.id}
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playClickSound()}
                        onMouseEnter={() => playHoverSound()}
                        whileHover={{ y: -2, scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-cyan-300/45 hover:bg-white/[0.09] text-[11px] font-semibold text-white/75 hover:text-white transition-all"
                    >
                        <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{
                                background: profile.accent,
                                boxShadow: `0 0 8px ${profile.accent}`,
                            }}
                        />
                        <span>{profile.label}</span>
                        <ArrowUpRight
                            size={11}
                            className="text-white/35 group-hover:text-cyan-300 transition-colors"
                        />
                    </motion.a>
                ))}
            </motion.div>

            {/* ── HOLOGRAPHIC 3D-TILT ANIMATED 4-METRIC TELEMETRY GRID ── */}
            <ProfileTelemetryGrid isRevealed={isRevealed} />

            {/* Subtle Interactive Hint Footer */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 0.75, duration: 0.6 }}
                className="relative z-10 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/30 pt-1"
            >
                <Sparkles className="w-3 h-3 text-cyan-300/60" />
                <span>Hover cards for 3D telemetry · Click crest for resonance pulse</span>
            </motion.div>
        </div>
    );
}
