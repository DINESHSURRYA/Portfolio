import {
    useCallback,
    useEffect,
    useId,
    useRef,
    useState,
    type CSSProperties,
} from 'react';
import {
    AnimatePresence,
    motion,
    useInView,
    useScroll,
    useSpring,
    useTransform,
} from 'framer-motion';
import {
    BrainCircuit,
    Cloud,
    GraduationCap,
    MapPin,
    Rocket,
    Sparkles,
    Trophy,
    Zap,
} from 'lucide-react';
import {
    timelineData,
    type TimelineIconKey,
    type TimelineMilestone,
} from '../../data/portfolioData';
import { ClickSpark } from '../reactbits/ClickSpark';
import { DecryptedText } from '../reactbits/DecryptedText';
import { ElectricBorder } from '../reactbits/ElectricBorder';
import { SpotlightCard } from '../reactbits/SpotlightCard';
import { playHoverSound, triggerPing } from '../../logic/audioEngine';

const ERA_ICONS: Record<TimelineIconKey, typeof GraduationCap> = {
    graduation: GraduationCap,
    cloud: Cloud,
    brain: BrainCircuit,
    trophy: Trophy,
    rocket: Rocket,
};

// Soft pentatonic chime pitches for each timeline chapter (C5, D5, E5, G5, A5)
const ERA_FREQUENCIES = [523.25, 587.33, 659.25, 783.99, 880.0];

interface MilestoneRowProps {
    item: TimelineMilestone;
    index: number;
    total: number;
    isActive: boolean;
    isPassed: boolean;
    registerRow: (index: number, el: HTMLDivElement | null) => void;
    onHoverStart: (index: number) => void;
    onHoverEnd: () => void;
    onSelect: (index: number) => void;
}

