import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { computeKiteTailFrame } from '../../logic/kitePhysics';

interface KiteColorTheme {
    light: string;
    primary: string;
    mid: string;
    deep: string;
    glow: string;
    glowSoft: string;
    aura: string;
}

const KITE_THEMES: KiteColorTheme[] = [
    {
        // Electric Cyan
        light: '#e0f7ff',
        primary: '#00f2ff',
        mid: '#38bdf8',
        deep: '#0369a1',
        glow: 'rgba(0, 242, 255, 0.85)',
        glowSoft: 'rgba(56, 189, 248, 0.45)',
        aura: 'rgba(0, 242, 255, 0.12)',
    },
    {
        // Neon Violet
        light: '#f3e8ff',
        primary: '#c084fc',
        mid: '#a855f7',
        deep: '#5b21b6',
        glow: 'rgba(192, 132, 252, 0.85)',
        glowSoft: 'rgba(168, 85, 247, 0.45)',
        aura: 'rgba(192, 132, 252, 0.12)',
    },
    {
        // Crimson Rose
        light: '#ffe4e6',
        primary: '#fb7185',
        mid: '#f43f5e',
        deep: '#9f1239',
        glow: 'rgba(251, 113, 133, 0.85)',
        glowSoft: 'rgba(244, 63, 94, 0.45)',
        aura: 'rgba(251, 113, 133, 0.12)',
    },
    {
        // Emerald Mint
        light: '#dcfce7',
        primary: '#4ade80',
        mid: '#10b981',
        deep: '#047857',
        glow: 'rgba(74, 222, 128, 0.85)',
        glowSoft: 'rgba(16, 185, 129, 0.45)',
        aura: 'rgba(74, 222, 128, 0.12)',
    },
    {
        // Solar Amber
        light: '#fef3c7',
        primary: '#fbbf24',
        mid: '#f59e0b',
        deep: '#b45309',
        glow: 'rgba(251, 191, 36, 0.85)',
        glowSoft: 'rgba(245, 158, 11, 0.45)',
        aura: 'rgba(251, 191, 36, 0.12)',
    },
    {
        // Cobalt Blue
        light: '#dbeafe',
        primary: '#60a5fa',
        mid: '#3b82f6',
        deep: '#1d4ed8',
        glow: 'rgba(96, 165, 250, 0.85)',
        glowSoft: 'rgba(59, 130, 246, 0.45)',
        aura: 'rgba(96, 165, 250, 0.12)',
    },
];

