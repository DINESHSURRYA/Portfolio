import {
    useCallback,
    useEffect,
    useId,
    useMemo,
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
    Award,
    BadgeCheck,
    ExternalLink,
    Flame,
    Github,
    Layers,
    ShieldCheck,
    Sparkles,
    Trophy,
} from 'lucide-react';
import {
    achievementsData,
    certificatesData,
    CERTIFICATES_REPO_URL,
    type CertificateData,
} from '../../data/portfolioData';
import { ClickSpark } from '../reactbits/ClickSpark';
import { DecryptedText } from '../reactbits/DecryptedText';
import { ElectricBorder } from '../reactbits/ElectricBorder';
import { SpotlightCard } from '../reactbits/SpotlightCard';
import { playClickSound, playHoverSound, triggerPing } from '../../logic/audioEngine';

type CertTrackKey = 'all' | 'competitions' | 'cloud' | 'ai' | 'fullstack';

interface HonorStyle {
    color: string;
    spotlight: string;
    border: string;
    icon: typeof Trophy;
    code: string;
}

const HONOR_STYLES: HonorStyle[] = [
    {
        color: '#fbbf24',
        spotlight: 'rgba(251, 191, 36, 0.26)',
        border: 'rgba(251, 191, 36, 0.6)',
        icon: Trophy,
        code: 'HONOR // 01',
    },
    {
        color: '#38bdf8',
        spotlight: 'rgba(56, 189, 248, 0.25)',
        border: 'rgba(56, 189, 248, 0.58)',
        icon: Flame,
        code: 'HONOR // 02',
    },
    {
        color: '#60a5fa',
        spotlight: 'rgba(96, 165, 250, 0.25)',
        border: 'rgba(96, 165, 250, 0.58)',
        icon: Award,
        code: 'HONOR // 03',
    },
];

function getCertTrack(cert: CertificateData): {
    track: Exclude<CertTrackKey, 'all'>;
    color: string;
    spotlight: string;
} {
    const key = `${cert.title} ${cert.issuer} ${cert.badge}`.toLowerCase();
    if (key.includes('codevita') || key.includes('sparkathon') || key.includes('hackaura')) {
        return {
            track: 'competitions',
            color: '#fbbf24',
            spotlight: 'rgba(251, 191, 36, 0.22)',
        };
    }
    if (
        key.includes('artificial intelligence') ||
        key.includes('machine learning') ||
        key.includes('analytics')
    ) {
        return {
            track: 'ai',
            color: '#c084fc',
            spotlight: 'rgba(192, 132, 252, 0.22)',
        };
    }
    if (key.includes('aws') || key.includes('nptel') || key.includes('dsa')) {
        return {
            track: 'cloud',
            color: '#38bdf8',
            spotlight: 'rgba(56, 189, 248, 0.22)',
        };
    }
    return {
        track: 'fullstack',
        color: '#34d399',
        spotlight: 'rgba(52, 211, 153, 0.22)',
    };
}

const CERT_TRACK_TABS: Array<{ key: CertTrackKey; label: string; dot: string }> = [
    { key: 'all', label: 'All Verified', dot: '#60a5fa' },
    { key: 'competitions', label: 'Competitions', dot: '#fbbf24' },
    { key: 'cloud', label: 'Cloud & CS', dot: '#38bdf8' },
    { key: 'ai', label: 'AI & Data', dot: '#c084fc' },
    { key: 'fullstack', label: 'Full-Stack & DB', dot: '#34d399' },
];

const HONOR_FREQUENCIES = [587.33, 659.25, 783.99, 880.0, 1046.5];

interface HonorCardProps {
    ach: (typeof achievementsData)[number];
    index: number;
    isActive: boolean;
    eagerReveal: boolean;
    layout: 'row' | 'grid';
    registerCard: (index: number, el: HTMLDivElement | null) => void;
    onHoverStart: (index: number) => void;
    onHoverEnd: () => void;
    onSelect: (index: number) => void;
}