function JourneyMilestoneRow({
    item,
    index,
    total,
    isActive,
    isPassed,
    registerRow,
    onHoverStart,
    onHoverEnd,
    onSelect,
}: MilestoneRowProps) {
    const outerRef = useRef<HTMLDivElement>(null);
    const [decodeSeed, setDecodeSeed] = useState(0);
    const Icon = ERA_ICONS[item.iconKey] || Sparkles;

    // Scroll-driven appearance: smoothly unfolds from blur + 3D perspective when scrolled into view
    const inView = useInView(outerRef, {
        once: false,
        amount: 0.14,
        margin: '0px 0px -32px 0px',
    });

    // Guarantee the first milestone is visible immediately on load so above-the-fold never flashes blank
    const isVisible = inView || index === 0;
    const isLit = isActive || isPassed;
    const stepCode = String(index + 1).padStart(2, '0');
    const totalCode = String(total).padStart(2, '0');

    const handleRef = useCallback(
        (el: HTMLDivElement | null) => {
            outerRef.current = el;
            registerRow(index, el);
        },
        [index, registerRow]
    );

    const handleMouseEnter = () => {
        onHoverStart(index);
        playHoverSound();
    };

    const handleCardClick = () => {
        setDecodeSeed((s) => s + 1);
        onSelect(index);
        triggerPing(ERA_FREQUENCIES[index % ERA_FREQUENCIES.length], 0.055, 0.42, 'sine');
    };

    return (
        <div
            ref={handleRef}
            data-milestone-index={index}
            className="relative grid grid-cols-1 md:grid-cols-[152px_48px_1fr] items-start gap-y-2 md:gap-x-3 pl-11 md:pl-0"
        >
            {/* ── DESKTOP LEFT COLUMN: LUMINOUS ERA CALLOUT & PHASE COUNTER ── */}
            <motion.div
                initial={{ opacity: 0, x: -24, filter: 'blur(6px)' }}
                animate={
                    isVisible
                        ? {
                              opacity: isActive ? 1 : 0.62,
                              x: 0,
                              filter: 'blur(0px)',
                          }
                        : { opacity: 0, x: -24, filter: 'blur(6px)' }
                }
                transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
                className="hidden md:flex flex-col items-end text-right pt-6 pr-2 select-none"
            >
                <span
                    className="font-mono text-[10px] font-black tracking-[0.26em] uppercase transition-colors duration-300"
                    style={{
                        color: isActive ? item.accent : 'rgba(255, 255, 255, 0.35)',
                        textShadow: isActive ? `0 0 14px ${item.accent}88` : 'none',
                    }}
                >
                    {stepCode} / {totalCode}
                </span>

                <div
                    className="mt-1.5 text-sm font-black tracking-tight transition-all duration-300"
                    style={{
                        color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.72)',
                        textShadow: isActive ? `0 0 22px ${item.accent}70` : 'none',
                    }}
                >
                    <DecryptedText
                        key={`desk-yr-${decodeSeed}`}
                        text={item.year}
                        trigger={isVisible}
                        speed={26}
                    />
                </div>

                {/* Animated active era status underline */}
                <motion.div
                    className="mt-2 h-[2px] rounded-full"
                    animate={{
                        width: isActive ? 54 : 18,
                        opacity: isActive ? 1 : 0.25,
                    }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        background: `linear-gradient(90deg, transparent, ${item.accent})`,
                        boxShadow: isActive ? `0 0 12px ${item.accent}` : 'none',
                    }}
                />

                {isActive && (
                    <motion.span
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-2 inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.22em]"
                        style={{ color: item.accent }}
                    >
                        <span
                            className="w-1.5 h-1.5 rounded-full animate-pulse"
                            style={{
                                background: item.accent,
                                boxShadow: `0 0 8px ${item.accent}`,
                            }}
                        />
                        {item.isCurrent ? 'LIVE NOW' : 'IN FOCUS'}
                    </motion.span>
                )}
            </motion.div>

            {/* ── CENTER TRACK: INTERACTIVE ORBITAL TIMELINE NODE + LASER BRIDGE ── */}
            <div className="absolute left-0 top-6 md:static md:pt-5 flex items-center justify-center z-20">
                <button
                    type="button"
                    aria-label={`Focus milestone ${stepCode}: ${item.title}`}
                    onClick={handleCardClick}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={onHoverEnd}
                    className="relative w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center focus:outline-none group/node"
                >
                    {/* Active Sonar Shockwave Ripples */}
                    <AnimatePresence>
                        {isActive && (
                            <>
                                <motion.span
                                    key="sonar-1"
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 rounded-full border"
                                    style={{ borderColor: item.accent }}
                                    initial={{ scale: 0.9, opacity: 0.85 }}
                                    animate={{ scale: 2.05, opacity: 0 }}
                                    exit={{ opacity: 0 }}
                                    transition={{
                                        duration: 1.9,
                                        repeat: Infinity,
                                        ease: 'easeOut',
                                    }}
                                />
                                <motion.span
                                    key="sonar-2"
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -inset-1.5 rounded-full border border-dashed"
                                    style={{ borderColor: `${item.accent}95` }}
                                    initial={{ opacity: 0, rotate: 0, scale: 0.85 }}
                                    animate={{ opacity: 1, rotate: 360, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.85 }}
                                    transition={{
                                        rotate: {
                                            duration: 9,
                                            repeat: Infinity,
                                            ease: 'linear',
                                        },
                                        opacity: { duration: 0.3 },
                                        scale: { duration: 0.35 },
                                    }}
                                />
                            </>
                        )}
                    </AnimatePresence>

                    {/* Core Luminous Node Medallion */}
                    <motion.span
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={
                            isVisible
                                ? {
                                      scale: isActive ? 1.15 : 1,
                                      opacity: 1,
                                  }
                                : { scale: 0.4, opacity: 0 }
                        }
                        whileHover={{ scale: 1.22 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                        className="relative z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#050b1d] border-2 flex items-center justify-center transition-all duration-300"
                        style={{
                            borderColor: isLit ? item.accent : 'rgba(255, 255, 255, 0.2)',
                            color: isLit ? item.accent : 'rgba(255, 255, 255, 0.45)',
                            boxShadow: isActive
                                ? `0 0 26px ${item.accent}90, inset 0 0 14px ${item.accent}45`
                                : isPassed
                                  ? `0 0 14px ${item.accent}45`
                                  : '0 0 10px rgba(0, 0, 0, 0.6)',
                        }}
                    >
                        <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                    </motion.span>

                    {/* Horizontal Plasma Connector Bridge Shooting into the Active Card */}
                    <motion.span
                        aria-hidden="true"
                        className="pointer-events-none hidden md:block absolute left-full top-1/2 -translate-y-1/2 h-[2px] w-4 origin-left"
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={
                            isVisible
                                ? {
                                      scaleX: 1,
                                      opacity: isActive ? 1 : 0.28,
                                  }
                                : { scaleX: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.48, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            background: `linear-gradient(90deg, ${item.accent}, ${item.accent}22)`,
                            boxShadow: isActive ? `0 0 12px ${item.accent}` : 'none',
                        }}
                    >
                        {isActive && (
                            <motion.span
                                className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white"
                                style={{ boxShadow: `0 0 10px ${item.accent}, 0 0 18px #fff` }}
                                animate={{ left: ['0%', '92%'], opacity: [0, 1, 0] }}
                                transition={{
                                    duration: 1.35,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                            />
                        )}
                    </motion.span>
                </button>
            </div>

            {/* ── RIGHT COLUMN: SCROLL-REVEAL + REACT BITS ELECTRIC BORDER + 3D SPOTLIGHT CARD ── */}
            <div style={{ perspective: '1100px' }} className="w-full">
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 48,
                        x: 18,
                        scale: 0.94,
                        rotateX: 10,
                        filter: 'blur(7px)',
                    }}
                    animate={
                        isVisible
                            ? {
                                  opacity: isActive ? 1 : 0.82,
                                  y: 0,
                                  x: 0,
                                  scale: isActive ? 1.012 : 0.99,
                                  rotateX: 0,
                                  filter: 'blur(0px)',
                              }
                            : {
                                  opacity: 0,
                                  y: 48,
                                  x: 18,
                                  scale: 0.94,
                                  rotateX: 10,
                                  filter: 'blur(7px)',
                              }
                    }
                    transition={{
                        duration: 0.68,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                >
                    <ElectricBorder
                        color={item.accent}
                        active={isActive}
                        speed={1.2}
                        chaos={0.13}
                        thickness={2}
                        borderRadius={24}
                    >
                        <SpotlightCard
                            spotlightColor={item.spotlight}
                            accentColor={item.accent}
                            active={isActive}
                            tiltAmplitude={5.5}
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={onHoverEnd}
                            onClick={handleCardClick}
                            className="p-5 sm:p-7 text-left cursor-pointer"
                            style={
                                {
                                    borderColor: isActive
                                        ? `${item.accent}75`
                                        : 'rgba(255, 255, 255, 0.1)',
                                    boxShadow: isActive
                                        ? `0 24px 64px rgba(0, 0, 0, 0.62), 0 0 46px ${item.accent}2c, inset 0 1px 0 rgba(255, 255, 255, 0.18)`
                                        : '0 14px 36px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                                } as CSSProperties
                            }
                        >
                            {/* Holographic Corner Reticles that Lock On While Active */}
                            <span
                                aria-hidden="true"
                                className="reveal-corner reveal-corner--tl transition-all duration-300"
                                style={{
                                    color: item.accent,
                                    opacity: isActive ? 0.95 : 0.25,
                                    transform: isActive ? 'scale(1)' : 'scale(0.8)',
                                }}
                            />
                            <span
                                aria-hidden="true"
                                className="reveal-corner reveal-corner--br transition-all duration-300"
                                style={{
                                    color: item.accent,
                                    opacity: isActive ? 0.95 : 0.25,
                                    transform: isActive ? 'scale(1)' : 'scale(0.8)',
                                }}
                            />

                            {/* Faint Oversized Phase Watermark Number */}
                            <span
                                aria-hidden="true"
                                className="pointer-events-none select-none absolute -top-2 right-4 font-mono text-6xl sm:text-7xl font-black tracking-tighter transition-all duration-500"
                                style={{
                                    color: isActive ? `${item.accent}1f` : 'rgba(255,255,255,0.035)',
                                    transform: isActive ? 'translateY(0px) scale(1.04)' : 'translateY(6px) scale(1)',
                                }}
                            >
                                {stepCode}
                            </span>

                            {/* Top Metadata Strip: Phase Tag + Mobile Year Pill + Live Telemetry Indicator */}
                            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span
                                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] sm:text-[11px] font-black tracking-[0.2em] uppercase transition-all duration-300"
                                        style={{
                                            color: item.accent,
                                            background: `${item.accent}18`,
                                            borderColor: isActive
                                                ? `${item.accent}70`
                                                : `${item.accent}38`,
                                            boxShadow: isActive
                                                ? `0 0 18px ${item.accent}35`
                                                : 'none',
                                        }}
                                    >
                                        <span
                                            className={`w-1.5 h-1.5 rounded-full ${
                                                isActive || item.isCurrent ? 'animate-pulse' : ''
                                            }`}
                                            style={{
                                                background: item.accent,
                                                boxShadow: `0 0 8px ${item.accent}`,
                                            }}
                                        />
                                        <DecryptedText
                                            key={`badge-${decodeSeed}`}
                                            text={item.year}
                                            trigger={isVisible}
                                            speed={24}
                                        />
                                    </span>

                                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/45 hidden sm:inline">
                                        {item.phase}
                                    </span>
                                </div>

                                {item.isCurrent && (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-400/15 border border-teal-300/45 text-[9px] font-black uppercase tracking-[0.22em] text-teal-200 shadow-[0_0_16px_rgba(45,212,191,0.3)]">
                                        <span className="relative flex h-1.5 w-1.5">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-300 opacity-75" />
                                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-teal-300" />
                                        </span>
                                        Active Era
                                    </span>
                                )}
                            </div>

                            {/* Milestone Title */}
                            <h3
                                className="relative z-10 text-lg sm:text-2xl font-black tracking-tight leading-snug mb-2 transition-colors duration-300"
                                style={{
                                    color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.92)',
                                    textShadow: isActive ? `0 0 24px ${item.accent}40` : 'none',
                                }}
                            >
                                {item.title}
                            </h3>

                            {/* Company / Organization Row */}
                            <div className="relative z-10 flex items-center gap-1.5 text-xs sm:text-[13px] text-white/55 font-medium mb-3.5">
                                <MapPin
                                    size={13}
                                    className="shrink-0 transition-transform duration-300"
                                    style={{ color: item.accent }}
                                />
                                <span>{item.company}</span>
                            </div>

                            {/* Impact / Milestone Highlight Callout Pill */}
                            <div
                                className="relative z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-[11px] sm:text-xs font-bold mb-3.5 transition-all duration-300"
                                style={{
                                    color: '#f0f9ff',
                                    background: isActive
                                        ? `${item.accent}1c`
                                        : 'rgba(255, 255, 255, 0.04)',
                                    borderColor: isActive
                                        ? `${item.accent}55`
                                        : 'rgba(255, 255, 255, 0.1)',
                                    boxShadow: isActive ? `0 0 22px ${item.accent}22` : 'none',
                                }}
                            >
                                <Zap
                                    size={13}
                                    className="shrink-0"
                                    style={{
                                        color: item.accent,
                                        filter: `drop-shadow(0 0 6px ${item.accent})`,
                                    }}
                                />
                                <span>{item.highlight}</span>
                            </div>

                            {/* Narrative Description */}
                            <p className="relative z-10 text-white/70 leading-relaxed text-sm sm:text-[15px] mb-4">
                                {item.description}
                            </p>

                            {/* Glowing Tech / Achievement Chips */}
                            <div className="relative z-10 flex flex-wrap gap-1.5 sm:gap-2 pt-3.5 border-t border-white/[0.08]">
                                {item.tags.map((tag, tIdx) => (
                                    <motion.span
                                        key={tag}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={
                                            isVisible
                                                ? { opacity: 1, y: 0 }
                                                : { opacity: 0, y: 8 }
                                        }
                                        transition={{
                                            delay: 0.12 + tIdx * 0.045,
                                            duration: 0.35,
                                        }}
                                        whileHover={{
                                            y: -2,
                                            scale: 1.05,
                                            borderColor: item.accent,
                                            boxShadow: `0 4px 16px ${item.accent}40`,
                                        }}
                                        onMouseEnter={() => playHoverSound()}
                                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold tracking-wide transition-colors duration-250"
                                        style={{
                                            color: isActive
                                                ? '#ffffff'
                                                : 'rgba(255, 255, 255, 0.72)',
                                            background: isActive
                                                ? `${item.accent}16`
                                                : 'rgba(255, 255, 255, 0.045)',
                                            border: `1px solid ${
                                                isActive
                                                    ? `${item.accent}42`
                                                    : 'rgba(255, 255, 255, 0.09)'
                                            }`,
                                        }}
                                    >
                                        <span
                                            className="w-1.5 h-1.5 rounded-full shrink-0"
                                            style={{
                                                background: item.accent,
                                                boxShadow: `0 0 7px ${item.accent}`,
                                            }}
                                        />
                                        {tag}
                                    </motion.span>
                                ))}
                            </div>

                            {/* Bottom-Right Ambient Neon Bloom */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -bottom-14 -right-12 w-36 h-36 rounded-full blur-3xl transition-opacity duration-500"
                                style={{
                                    background: item.accent,
                                    opacity: isActive ? 0.24 : 0.06,
                                }}
                            />
                        </SpotlightCard>
                    </ElectricBorder>
                </motion.div>
            </div>
        </div>
    );
}

interface JourneyTimelineProps {
    variant?: 'stage' | 'sky';
}

/**
 * Interactive React Bits-Powered Journey Timeline:
 * - Scroll-linked living plasma spine + blazing leading energy comet
 * - Scroll-triggered 3D blur-to-crisp reveal + DecryptedText era decoding
 * - Auto scroll-focus & pointer-hover spotlighting with ElectricBorder,
 *   3D SpotlightCard tilt, GlareHover sheen, orbital sonar nodes & ClickSpark bursts
 */
export function JourneyTimeline({ variant = 'stage' }: JourneyTimelineProps) {
    const uid = useId();
    const spineTrackRef = useRef<HTMLDivElement>(null);
    const rowRefs = useRef<Array<HTMLDivElement | null>>([]);

    const [scrollActiveIndex, setScrollActiveIndex] = useState(0);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const activeIndex = hoveredIndex ?? scrollActiveIndex;
    const activeMilestone = timelineData[activeIndex] || timelineData[0];

    // Smooth scroll-drawn vertical plasma energy beam tied to the timeline container
    const { scrollYProgress } = useScroll({
        target: spineTrackRef,
        offset: ['start 72%', 'end 68%'],
    });
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 135,
        damping: 26,
        mass: 0.35,
    });
    const cometTop = useTransform(smoothProgress, [0, 1], ['2%', '98%']);
    const progressPercent = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

    const registerRow = useCallback((index: number, el: HTMLDivElement | null) => {
        rowRefs.current[index] = el;
    }, []);

    // Track whichever timeline milestone sits closest to the viewport sweet spot while scrolling
    useEffect(() => {
        let rafId = 0;

        const updateActiveFromScroll = () => {
            rafId = 0;
            const targetY = window.innerHeight * 0.45;
            let bestIdx = 0;
            let bestDistance = Number.POSITIVE_INFINITY;

            rowRefs.current.forEach((el, idx) => {
                if (!el) return;
                const rect = el.getBoundingClientRect();
                const centerY = rect.top + rect.height * 0.42;
                const dist = Math.abs(centerY - targetY);
                if (dist < bestDistance) {
                    bestDistance = dist;
                    bestIdx = idx;
                }
            });

            setScrollActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
        };

        const scheduleCheck = () => {
            if (!rafId) {
                rafId = requestAnimationFrame(updateActiveFromScroll);
            }
        };

        updateActiveFromScroll();
        window.addEventListener('scroll', scheduleCheck, { passive: true });
        window.addEventListener('resize', scheduleCheck, { passive: true });

        return () => {
            if (rafId) cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', scheduleCheck);
            window.removeEventListener('resize', scheduleCheck);
        };
    }, []);

    const scrollToMilestone = useCallback((idx: number) => {
        setScrollActiveIndex(idx);
        const target = rowRefs.current[idx];
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        triggerPing(ERA_FREQUENCIES[idx % ERA_FREQUENCIES.length], 0.055, 0.4, 'sine');
    }, []);

    return (
        <div
            className={`w-full max-w-4xl mx-auto ${
                variant === 'stage' ? 'mt-8 sm:mt-10' : 'mt-2'
            }`}
        >
            <ClickSpark
                sparkColor={activeMilestone.accent}
                sparkSize={12}
                sparkRadius={28}
                sparkCount={10}
                duration={440}
            >
                {/* ── INTERACTIVE ERA TELEMETRY NAVIGATOR & LIVE PROGRESS RAIL ── */}
                <div className="mb-8 sm:mb-11">
                    <div className="relative rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md p-2.5 sm:p-3 overflow-hidden">
                        {/* Subtle scroll-linked progress hairline along the bottom edge */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.06]">
                            <motion.div
                                className="h-full rounded-full"
                                style={{
                                    width: progressPercent,
                                    background:
                                        'linear-gradient(90deg, #34d399, #38bdf8, #c084fc, #fbbf24, #2dd4bf)',
                                    boxShadow: `0 0 12px ${activeMilestone.accent}`,
                                }}
                            />
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                            {timelineData.map((m, idx) => {
                                const isTabActive = idx === activeIndex;
                                return (
                                    <button
                                        key={m.year + m.title}
                                        type="button"
                                        onClick={() => scrollToMilestone(idx)}
                                        onMouseEnter={() => {
                                            setHoveredIndex(idx);
                                            playHoverSound();
                                        }}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                        className="relative px-3 py-1.5 rounded-xl text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase transition-colors duration-250 flex items-center gap-1.5"
                                        style={{
                                            color: isTabActive
                                                ? '#ffffff'
                                                : 'rgba(255, 255, 255, 0.55)',
                                        }}
                                    >
                                        {isTabActive && (
                                            <motion.span
                                                layoutId={`journey-nav-pill-${uid}`}
                                                transition={{
                                                    type: 'spring',
                                                    stiffness: 380,
                                                    damping: 30,
                                                }}
                                                className="absolute inset-0 rounded-xl border"
                                                style={{
                                                    background: `${m.accent}22`,
                                                    borderColor: `${m.accent}70`,
                                                    boxShadow: `0 0 20px ${m.accent}38`,
                                                }}
                                            />
                                        )}
                                        <span
                                            className="relative z-10 w-1.5 h-1.5 rounded-full shrink-0"
                                            style={{
                                                background: m.accent,
                                                boxShadow: isTabActive
                                                    ? `0 0 10px ${m.accent}`
                                                    : 'none',
                                                opacity: isTabActive ? 1 : 0.55,
                                            }}
                                        />
                                        <span className="relative z-10 font-mono text-[9px] opacity-65">
                                            {String(idx + 1).padStart(2, '0')}
                                        </span>
                                        <span className="relative z-10">{m.shortYear}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* ── LIVING SCROLL-LINKED TIMELINE SPINE + MILESTONE CARDS ── */}
                <div ref={spineTrackRef} className="relative">
                    {/* Vertical Track Rail (dead-center aligned with mobile & desktop orbital nodes) */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-[18px] sm:left-[22px] md:left-[188px] top-8 bottom-10 w-[3px] -translate-x-1/2 z-10"
                    >
                        {/* Dormant base rail */}
                        <div className="absolute inset-0 rounded-full bg-white/[0.08]" />

                        {/* Living scroll-drawn luminous plasma beam */}
                        <motion.div
                            className="absolute inset-0 rounded-full origin-top"
                            style={{
                                scaleY: smoothProgress,
                                background:
                                    'linear-gradient(180deg, #34d399 0%, #38bdf8 26%, #c084fc 52%, #fbbf24 76%, #2dd4bf 100%)',
                                boxShadow:
                                    '0 0 16px rgba(56, 189, 248, 0.65), 0 0 32px rgba(52, 211, 153, 0.35)',
                            }}
                        />

                        {/* Blazing Energy Comet Orb Riding at Leading Edge of Scroll */}
                        <motion.div
                            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white"
                            style={{
                                top: cometTop,
                                boxShadow: `0 0 12px #ffffff, 0 0 24px ${activeMilestone.accent}, 0 0 42px ${activeMilestone.accent}`,
                            }}
                        >
                            <span
                                className="absolute -inset-2 rounded-full opacity-55 animate-ping"
                                style={{ background: activeMilestone.accent }}
                            />
                        </motion.div>
                    </div>

                    {/* Milestone Rows */}
                    <div className="space-y-8 sm:space-y-12">
                        {timelineData.map((item, idx) => (
                            <JourneyMilestoneRow
                                key={item.year + item.title}
                                item={item}
                                index={idx}
                                total={timelineData.length}
                                isActive={idx === activeIndex}
                                isPassed={idx < activeIndex}
                                registerRow={registerRow}
                                onHoverStart={setHoveredIndex}
                                onHoverEnd={() => setHoveredIndex(null)}
                                onSelect={setScrollActiveIndex}
                            />
                        ))}
                    </div>
                </div>

                {/* Subtle Interactive Footer Cue */}
                <div className="mt-9 sm:mt-11 flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/35">
                    <Sparkles
                        className="w-3 h-3"
                        style={{ color: activeMilestone.accent }}
                    />
                    <span>
                        Scroll to ignite each era · Hover or click any card for electric pulse
                    </span>
                </div>
            </ClickSpark>
        </div>
    );
}
