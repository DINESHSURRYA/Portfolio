import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef, useMemo } from 'react';
import {
    ArrowRight,
    Award,
    BadgeCheck,
    Cpu,
    Download,
    EyeOff,
    FileText,
    Github,
    GraduationCap,
    Mail,
    MapPin,
    Phone,
    RotateCcw,
    ShieldCheck,
    Sparkles,
    Trophy,
} from 'lucide-react';
import { OrbEmblem } from '../reactbits/OrbEmblem';
import { GITHUB_REPOS_URL, RESUME_URL } from '../../data/portfolioData';
import {
    playClickSound,
    playHoverSound,
    playOrbRollSound,
    playOrbZoomSound,
} from '../../logic/audioEngine';
import {
    ORB_CONFIG,
    type OrbPhase,
    type OrbSide,
    generateDualOrbParticles,
    getDualOrbSpinAnimate,
    getDualOrbWrapperAnimate,
} from '../../logic/dualOrbConfig';

export function DualOrbPage() {
    const navigate = useNavigate();
    const [phase, setPhase] = useState<OrbPhase>('idle');
    const [selectedOrb, setSelectedOrb] = useState<OrbSide | null>(null);
    const [hoveredOrb, setHoveredOrb] = useState<OrbSide | null>(null);
    const [msgIndex, setMsgIndex] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);

    const particles = useMemo(() => generateDualOrbParticles(20), []);

    useEffect(() => {
        if (!hoveredOrb || phase !== 'idle') return;
        const interval = setInterval(() => {
            setMsgIndex((prev) => (prev + 1) % ORB_CONFIG[hoveredOrb].hoverMessages.length);
        }, 2500);
        return () => clearInterval(interval);
    }, [hoveredOrb, phase]);

    const handleOrbClick = (side: OrbSide) => {
        if (phase !== 'idle') return;
        setHoveredOrb(null);
        setMsgIndex(0);
        setSelectedOrb(side);
        playOrbRollSound();
        setPhase('roll');
    };

    useEffect(() => {
        if (phase === 'roll') {
            const timer = setTimeout(() => {
                playOrbZoomSound();
                setPhase('zoom');
            }, 720);
            return () => clearTimeout(timer);
        }
        if (phase === 'zoom') {
            const timer = setTimeout(() => setPhase('reveal'), 430);
            return () => clearTimeout(timer);
        }
    }, [phase]);

    const getWrapperAnimate = (side: OrbSide) => getDualOrbWrapperAnimate(side, phase, selectedOrb);
    const getOrbSpinAnimate = (side: OrbSide) => getDualOrbSpinAnimate(side, phase, selectedOrb);

    return (
        <motion.div
            ref={containerRef}
            className="fixed inset-0 w-screen h-screen bg-transparent overflow-hidden flex items-center justify-center z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Center Neon Glowing DS_66 Logo — dead-center between the 2 orbs */}
            <motion.div
                className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-[5]"
                animate={{
                    opacity: phase === 'idle' ? 1 : 0,
                    scale: phase === 'idle' ? 1 : 0.9,
                }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
            >
                <div className="dual-orb-center-neon">DS_66</div>
            </motion.div>

            {/* Cinematic Background - Energy Field */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                        phase !== 'idle' ? 'opacity-25' : 'opacity-0'
                    }`}
                    style={{
                        background:
                            'radial-gradient(circle at center, rgba(59, 130, 246, 0.14) 0%, transparent 65%)',
                    }}
                />
                <motion.div
                    className="absolute inset-0 opacity-20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
                    style={{
                        background:
                            'radial-gradient(circle at center, rgba(112, 214, 255, 0.05) 0%, transparent 70%)',
                    }}
                />

                {/* Parallax Particles */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {particles.map((p) => (
                        <motion.div
                            key={p.id}
                            className="absolute w-1 h-1 bg-white/20 rounded-full"
                            style={{ left: p.left, top: p.top }}
                            animate={{
                                y: [-20, 20],
                                opacity: [0.2, 0.5, 0.2],
                                scale: [1, 1.5, 1],
                            }}
                            transition={{
                                duration: p.duration,
                                repeat: Infinity,
                                repeatType: 'reverse',
                                ease: 'easeInOut',
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Roll Trail (visible while orb rolls to center) */}
            <AnimatePresence>
                {phase === 'roll' && selectedOrb && (
                    <motion.div
                        className="absolute inset-0 z-10 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <svg className="w-full h-full">
                            <motion.line
                                x1={selectedOrb === 'left' ? '25%' : '75%'}
                                y1="50%"
                                x2="50%"
                                y2="50%"
                                stroke={ORB_CONFIG[selectedOrb].activeColor}
                                strokeWidth="2"
                                strokeDasharray="8 14"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 0.45 }}
                                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                            />
                        </svg>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* GPU-Composited Dimensional Portal Pulse (smooth 60fps singularity burst) */}
            <AnimatePresence>
                {phase === 'zoom' && selectedOrb && (
                    <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center overflow-hidden">
                        {/* Soft Radial Light Flash */}
                        <motion.div
                            className="absolute w-[340px] h-[340px] rounded-full will-change-transform"
                            style={{
                                background:
                                    selectedOrb === 'left'
                                        ? 'radial-gradient(circle, rgba(165,243,252,0.55) 0%, rgba(56,189,248,0.2) 45%, transparent 72%)'
                                        : 'radial-gradient(circle, rgba(245,208,254,0.55) 0%, rgba(192,132,252,0.22) 45%, transparent 72%)',
                            }}
                            initial={{ scale: 0.25, opacity: 0.9 }}
                            animate={{ scale: 2.2, opacity: 0 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        />
                        {/* Crisp Outer Portal Ring */}
                        <motion.div
                            className="absolute w-[220px] h-[220px] rounded-full border-2 will-change-transform"
                            style={{ borderColor: ORB_CONFIG[selectedOrb].activeColor }}
                            initial={{ scale: 0.4, opacity: 0.9 }}
                            animate={{ scale: 3.1, opacity: 0 }}
                            transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
                        />
                        {/* Crisp Inner Echo Ring */}
                        <motion.div
                            className="absolute w-[160px] h-[160px] rounded-full border will-change-transform"
                            style={{ borderColor: '#ffffff' }}
                            initial={{ scale: 0.2, opacity: 0.75 }}
                            animate={{ scale: 2.3, opacity: 0 }}
                            transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                        />
                    </div>
                )}
            </AnimatePresence>

            {/* TWO KOI FISH ORBS */}
            {(['left', 'right'] as OrbSide[]).map((side) => {
                const isSelected = selectedOrb === side;
                const isSpinningFast = isSelected && (phase === 'roll' || phase === 'zoom');

                return (
                    <motion.div
                        key={side}
                        className={`absolute z-20 flex flex-col items-center group ${
                            phase === 'idle' ? 'cursor-none pointer-events-auto' : 'pointer-events-none'
                        }`}
                        initial={{
                            x: side === 'left' ? '-30vw' : '30vw',
                            y: 0,
                            opacity: 0,
                            scale: 0.8,
                        }}
                        animate={getWrapperAnimate(side)}
                        onClick={() => handleOrbClick(side)}
                        onMouseEnter={() => {
                            if (phase === 'idle') {
                                setMsgIndex(0);
                                setHoveredOrb(side);
                                playHoverSound();
                            }
                        }}
                        onMouseLeave={() => {
                            setHoveredOrb(null);
                            setMsgIndex(0);
                        }}
                    >
                        {/* Holographic Hover Text — stays upright, never rotates */}
                        <AnimatePresence>
                            {hoveredOrb === side && phase === 'idle' && (
                                <motion.div
                                    className="absolute -top-28 w-[300px] text-center pointer-events-none"
                                    initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
                                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                    exit={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <motion.div
                                        className="relative"
                                        animate={{ x: [-1, 1, -1] }}
                                        transition={{ repeat: Infinity, duration: 0.1 }}
                                    >
                                        <span
                                            className={`text-2xl font-black tracking-tighter uppercase italic ${
                                                side === 'left'
                                                    ? 'text-cyan-400 drop-shadow-[0_0_10px_#22d3ee]'
                                                    : 'text-purple-400 drop-shadow-[0_0_10px_#c084fc]'
                                            } holographic-flicker`}
                                        >
                                            {ORB_CONFIG[side].hoverMessages[msgIndex]}
                                        </span>

                                        <motion.div
                                            className="h-[1px] bg-white/20 mt-2 mx-auto"
                                            initial={{ width: 0 }}
                                            animate={{ width: '60%' }}
                                        />
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Stylized 3D Celestial Crystal Orb Shell carrying the Rotating Emblem */}
                        <div className="relative flex items-center justify-center">
                            {/* Outer Precision Celestial Halo Ring */}
                            <motion.div
                                className={`pointer-events-none absolute -inset-3 rounded-full border border-dashed ${
                                    side === 'left'
                                        ? 'border-cyan-300/30 shadow-[0_0_24px_rgba(56,189,248,0.16)]'
                                        : 'border-purple-300/30 shadow-[0_0_24px_rgba(192,132,252,0.18)]'
                                }`}
                                animate={{ rotate: side === 'left' ? -360 : 360 }}
                                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                            />

                            {/* Ambient Radial Aura Behind Sphere */}
                            <div
                                className="pointer-events-none absolute -inset-5 rounded-full blur-2xl opacity-45 group-hover:opacity-80 transition-opacity duration-500"
                                style={{
                                    background:
                                        side === 'left'
                                            ? 'radial-gradient(circle, rgba(0, 242, 255, 0.34) 0%, rgba(59, 130, 246, 0.14) 55%, transparent 75%)'
                                            : 'radial-gradient(circle, rgba(192, 132, 252, 0.36) 0%, rgba(244, 114, 182, 0.14) 55%, transparent 75%)',
                                }}
                            />

                            {/* Stationary 3D Crystal Dome Sphere */}
                            <motion.div
                                className={`split-orb ${
                                    side === 'left' ? 'split-orb--left' : 'split-orb--right'
                                } relative overflow-hidden`}
                                style={
                                    isSpinningFast
                                        ? {
                                              borderColor: ORB_CONFIG[side].activeColor,
                                              boxShadow: `0 0 110px ${ORB_CONFIG[side].activeColor}, inset 0 0 45px ${ORB_CONFIG[side].activeColor}`,
                                          }
                                        : undefined
                                }
                                whileHover={
                                    phase === 'idle'
                                        ? {
                                              scale: 1.07,
                                              boxShadow:
                                                  side === 'left'
                                                      ? 'inset 0 2px 18px rgba(224,247,255,0.38), inset 0 -22px 44px rgba(2,6,23,0.9), inset 0 0 46px rgba(0,242,255,0.35), 0 0 75px rgba(56,189,248,0.65)'
                                                      : 'inset 0 2px 18px rgba(250,232,255,0.38), inset 0 -22px 44px rgba(8,3,24,0.92), inset 0 0 46px rgba(192,132,252,0.38), 0 0 75px rgba(244,114,182,0.65)',
                                          }
                                        : undefined
                                }
                            >
                                {/* Rotating Luminous Geometric Emblem Core (Design Unchanged) */}
                                <motion.div
                                    className="image-container p-3 relative z-[2]"
                                    animate={getOrbSpinAnimate(side)}
                                >
                                    <OrbEmblem
                                        variant={side === 'left' ? 'visual' : 'logic'}
                                        active={isSpinningFast}
                                    />
                                </motion.div>

                                {/* Energy Pulse while rolling fast */}
                                <AnimatePresence>
                                    {isSpinningFast && (
                                        <motion.div
                                            className="absolute inset-0 bg-white pointer-events-none z-[5]"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: [0, 0.22, 0] }}
                                            transition={{ repeat: Infinity, duration: 0.35 }}
                                        />
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </div>

                        {/* Clue Below Each Orb — hints at what lies inside without spoiling the hover reveal */}
                        <AnimatePresence>
                            {phase === 'idle' && (
                                <motion.div
                                    className="mt-6 text-center pointer-events-none flex flex-col items-center"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 8 }}
                                    transition={{ duration: 0.35 }}
                                >
                                    <h3 className="text-white/85 font-bold tracking-[0.22em] uppercase text-xs">
                                        {ORB_CONFIG[side].label}
                                    </h3>
                                    <p
                                        className={`mt-1.5 text-[10px] tracking-[0.18em] uppercase font-medium transition-colors duration-300 ${
                                            side === 'left'
                                                ? 'text-cyan-300/55 group-hover:text-cyan-200/90'
                                                : 'text-purple-300/55 group-hover:text-purple-200/90'
                                        }`}
                                    >
                                        {ORB_CONFIG[side].clue}
                                    </p>
                                    <div
                                        className={`h-[1px] w-10 mx-auto mt-2 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ${
                                            side === 'left' ? 'bg-cyan-300/50' : 'bg-purple-300/50'
                                        }`}
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                );
            })}

            {/* AI Persona Guidance Layer */}
            <AnimatePresence>
                {hoveredOrb && phase === 'idle' && (
                    <motion.div
                        className="absolute bottom-12 z-30 flex flex-col items-center gap-2 pointer-events-none"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                    >
                        <div className="flex items-center gap-3">
                            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-white/20" />
                            <span className="text-[10px] uppercase tracking-[6px] text-white/40 font-bold">
                                {hoveredOrb === 'left'
                                    ? 'Discovery Sequence Available'
                                    : 'Identity Core Detected'}
                            </span>
                            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-white/20" />
                        </div>
                        <p className="text-white/20 text-[9px] uppercase tracking-[4px]">
                            {hoveredOrb === 'left' ? 'Explore the unknown...' : 'Reveal the creator.'}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Stylized Holographic Reveal Dialog UI — unfolds cleanly at 60fps */}
            <AnimatePresence>
                {phase === 'reveal' && selectedOrb && (
                    <motion.div
                        className="relative z-40 w-full max-w-2xl px-4 sm:px-6 max-h-[84vh] overflow-y-auto custom-scrollbar py-2 will-change-transform"
                        initial={{ opacity: 0, y: 20, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 14, scale: 0.94 }}
                        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div
                            className={`reveal-dialog-frame ${
                                selectedOrb === 'left'
                                    ? 'reveal-dialog-frame--left'
                                    : 'reveal-dialog-frame--right'
                            }`}
                        >
                            <div className="reveal-dialog-card !p-5 sm:!p-8">
                                {/* Precision Corner HUD Reticles */}
                                <div
                                    className={
                                        selectedOrb === 'left'
                                            ? 'text-cyan-300/60'
                                            : 'text-purple-300/60'
                                    }
                                >
                                    <span className="reveal-corner reveal-corner--tl" />
                                    <span className="reveal-corner reveal-corner--tr" />
                                    <span className="reveal-corner reveal-corner--bl" />
                                    <span className="reveal-corner reveal-corner--br" />
                                </div>

                                {/* Ambient Top Aura Glow */}
                                <div
                                    className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-44 rounded-full blur-3xl opacity-30"
                                    style={{
                                        background:
                                            selectedOrb === 'left'
                                                ? 'radial-gradient(circle, rgba(112,214,255,0.9), rgba(59,130,246,0.4), transparent 70%)'
                                                : 'radial-gradient(circle, rgba(244,114,182,0.85), rgba(168,85,247,0.5), transparent 70%)',
                                    }}
                                />

                                {selectedOrb === 'left' ? (
                                    /* ── LEFT ORB: WHO IS DS? (DEEDS & ACHIEVEMENTS ONLY — IDENTITY MASKED) ── */
                                    <>
                                        {/* Top Header */}
                                        <div className="relative flex items-center justify-between gap-3 mb-5">
                                            <div className="flex items-center gap-3">
                                                <motion.div
                                                    className="w-11 h-11 rounded-2xl p-1.5 flex items-center justify-center border bg-cyan-400/10 border-cyan-300/30 shadow-[0_0_24px_rgba(112,214,255,0.28)] shrink-0"
                                                    animate={{ rotate: 360 }}
                                                    transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                                                >
                                                    <OrbEmblem variant="visual" active={true} />
                                                </motion.div>
                                                <div className="flex flex-col text-left">
                                                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.26em] text-cyan-300">
                                                        <EyeOff className="w-3 h-3" />
                                                        Identity Classified
                                                    </span>
                                                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45 mt-0.5">
                                                        Deeds &amp; Achievements Record
                                                    </span>
                                                </div>
                                            </div>

                                            <span className="px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-300/25 font-mono text-[10px] tracking-[0.2em] text-cyan-200 shrink-0">
                                                ALIAS · DS
                                            </span>
                                        </div>

                                        {/* Headline */}
                                        <h2 className="relative text-3xl sm:text-4xl font-black tracking-tight mb-3 bg-gradient-to-r from-white via-cyan-100 to-sky-300 bg-clip-text text-transparent">
                                            What DS Has Done
                                        </h2>

                                        <p className="relative text-white/65 text-xs sm:text-sm leading-relaxed mb-5">
                                            No name. No face. Only proof of work — the milestones, systems,
                                            and competitive feats engineered under the shadow of <span className="text-cyan-300 font-bold">DS</span>.
                                        </p>

                                        {/* 4 Key Achievement Metrics */}
                                        <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
                                            {[
                                                { val: '#985', label: 'TCS CodeVita Global' },
                                                { val: '700+', label: 'LeetCode Solved' },
                                                { val: '500+', label: 'Day Coding Streak' },
                                                { val: '12+', label: 'Tech Certifications' },
                                            ].map((stat) => (
                                                <div
                                                    key={stat.label}
                                                    className="rounded-2xl bg-white/[0.04] border border-cyan-300/15 p-3 text-center"
                                                >
                                                    <div className="text-lg sm:text-xl font-black text-cyan-300">
                                                        {stat.val}
                                                    </div>
                                                    <div className="text-[9px] uppercase tracking-[0.14em] text-white/50 font-semibold mt-0.5 leading-tight">
                                                        {stat.label}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Deeds & Creations List */}
                                        <div className="relative space-y-2.5 mb-5">
                                            {[
                                                {
                                                    icon: Cpu,
                                                    title: 'Engineered VETRI-DQX AI Copilot',
                                                    detail: 'Built an ML-driven data quality agent to clean, validate, deduplicate, and score B2B datasets.',
                                                },
                                                {
                                                    icon: ShieldCheck,
                                                    title: 'Architected Smart Campus (2,000+ Users)',
                                                    detail: 'Delivered a centralized academic & placement platform secured with Spring Security RBAC & JWT.',
                                                },
                                                {
                                                    icon: Trophy,
                                                    title: 'Walmart Sparkathon 2025 & Retail Platforms',
                                                    detail: 'Recognized for innovative retail engineering alongside EcoCart and Chrome Manifest V3 developer tools.',
                                                },
                                                {
                                                    icon: BadgeCheck,
                                                    title: 'Cloud, AI/ML & Core CS Credentials',
                                                    detail: 'AWS Academy Cloud Graduate, NPTEL Silver Elite (DSA in Java), Novitech AI/ML/Analytics & MERN certified.',
                                                },
                                            ].map((deed) => {
                                                const DeedIcon = deed.icon;
                                                return (
                                                    <div
                                                        key={deed.title}
                                                        className="flex items-start gap-3 rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3.5 text-left"
                                                    >
                                                        <div className="w-8 h-8 rounded-xl bg-cyan-400/10 border border-cyan-300/25 flex items-center justify-center text-cyan-300 shrink-0 mt-0.5">
                                                            <DeedIcon className="w-4 h-4" />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <h4 className="text-xs sm:text-sm font-bold text-white leading-snug">
                                                                {deed.title}
                                                            </h4>
                                                            <p className="text-[11px] sm:text-xs text-white/55 leading-relaxed mt-0.5">
                                                                {deed.detail}
                                                            </p>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {/* Mystery Teaser */}
                                        <div className="relative rounded-xl bg-cyan-400/[0.07] border border-cyan-300/20 px-4 py-2.5 mb-6 text-center">
                                            <p className="text-[11px] sm:text-xs text-cyan-200/85 font-medium">
                                                Identity remains hidden. Open the second orb (<span className="font-bold text-white">He is DS</span>) to unmask who stands behind these deeds.
                                            </p>
                                        </div>
                                    </>
                                ) : (
                                    /* ── RIGHT ORB: HE IS DS (FULL IDENTITY & PERSONAL DETAILS UNMASKED) ── */
                                    <>
                                        {/* Top Header */}
                                        <div className="relative flex items-center justify-between gap-3 mb-5">
                                            <div className="flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_8px_#f472b6] animate-pulse" />
                                                <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-purple-300">
                                                    Identity Unmasked · He is DS
                                                </span>
                                            </div>
                                            <span className="px-3 py-1 rounded-full bg-purple-400/10 border border-purple-300/25 font-mono text-[10px] tracking-[0.2em] text-purple-200">
                                                DS_66
                                            </span>
                                        </div>

                                        {/* Profile Photo + Name + Role */}
                                        <div className="relative flex flex-col sm:flex-row items-center text-center sm:text-left gap-5 mb-5">
                                            <div className="relative shrink-0">
                                                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[2px] bg-gradient-to-tr from-purple-400 via-pink-300 to-cyan-300 shadow-[0_0_38px_rgba(192,132,252,0.45)]">
                                                    <img
                                                        src="/assets/ds.jpeg"
                                                        alt="Dinesh Surrya G"
                                                        className="w-full h-full rounded-full object-cover bg-[#050b1d]"
                                                    />
                                                </div>
                                                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#070f26] border border-purple-300/45 text-[9px] font-black tracking-[0.22em] text-purple-200">
                                                    CREATOR
                                                </span>
                                            </div>

                                            <div className="min-w-0">
                                                <h2 className="text-2xl sm:text-4xl font-black tracking-tight bg-gradient-to-r from-white via-purple-100 to-pink-300 bg-clip-text text-transparent">
                                                    Dinesh Surrya G
                                                </h2>
                                                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-purple-300/90 mt-1">
                                                    Full-Stack Engineer · AI &amp; Systems Builder
                                                </p>
                                                <p className="text-white/65 text-xs sm:text-sm leading-relaxed mt-2">
                                                    Self-driven engineering student passionate about building reliable,
                                                    scalable, and impactful software with Java 17, Spring Boot, React 19,
                                                    TypeScript, and AI systems.
                                                </p>
                                            </div>
                                        </div>

                                        {/* Education Details Card */}
                                        <div className="relative rounded-2xl bg-white/[0.035] border border-purple-300/20 p-4 mb-4 flex items-start gap-3.5 text-left">
                                            <div className="w-10 h-10 rounded-xl bg-purple-400/12 border border-purple-300/30 flex items-center justify-center text-purple-300 shrink-0">
                                                <GraduationCap className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-purple-300/85">
                                                    Education · 2023 – 2027
                                                </p>
                                                <h4 className="text-sm sm:text-base font-black text-white mt-0.5">
                                                    Karpagam Institute of Technology, Coimbatore
                                                </h4>
                                                <p className="text-xs text-white/60 mt-0.5">
                                                    B.E. in Electronics &amp; Communication Engineering · CGPA: <span className="text-purple-200 font-bold">7.9 / 10.0</span>
                                                </p>
                                            </div>
                                        </div>

                                        {/* Personal Contact & Location Details */}
                                        <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
                                            <div className="flex items-center justify-center sm:justify-start gap-2 px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white/75">
                                                <MapPin className="w-3.5 h-3.5 text-purple-300 shrink-0" />
                                                <span className="truncate">Namakkal, TN</span>
                                            </div>
                                            <a
                                                href="mailto:dineshsurrya66@gmail.com"
                                                onClick={() => playClickSound()}
                                                className="flex items-center justify-center sm:justify-start gap-2 px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-purple-300/45 text-xs text-white/80 hover:text-purple-100 transition-colors"
                                            >
                                                <Mail className="w-3.5 h-3.5 text-purple-300 shrink-0" />
                                                <span className="truncate">dineshsurrya66@gmail.com</span>
                                            </a>
                                            <a
                                                href="tel:+919789255214"
                                                onClick={() => playClickSound()}
                                                className="flex items-center justify-center sm:justify-start gap-2 px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-purple-300/45 text-xs text-white/80 hover:text-purple-100 transition-colors"
                                            >
                                                <Phone className="w-3.5 h-3.5 text-purple-300 shrink-0" />
                                                <span>(+91) 9789255214</span>
                                            </a>
                                        </div>

                                        {/* Core Stack Pillars */}
                                        <div className="relative flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-5">
                                            {ORB_CONFIG.right.pillars.map((pillar) => (
                                                <span
                                                    key={pillar}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide border bg-purple-400/10 border-purple-300/25 text-purple-200"
                                                >
                                                    <Sparkles className="w-3 h-3 opacity-80" />
                                                    {pillar}
                                                </span>
                                            ))}
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide border bg-pink-400/10 border-pink-300/25 text-pink-200">
                                                <Award className="w-3 h-3 opacity-80" />
                                                CodeVita #985 · 700+ LC
                                            </span>
                                        </div>

                                        {/* Direct Profile Actions: Resume & GitHub */}
                                        <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
                                            <a
                                                href={RESUME_URL}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={() => playClickSound()}
                                                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/[0.06] border border-white/15 hover:border-purple-300/50 hover:bg-purple-500/15 text-xs font-bold text-white transition-all"
                                            >
                                                <FileText className="w-3.5 h-3.5 text-purple-300" /> View Resume
                                            </a>
                                            <a
                                                href={RESUME_URL}
                                                download="Dinesh_Surrya_Resume.pdf"
                                                onClick={() => playClickSound()}
                                                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/[0.06] border border-white/15 hover:border-cyan-300/50 hover:bg-cyan-500/15 text-xs font-bold text-white transition-all"
                                            >
                                                <Download className="w-3.5 h-3.5 text-cyan-300" /> Download CV
                                            </a>
                                            <a
                                                href={GITHUB_REPOS_URL}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={() => playClickSound()}
                                                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/[0.06] border border-white/15 hover:border-pink-300/50 hover:bg-pink-500/15 text-xs font-bold text-white transition-all"
                                            >
                                                <Github className="w-3.5 h-3.5 text-pink-300" /> GitHub
                                            </a>
                                        </div>
                                    </>
                                )}

                                {/* Stylized Navigation Buttons */}
                                <div className="relative flex flex-col sm:flex-row gap-3">
                                    <motion.button
                                        type="button"
                                        data-guide-target="reveal-explore"
                                        className={`group flex-1 relative overflow-hidden py-3.5 px-6 rounded-2xl font-bold text-sm text-[#050b1d] flex items-center justify-center gap-2.5 transition-shadow ${
                                            selectedOrb === 'left'
                                                ? 'bg-gradient-to-r from-cyan-300 via-sky-200 to-blue-300 shadow-[0_0_32px_rgba(112,214,255,0.45)] hover:shadow-[0_0_45px_rgba(112,214,255,0.7)]'
                                                : 'bg-gradient-to-r from-purple-300 via-fuchsia-200 to-pink-300 shadow-[0_0_32px_rgba(192,132,252,0.45)] hover:shadow-[0_0_45px_rgba(244,114,182,0.7)]'
                                        }`}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={() => {
                                            playClickSound();
                                            navigate('/hub');
                                        }}
                                    >
                                        <span>Explore Hub</span>
                                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                    </motion.button>

                                    <motion.button
                                        type="button"
                                        className="py-3.5 px-5 rounded-2xl font-semibold text-xs uppercase tracking-[0.2em] bg-white/[0.04] border border-white/12 text-white/65 hover:text-white hover:bg-white/[0.1] hover:border-white/25 transition-all flex items-center justify-center gap-2"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={() => {
                                            playClickSound();
                                            setPhase('idle');
                                            setSelectedOrb(null);
                                        }}
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                        <span>Back to Orbs</span>
                                    </motion.button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Background Grain/Noise Effect */}
            <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </motion.div>
    );
}