export function KiteScrollbar3D() {
    const location = useLocation();
    const trackRef = useRef<HTMLDivElement>(null);
    const [isScrollable, setIsScrollable] = useState(false);
    const [percent, setPercent] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [themeIndex, setThemeIndex] = useState(0);
    const [tailPath, setTailPath] = useState('M 36 0 C 36 14, 26 28, 36 42 C 46 56, 28 68, 36 78');
    const [tailBows, setTailBows] = useState([
        { x: 32, y: 20, rot: -12 },
        { x: 40, y: 44, rot: 14 },
        { x: 33, y: 66, rot: -10 },
    ]);

    const rawProgress = useMotionValue(0);
    const smoothProgress = useSpring(rawProgress, {
        stiffness: 180,
        damping: 26,
        mass: 0.5,
    });

    const tiltTarget = useMotionValue(0);
    const smoothTilt = useSpring(tiltTarget, {
        stiffness: 140,
        damping: 18,
    });

    const velocityRef = useRef(0);
    const lastScrollY = useRef(0);

    // Check whether the current page genuinely needs scrolling (updates on resize, DOM mutations, and route changes)
    useEffect(() => {
        const checkScrollable = () => {
            if (location.pathname === '/' || location.pathname === '/binary') {
                setIsScrollable(false);
                rawProgress.set(0);
                setPercent(0);
                return;
            }
            const diff = document.documentElement.scrollHeight - window.innerHeight;
            // Only show the kite scrollbar when there is meaningful vertical overflow (> 80px)
            const scrollable = diff > 80;
            setIsScrollable(scrollable);
            if (scrollable) {
                const p = Math.min(1, Math.max(0, window.scrollY / diff));
                rawProgress.set(p);
                setPercent(Math.round(p * 100));
            } else {
                rawProgress.set(0);
                setPercent(0);
            }
        };

        checkScrollable();
        const timerA = setTimeout(checkScrollable, 350);
        const timerB = setTimeout(checkScrollable, 650);
        window.addEventListener('resize', checkScrollable);

        const ro = new ResizeObserver(checkScrollable);
        ro.observe(document.documentElement);

        return () => {
            clearTimeout(timerA);
            clearTimeout(timerB);
            window.removeEventListener('resize', checkScrollable);
            ro.disconnect();
        };
    }, [location.pathname, rawProgress]);

    // Track scroll progress & velocity for smooth vertical kite glide + wind banking
    useEffect(() => {
        if (!isScrollable) return;

        let decayTimer: ReturnType<typeof setTimeout>;
        const onScroll = () => {
            const maxScroll = Math.max(
                document.documentElement.scrollHeight - window.innerHeight,
                document.body.scrollHeight - window.innerHeight
            );
            if (maxScroll <= 0) return;

            const currentY =
                window.scrollY ||
                document.documentElement.scrollTop ||
                document.body.scrollTop ||
                0;
            const delta = currentY - lastScrollY.current;
            lastScrollY.current = currentY;

            const p = Math.min(1, Math.max(0, currentY / maxScroll));
            rawProgress.set(p);
            setPercent(Math.round(p * 100));

            // Bank kite subtly into scroll direction
            const clampedTilt = Math.max(-18, Math.min(18, delta * 0.45));
            velocityRef.current = clampedTilt;
            tiltTarget.set(clampedTilt);

            clearTimeout(decayTimer);
            decayTimer = setTimeout(() => {
                velocityRef.current = 0;
                tiltTarget.set(0);
            }, 140);
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        document.addEventListener('scroll', onScroll, { passive: true, capture: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            document.removeEventListener('scroll', onScroll, true);
            clearTimeout(decayTimer);
        };
    }, [isScrollable, rawProgress, tiltTarget]);

    // Flowing React Bits Threads-inspired silk kite tail animation
    useEffect(() => {
        if (!isScrollable) return;

        let rafId = 0;
        const animateTail = (timeMs: number) => {
            const frame = computeKiteTailFrame(timeMs, velocityRef.current);
            setTailPath(frame.path);
            setTailBows(frame.bows);
            rafId = requestAnimationFrame(animateTail);
        };

        rafId = requestAnimationFrame(animateTail);
        return () => cancelAnimationFrame(rafId);
    }, [isScrollable]);

    // Click / drag on track to scroll smoothly
    const scrollToClientY = useCallback((clientY: number) => {
        const track = trackRef.current;
        if (!track) return;
        const rect = track.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo({ top: ratio * maxScroll, behavior: 'auto' });
    }, []);

    useEffect(() => {
        if (!isDragging) return;
        const onMove = (e: MouseEvent) => scrollToClientY(e.clientY);
        const onUp = () => setIsDragging(false);
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
        return () => {
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseup', onUp);
        };
    }, [isDragging, scrollToClientY]);

    // Change the kite's single glowing color theme every 6 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setThemeIndex((prev) => (prev + 1) % KITE_THEMES.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    // Map scroll progress (0..1) to top percentage along the track (0%..100%)
    const kiteTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
    const progressHeight = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

    // Never show the kite scrollbar on the main first page (/) or the 2nd Dual Orbs page (/binary)
    if (location.pathname === '/' || location.pathname === '/binary' || !isScrollable) return null;

    const theme = KITE_THEMES[themeIndex];

    return (
        <div
            className="hidden md:flex fixed right-3 lg:right-6 top-[152px] bottom-[132px] w-16 z-[90] pointer-events-none select-none justify-center"
            aria-label="DS 66 kite scroll navigator"
        >
            {/* Interactive Click / Drag Track */}
            <div
                ref={trackRef}
                data-cursor="grab"
                onMouseDown={(e) => {
                    setIsDragging(true);
                    scrollToClientY(e.clientY);
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative h-full w-14 pointer-events-auto cursor-pointer flex justify-center"
            >
                {/* Luminous Single-Color Theme Thread Rail */}
                <div className="relative w-[2px] h-full rounded-full bg-white/[0.1] overflow-visible">
                    {/* Top anchor star */}
                    <div
                        className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full transition-all duration-1000"
                        style={{
                            backgroundColor: theme.primary,
                            boxShadow: `0 0 10px ${theme.glow}`,
                        }}
                    />

                    {/* Active luminous scroll thread */}
                    <motion.div
                        className="w-full rounded-full transition-colors duration-1000"
                        style={{
                            height: progressHeight,
                            background: `linear-gradient(to bottom, ${theme.light}, ${theme.primary}, ${theme.deep})`,
                            boxShadow: `0 0 14px ${theme.glow}`,
                        }}
                    />

                    {/* Bottom anchor star */}
                    <div
                        className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full transition-all duration-1000"
                        style={{
                            backgroundColor: theme.mid,
                            boxShadow: `0 0 10px ${theme.glowSoft}`,
                        }}
                    />
                </div>

                {/* Floating DS 66 Crystal Kite — single glowing color changing every 6 seconds */}
                <motion.div
                    className="absolute left-1/2 pointer-events-none"
                    style={{
                        top: kiteTop,
                        x: '-50%',
                        y: '-50%',
                    }}
                >
                    <motion.div style={{ rotate: smoothTilt }}>
                        {/* Ambient Wind Hover Float */}
                        <motion.div
                            animate={{
                                y: [-2.5, 2.5, -2.5],
                                rotate: [-2.5, 2.5, -2.5],
                            }}
                            transition={{
                                duration: 3.4,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                            className="relative flex flex-col items-center"
                        >
                            {/* Live Percentage Glass Pill */}
                            <motion.div
                                className="absolute right-[66px] top-[34px] -translate-y-1/2 px-2.5 py-1 rounded-full bg-[#050b1d]/80 backdrop-blur-md flex items-center gap-1.5 whitespace-nowrap transition-colors duration-1000"
                                style={{
                                    border: `1px solid ${theme.glowSoft}`,
                                    boxShadow: `0 0 18px ${theme.aura}`,
                                }}
                                animate={{
                                    opacity: isHovered || isDragging ? 1 : 0.5,
                                    x: isHovered || isDragging ? 0 : 6,
                                    scale: isHovered || isDragging ? 1 : 0.92,
                                }}
                                transition={{ duration: 0.25 }}
                            >
                                <span
                                    className="w-1.5 h-1.5 rounded-full transition-colors duration-1000"
                                    style={{
                                        backgroundColor: theme.primary,
                                        boxShadow: `0 0 8px ${theme.glow}`,
                                    }}
                                />
                                <span
                                    className="font-mono text-[10px] font-bold tracking-[0.2em] tabular-nums transition-colors duration-1000"
                                    style={{ color: theme.light }}
                                >
                                    {percent}%
                                </span>
                            </motion.div>

                            {/* Stylized Glowing DS 66 Kite SVG */}
                            <motion.div
                                animate={{
                                    scale: isHovered || isDragging ? 1.14 : 1,
                                }}
                                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                                className="relative transition-all duration-1000"
                                style={{
                                    filter:
                                        isHovered || isDragging
                                            ? `drop-shadow(0 0 14px ${theme.glow}) drop-shadow(0 0 30px ${theme.glowSoft})`
                                            : `drop-shadow(0 0 10px ${theme.glow}) drop-shadow(0 0 20px ${theme.glowSoft})`,
                                }}
                            >
                                <svg
                                    width="68"
                                    height="88"
                                    viewBox="0 0 68 88"
                                    fill="none"
                                    className="overflow-visible"
                                >
                                    <defs>
                                        {/* Monochrome Shaded Crystal Facets driven by active 6-second theme */}
                                        <linearGradient id="kiteTopLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor={theme.light} stopOpacity="0.95" />
                                            <stop offset="100%" stopColor={theme.primary} stopOpacity="0.7" />
                                        </linearGradient>
                                        <linearGradient id="kiteTopRight" x1="100%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor={theme.primary} stopOpacity="0.88" />
                                            <stop offset="100%" stopColor={theme.mid} stopOpacity="0.62" />
                                        </linearGradient>
                                        <linearGradient id="kiteBotLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor={theme.mid} stopOpacity="0.72" />
                                            <stop offset="100%" stopColor={theme.deep} stopOpacity="0.88" />
                                        </linearGradient>
                                        <linearGradient id="kiteBotRight" x1="100%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor={theme.primary} stopOpacity="0.6" />
                                            <stop offset="100%" stopColor={theme.deep} stopOpacity="0.94" />
                                        </linearGradient>
                                        <linearGradient id="kiteBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#ffffff" />
                                            <stop offset="50%" stopColor={theme.primary} />
                                            <stop offset="100%" stopColor={theme.mid} />
                                        </linearGradient>
                                    </defs>

                                    {/* Outer Halo Aura */}
                                    <polygon
                                        points="34,1 65,33 34,85 3,33"
                                        fill={theme.aura}
                                        stroke={theme.primary}
                                        strokeOpacity="0.45"
                                        strokeWidth="1.2"
                                    />

                                    {/* 4 Crystal Origami Facets */}
                                    <polygon points="34,4 34,33 7,33" fill="url(#kiteTopLeft)" />
                                    <polygon points="34,4 61,33 34,33" fill="url(#kiteTopRight)" />
                                    <polygon points="7,33 34,33 34,82" fill="url(#kiteBotLeft)" />
                                    <polygon points="61,33 34,82 34,33" fill="url(#kiteBotRight)" />

                                    {/* Crisp Luminous Frame & Spar Filaments */}
                                    <polygon
                                        points="34,4 61,33 34,82 7,33"
                                        fill="none"
                                        stroke="url(#kiteBorderGrad)"
                                        strokeWidth="1.8"
                                        strokeLinejoin="round"
                                    />
                                    <line
                                        x1="34"
                                        y1="4"
                                        x2="34"
                                        y2="82"
                                        stroke="rgba(255,255,255,0.45)"
                                        strokeWidth="0.9"
                                    />
                                    <line
                                        x1="7"
                                        y1="33"
                                        x2="61"
                                        y2="33"
                                        stroke="rgba(255,255,255,0.45)"
                                        strokeWidth="0.9"
                                    />

                                    {/* Animated Travelling Star Shimmer Around Kite */}
                                    <motion.polygon
                                        points="34,4 61,33 34,82 7,33"
                                        fill="none"
                                        stroke="#ffffff"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeDasharray="22 168"
                                        animate={{ strokeDashoffset: [0, -190] }}
                                        transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                                    />

                                    {/* Unique High-Contrast Emblem Shield — DS Above & 66 Below */}
                                    <polygon
                                        points="34,11 54,33 34,60 14,33"
                                        fill="rgba(4, 9, 24, 0.92)"
                                        stroke={theme.primary}
                                        strokeWidth="1.4"
                                    />
                                    <polygon
                                        points="34,13.5 51,33 34,57.5 17,33"
                                        fill="none"
                                        stroke={theme.light}
                                        strokeOpacity="0.3"
                                        strokeWidth="0.7"
                                    />

                                    {/* Stylized Center Divider Beam with Micro-Jewels */}
                                    <line
                                        x1="18"
                                        y1="33"
                                        x2="50"
                                        y2="33"
                                        stroke={theme.primary}
                                        strokeOpacity="0.8"
                                        strokeWidth="1.1"
                                    />
                                    <circle cx="18" cy="33" r="1.4" fill="#ffffff" />
                                    <circle cx="50" cy="33" r="1.4" fill="#ffffff" />

                                    {/* Crisp Stylized DS (Above) */}
                                    <text
                                        x="34"
                                        y="29"
                                        textAnchor="middle"
                                        fill="#ffffff"
                                        fontSize="12.5"
                                        fontWeight="900"
                                        fontStyle="italic"
                                        letterSpacing="1.6"
                                        style={{
                                            fontFamily: 'Inter, system-ui, sans-serif',
                                            filter: `drop-shadow(0 0 6px ${theme.glow})`,
                                        }}
                                    >
                                        DS
                                    </text>

                                    {/* Crisp Stylized 66 (Below) */}
                                    <text
                                        x="34"
                                        y="47"
                                        textAnchor="middle"
                                        fill={theme.light}
                                        fontSize="12.5"
                                        fontWeight="900"
                                        letterSpacing="1.8"
                                        style={{
                                            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                                            filter: `drop-shadow(0 0 6px ${theme.glow})`,
                                        }}
                                    >
                                        66
                                    </text>

                                    {/* Corner Sparkle Nodes */}
                                    <circle cx="34" cy="4" r="2.2" fill="#ffffff" />
                                    <circle cx="7" cy="33" r="1.9" fill={theme.light} />
                                    <circle cx="61" cy="33" r="1.9" fill={theme.light} />
                                    <circle cx="34" cy="82" r="2.2" fill={theme.primary} />
                                </svg>
                            </motion.div>

                            {/* Flowing Glowing Silk Tail (positioned absolutely so it doesn't shift kite center upward) */}
                            <svg
                                width="72"
                                height="82"
                                viewBox="0 0 72 82"
                                fill="none"
                                className="absolute top-[80px] left-1/2 -translate-x-1/2 overflow-visible pointer-events-none"
                            >
                                <defs>
                                    <linearGradient id="silkTailGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor={theme.light} stopOpacity="0.95" />
                                        <stop offset="45%" stopColor={theme.primary} stopOpacity="0.82" />
                                        <stop offset="100%" stopColor={theme.deep} stopOpacity="0" />
                                    </linearGradient>
                                </defs>

                                {/* Soft glowing under-ribbon */}
                                <path
                                    d={tailPath}
                                    stroke="url(#silkTailGrad)"
                                    strokeWidth="4.5"
                                    strokeLinecap="round"
                                    opacity="0.28"
                                />
                                {/* Crisp primary silk thread */}
                                <path
                                    d={tailPath}
                                    stroke="url(#silkTailGrad)"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                />

                                {/* Fluttering diamond bows along the tail */}
                                {tailBows.map((bow, i) => (
                                    <g
                                        key={i}
                                        transform={`translate(${bow.x}, ${bow.y}) rotate(${bow.rot})`}
                                        opacity={1 - i * 0.2}
                                    >
                                        <polygon
                                            points="-6,-2.5 0,0 -6,2.5 0,0 6,-2.5 6,2.5"
                                            fill={theme.primary}
                                            opacity="0.92"
                                        />
                                        <circle cx="0" cy="0" r="1.5" fill="#ffffff" />
                                    </g>
                                ))}
                            </svg>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