function HonorSpotlightCard({
    ach,
    index,
    isActive,
    eagerReveal,
    layout,
    registerCard,
    onHoverStart,
    onHoverEnd,
    onSelect,
}: HonorCardProps) {
    const outerRef = useRef<HTMLDivElement>(null);
    const [decodeSeed, setDecodeSeed] = useState(0);
    const style = HONOR_STYLES[index % HONOR_STYLES.length];
    const Icon = style.icon;

    const inView = useInView(outerRef, {
        once: false,
        amount: 0.14,
        margin: '0px 0px -28px 0px',
    });

    const isVisible = inView || eagerReveal;

    const handleRef = useCallback(
        (el: HTMLDivElement | null) => {
            outerRef.current = el;
            registerCard(index, el);
        },
        [index, registerCard]
    );

    return (
        <div ref={handleRef} style={{ perspective: '1050px' }} className="w-full h-full">
            <motion.div
                initial={{
                    opacity: 0,
                    y: 44,
                    scale: 0.93,
                    rotateX: 10,
                    filter: 'blur(7px)',
                }}
                animate={
                    isVisible
                        ? {
                              opacity: isActive ? 1 : 0.84,
                              y: 0,
                              scale: isActive ? 1.014 : 0.99,
                              rotateX: 0,
                              filter: 'blur(0px)',
                          }
                        : {
                              opacity: 0,
                              y: 44,
                              scale: 0.93,
                              rotateX: 10,
                              filter: 'blur(7px)',
                          }
                }
                transition={{
                    duration: 0.65,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
            >
                <ElectricBorder
                    color={style.color}
                    active={isActive}
                    speed={1.2}
                    chaos={0.13}
                    thickness={2}
                    borderRadius={24}
                    className="h-full"
                >
                    <SpotlightCard
                        spotlightColor={style.spotlight}
                        accentColor={style.color}
                        active={isActive}
                        tiltAmplitude={5.5}
                        onMouseEnter={() => {
                            onHoverStart(index);
                            playHoverSound();
                        }}
                        onMouseLeave={onHoverEnd}
                        onClick={() => {
                            setDecodeSeed((s) => s + 1);
                            onSelect(index);
                            triggerPing(
                                HONOR_FREQUENCIES[index % HONOR_FREQUENCIES.length],
                                0.055,
                                0.42,
                                'sine'
                            );
                        }}
                        className="h-full group"
                        style={
                            {
                                borderColor: isActive
                                    ? style.border
                                    : 'rgba(255, 255, 255, 0.1)',
                                boxShadow: isActive
                                    ? `0 24px 62px rgba(0, 0, 0, 0.62), 0 0 46px ${style.color}2d, inset 0 1px 0 rgba(255, 255, 255, 0.18)`
                                    : '0 14px 36px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                            } as CSSProperties
                        }
                    >
                        {/* Corner Holographic Reticles */}
                        <span
                            aria-hidden="true"
                            className="reveal-corner reveal-corner--tl transition-all duration-300"
                            style={{
                                color: style.color,
                                opacity: isActive ? 0.95 : 0.25,
                                transform: isActive ? 'scale(1)' : 'scale(0.8)',
                            }}
                        />
                        <span
                            aria-hidden="true"
                            className="reveal-corner reveal-corner--br transition-all duration-300"
                            style={{
                                color: style.color,
                                opacity: isActive ? 0.95 : 0.25,
                                transform: isActive ? 'scale(1)' : 'scale(0.8)',
                            }}
                        />

                        <a
                            href={ach.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => playClickSound()}
                            className={
                                layout === 'row'
                                    ? 'relative z-10 p-5 sm:p-6 flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 sm:gap-6 h-full'
                                    : 'relative z-10 p-5 sm:p-6 flex flex-col justify-between text-left gap-4 h-full'
                            }
                        >
                            {/* Orbital Trophy Medallion */}
                            <div className="relative shrink-0">
                                {isActive && (
                                    <motion.span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute -inset-1.5 rounded-2xl border border-dashed"
                                        style={{ borderColor: `${style.color}95` }}
                                        animate={{ rotate: 360 }}
                                        transition={{
                                            duration: 9,
                                            repeat: Infinity,
                                            ease: 'linear',
                                        }}
                                    />
                                )}
                                <motion.div
                                    animate={
                                        isActive
                                            ? { scale: 1.08, rotate: -4 }
                                            : { scale: 1, rotate: 0 }
                                    }
                                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border flex items-center justify-center shrink-0 transition-shadow duration-300"
                                    style={{
                                        color: style.color,
                                        background: `${style.color}18`,
                                        borderColor: isActive
                                            ? `${style.color}75`
                                            : `${style.color}38`,
                                        boxShadow: isActive
                                            ? `0 0 28px ${style.color}55`
                                            : `0 0 14px ${style.color}1e`,
                                    }}
                                >
                                    <Icon size={28} />
                                </motion.div>
                            </div>

                            {/* Honor Details */}
                            <div className="flex-1 min-w-0">
                                <div
                                    className={`flex flex-wrap items-center gap-2.5 mb-1.5 ${
                                        layout === 'row'
                                            ? 'justify-center sm:justify-start'
                                            : 'justify-between'
                                    }`}
                                >
                                    <span
                                        className="text-[10px] font-black uppercase tracking-[0.22em] px-2.5 py-0.5 rounded-full border"
                                        style={{
                                            color: style.color,
                                            background: `${style.color}1a`,
                                            borderColor: isActive
                                                ? `${style.color}68`
                                                : `${style.color}36`,
                                            boxShadow: isActive
                                                ? `0 0 16px ${style.color}35`
                                                : 'none',
                                        }}
                                    >
                                        <DecryptedText
                                            key={`rank-${decodeSeed}`}
                                            text={ach.rank}
                                            trigger={isVisible}
                                            speed={24}
                                        />
                                    </span>

                                    <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-white/35">
                                        {style.code}
                                    </span>
                                </div>

                                <h3
                                    className="text-lg sm:text-xl font-black tracking-tight mb-1 transition-colors"
                                    style={{
                                        color: '#ffffff',
                                        textShadow: isActive
                                            ? `0 0 20px ${style.color}48`
                                            : 'none',
                                    }}
                                >
                                    {ach.tag}
                                </h3>

                                <p className="text-white/65 text-sm leading-relaxed">
                                    {ach.desc}
                                </p>
                            </div>

                            <div
                                className={
                                    layout === 'row'
                                        ? 'inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] shrink-0 transition-colors'
                                        : 'inline-flex items-center justify-between gap-2 pt-3 border-t border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.16em] w-full transition-colors'
                                }
                                style={{
                                    color: isActive
                                        ? style.color
                                        : 'rgba(255, 255, 255, 0.45)',
                                }}
                            >
                                <span>Verify</span>
                                <ExternalLink size={15} />
                            </div>
                        </a>

                        {/* Ambient Corner Bloom */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-14 -right-12 w-36 h-36 rounded-full blur-3xl transition-opacity duration-500"
                            style={{
                                background: style.color,
                                opacity: isActive ? 0.25 : 0.06,
                            }}
                        />
                    </SpotlightCard>
                </ElectricBorder>
            </motion.div>
        </div>
    );
}

interface CertSpotlightCardProps {
    cert: CertificateData;
    index: number;
    isActive: boolean;
    registerCard: (index: number, el: HTMLDivElement | null) => void;
    onHoverStart: (index: number) => void;
    onHoverEnd: () => void;
    onSelect: (index: number) => void;
}

function CertSpotlightCard({
    cert,
    index,
    isActive,
    registerCard,
    onHoverStart,
    onHoverEnd,
    onSelect,
}: CertSpotlightCardProps) {
    const outerRef = useRef<HTMLDivElement>(null);
    const meta = useMemo(() => getCertTrack(cert), [cert]);

    const inView = useInView(outerRef, {
        once: false,
        amount: 0.12,
        margin: '0px 0px -24px 0px',
    });

    const handleRef = useCallback(
        (el: HTMLDivElement | null) => {
            outerRef.current = el;
            registerCard(index, el);
        },
        [index, registerCard]
    );

    return (
        <div ref={handleRef} style={{ perspective: '950px' }} className="w-full h-full">
            <motion.div
                layout
                initial={{
                    opacity: 0,
                    y: 34,
                    scale: 0.94,
                    rotateX: 9,
                    filter: 'blur(6px)',
                }}
                animate={
                    inView
                        ? {
                              opacity: isActive ? 1 : 0.86,
                              y: 0,
                              scale: isActive ? 1.02 : 0.995,
                              rotateX: 0,
                              filter: 'blur(0px)',
                          }
                        : {
                              opacity: 0,
                              y: 34,
                              scale: 0.94,
                              rotateX: 9,
                              filter: 'blur(6px)',
                          }
                }
                transition={{
                    duration: 0.56,
                    delay: (index % 3) * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
            >
                <ElectricBorder
                    color={meta.color}
                    active={isActive}
                    speed={1.25}
                    chaos={0.12}
                    thickness={1.8}
                    borderRadius={20}
                    className="h-full"
                >
                    <SpotlightCard
                        spotlightColor={meta.spotlight}
                        accentColor={meta.color}
                        active={isActive}
                        tiltAmplitude={6.5}
                        onMouseEnter={() => {
                            onHoverStart(index);
                            playHoverSound();
                        }}
                        onMouseLeave={onHoverEnd}
                        onClick={() => {
                            onSelect(index);
                            triggerPing(
                                620 + ((index * 55) % 440),
                                0.045,
                                0.3,
                                'sine'
                            );
                        }}
                        className="h-full rounded-[20px] group"
                        style={
                            {
                                borderColor: isActive
                                    ? `${meta.color}70`
                                    : 'rgba(255, 255, 255, 0.1)',
                                boxShadow: isActive
                                    ? `0 20px 52px rgba(0, 0, 0, 0.6), 0 0 38px ${meta.color}28, inset 0 1px 0 rgba(255, 255, 255, 0.16)`
                                    : '0 12px 30px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.07)',
                            } as CSSProperties
                        }
                    >
                        <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => playClickSound()}
                            className="relative z-10 p-5 flex flex-col justify-between text-left gap-3.5 h-full"
                        >
                            <div>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <span
                                        className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em]"
                                        style={{ color: meta.color }}
                                    >
                                        <span
                                            className={`w-1.5 h-1.5 rounded-full ${
                                                isActive ? 'animate-pulse' : ''
                                            }`}
                                            style={{
                                                background: meta.color,
                                                boxShadow: `0 0 8px ${meta.color}`,
                                            }}
                                        />
                                        <DecryptedText
                                            text={cert.badge}
                                            trigger={inView}
                                            speed={24}
                                        />
                                    </span>

                                    <ShieldCheck
                                        size={14}
                                        className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                                        style={{
                                            color: isActive
                                                ? meta.color
                                                : 'rgba(255,255,255,0.3)',
                                        }}
                                    />
                                </div>

                                <h4
                                    className="text-sm sm:text-base font-bold leading-snug transition-colors"
                                    style={{
                                        color: isActive
                                            ? '#ffffff'
                                            : 'rgba(255, 255, 255, 0.92)',
                                    }}
                                >
                                    {cert.title}
                                </h4>
                                <p className="text-xs text-white/50 mt-1">{cert.issuer}</p>
                            </div>

                            <span
                                className="inline-flex items-center justify-between gap-1.5 text-[11px] font-semibold pt-2.5 border-t border-white/[0.07] transition-colors"
                                style={{
                                    color: isActive
                                        ? meta.color
                                        : 'rgba(255, 255, 255, 0.55)',
                                }}
                            >
                                <span>View Certificate</span>
                                <ExternalLink size={12} />
                            </span>
                        </a>
                    </SpotlightCard>
                </ElectricBorder>
            </motion.div>
        </div>
    );
}

interface AchievementsShowcaseProps {
    variant?: 'stage' | 'sky';
}

/**
 * Interactive React Bits-Powered Achievements & Certificates Showcase:
 * - Flagship Honors tier with orbital trophy emblems, ElectricBorder & DecryptedText ranks
 * - Interactive Verified Certificates Vault with track filters, live scroll-progress rail,
 *   auto scroll-focus + hover ignition, SpotlightCard 3D tilt, GlareHover & ClickSpark bursts
 */
export function AchievementsShowcase({ variant = 'stage' }: AchievementsShowcaseProps) {
    const uid = useId();
    const wrapperRef = useRef<HTMLDivElement>(null);
    const honorRefs = useRef<Array<HTMLDivElement | null>>([]);
    const certRefs = useRef<Array<HTMLDivElement | null>>([]);

    const [certFilter, setCertFilter] = useState<CertTrackKey>('all');
    const [scrollActiveHonor, setScrollActiveHonor] = useState(0);
    const [hoveredHonor, setHoveredHonor] = useState<number | null>(null);
    const [scrollActiveCert, setScrollActiveCert] = useState(0);
    const [hoveredCert, setHoveredCert] = useState<number | null>(null);

    const filteredCerts = useMemo(() => {
        if (certFilter === 'all') return certificatesData;
        return certificatesData.filter((c) => getCertTrack(c).track === certFilter);
    }, [certFilter]);

    const activeHonorIdx = hoveredHonor ?? scrollActiveHonor;
    const safeScrollCert = Math.min(scrollActiveCert, Math.max(0, filteredCerts.length - 1));
    const activeCertIdx =
        hoveredCert !== null && hoveredCert < filteredCerts.length
            ? hoveredCert
            : safeScrollCert;

    const sparkColor =
        hoveredCert !== null && filteredCerts[hoveredCert]
            ? getCertTrack(filteredCerts[hoveredCert]).color
            : HONOR_STYLES[activeHonorIdx % HONOR_STYLES.length].color;

    const { scrollYProgress } = useScroll({
        target: wrapperRef,
        offset: ['start 75%', 'end 70%'],
    });
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 135,
        damping: 26,
        mass: 0.35,
    });
    const progressWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

    const registerHonor = useCallback((idx: number, el: HTMLDivElement | null) => {
        honorRefs.current[idx] = el;
    }, []);

    const registerCert = useCallback((idx: number, el: HTMLDivElement | null) => {
        certRefs.current[idx] = el;
    }, []);

    // Auto scroll-focus tracking for both Honors and Certificates Vault
    useEffect(() => {
        let rafId = 0;

        const updateFromScroll = () => {
            rafId = 0;
            const targetY = window.innerHeight * 0.48;

            let bestHonor = 0;
            let bestHonorDist = Number.POSITIVE_INFINITY;
            for (let i = 0; i < achievementsData.length; i++) {
                const el = honorRefs.current[i];
                if (!el) continue;
                const rect = el.getBoundingClientRect();
                const dist = Math.abs(rect.top + rect.height * 0.45 - targetY);
                if (dist < bestHonorDist) {
                    bestHonorDist = dist;
                    bestHonor = i;
                }
            }
            setScrollActiveHonor((prev) => (prev === bestHonor ? prev : bestHonor));

            let bestCert = 0;
            let bestCertDist = Number.POSITIVE_INFINITY;
            for (let i = 0; i < filteredCerts.length; i++) {
                const el = certRefs.current[i];
                if (!el) continue;
                const rect = el.getBoundingClientRect();
                const dist = Math.abs(rect.top + rect.height * 0.45 - targetY);
                if (dist < bestCertDist) {
                    bestCertDist = dist;
                    bestCert = i;
                }
            }
            setScrollActiveCert((prev) => (prev === bestCert ? prev : bestCert));
        };

        const schedule = () => {
            if (!rafId) rafId = requestAnimationFrame(updateFromScroll);
        };

        updateFromScroll();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule, { passive: true });

        return () => {
            if (rafId) cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, [filteredCerts.length]);

    return (
        <div
            ref={wrapperRef}
            className={`space-y-10 sm:space-y-12 w-full max-w-5xl mx-auto ${
                variant === 'stage' ? 'mt-8 sm:mt-10' : 'mt-2'
            }`}
        >
            <ClickSpark
                sparkColor={sparkColor}
                sparkSize={12}
                sparkRadius={28}
                sparkCount={10}
                duration={440}
            >
                <div className="space-y-10 sm:space-y-12">
                    {/* ── TIER 1: FLAGSHIP COMPETITIVE HONORS ── */}
                    <div
                        className={
                            variant === 'stage'
                                ? 'grid grid-cols-1 gap-4 sm:gap-5'
                                : 'grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5'
                        }
                    >
                        {achievementsData.map((ach, idx) => (
                            <HonorSpotlightCard
                                key={ach.tag}
                                ach={ach}
                                index={idx}
                                isActive={idx === activeHonorIdx}
                                eagerReveal={variant === 'stage' && idx < 2}
                                layout={variant === 'stage' ? 'row' : 'grid'}
                                registerCard={registerHonor}
                                onHoverStart={setHoveredHonor}
                                onHoverEnd={() => setHoveredHonor(null)}
                                onSelect={setScrollActiveHonor}
                            />
                        ))}
                    </div>

                    {/* ── TIER 2: VERIFIED CERTIFICATES VAULT ── */}
                    <div>
                        <div className="flex flex-col items-center text-center gap-4 mb-6 sm:mb-7">
                            <h3 className="text-cyan-300 text-xs font-black uppercase tracking-[0.28em] flex items-center gap-2">
                                <BadgeCheck size={16} /> Verified Certificates Vault (
                                {certificatesData.length})
                            </h3>

                            <motion.a
                                href={CERTIFICATES_REPO_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.04, y: -2 }}
                                whileTap={{ scale: 0.97 }}
                                onMouseEnter={() => playHoverSound()}
                                onClick={() => playClickSound()}
                                className="btn-sheen-sweep inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-400/12 border border-cyan-300/38 hover:border-cyan-300/70 hover:bg-cyan-400/22 text-xs font-bold text-cyan-100 shadow-[0_0_24px_rgba(112,214,255,0.2)] transition-all"
                            >
                                <Github size={14} /> Open All Certificates Repo
                                <ExternalLink size={12} />
                            </motion.a>

                            {/* Interactive Track Filter Dock + Scroll Progress Rail */}
                            <div className="relative w-full max-w-2xl rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md p-2 sm:p-2.5 overflow-hidden">
                                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.06]">
                                    <motion.div
                                        className="h-full rounded-full"
                                        style={{
                                            width: progressWidth,
                                            background:
                                                'linear-gradient(90deg, #fbbf24, #38bdf8, #c084fc, #34d399)',
                                            boxShadow: `0 0 12px ${sparkColor}`,
                                        }}
                                    />
                                </div>

                                <div className="flex flex-wrap items-center justify-center gap-1.5">
                                    {CERT_TRACK_TABS.map((tab, tIdx) => {
                                        const isTabActive = certFilter === tab.key;
                                        return (
                                            <button
                                                key={tab.key}
                                                type="button"
                                                onClick={() => {
                                                    setCertFilter(tab.key);
                                                    setHoveredCert(null);
                                                    setScrollActiveCert(0);
                                                    triggerPing(
                                                        HONOR_FREQUENCIES[
                                                            tIdx % HONOR_FREQUENCIES.length
                                                        ],
                                                        0.05,
                                                        0.34,
                                                        'sine'
                                                    );
                                                }}
                                                onMouseEnter={() => playHoverSound()}
                                                className="relative px-3 py-1.5 rounded-xl text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] transition-colors flex items-center gap-1.5"
                                                style={{
                                                    color: isTabActive
                                                        ? '#ffffff'
                                                        : 'rgba(255, 255, 255, 0.55)',
                                                }}
                                            >
                                                {isTabActive && (
                                                    <motion.span
                                                        layoutId={`certs-filter-pill-${uid}`}
                                                        transition={{
                                                            type: 'spring',
                                                            stiffness: 380,
                                                            damping: 30,
                                                        }}
                                                        className="absolute inset-0 rounded-xl border"
                                                        style={{
                                                            background: `${tab.dot}22`,
                                                            borderColor: `${tab.dot}70`,
                                                            boxShadow: `0 0 18px ${tab.dot}38`,
                                                        }}
                                                    />
                                                )}
                                                {tab.key === 'all' ? (
                                                    <Layers
                                                        className="relative z-10 w-3 h-3"
                                                        style={{ color: tab.dot }}
                                                    />
                                                ) : (
                                                    <span
                                                        className="relative z-10 w-1.5 h-1.5 rounded-full"
                                                        style={{
                                                            background: tab.dot,
                                                            boxShadow: isTabActive
                                                                ? `0 0 8px ${tab.dot}`
                                                                : 'none',
                                                        }}
                                                    />
                                                )}
                                                <span className="relative z-10">{tab.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                            <AnimatePresence mode="popLayout">
                                {filteredCerts.map((cert, idx) => (
                                    <CertSpotlightCard
                                        key={cert.title}
                                        cert={cert}
                                        index={idx}
                                        isActive={idx === activeCertIdx}
                                        registerCard={registerCert}
                                        onHoverStart={setHoveredCert}
                                        onHoverEnd={() => setHoveredCert(null)}
                                        onSelect={setScrollActiveCert}
                                    />
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Subtle Interactive Footer Cue */}
                    <div className="flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/35">
                        <Sparkles className="w-3 h-3" style={{ color: sparkColor }} />
                        <span>
                            Scroll to unlock verified credentials · Hover or click any card to inspect
                        </span>
                    </div>
                </div>
            </ClickSpark>
        </div>
    );
}
