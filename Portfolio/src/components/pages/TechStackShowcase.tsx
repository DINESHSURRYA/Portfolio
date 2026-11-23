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
    BrainCircuit,
    Code2,
    Cpu,
    Database,
    Layers,
    Layout,
    Server,
    Sparkles,
} from 'lucide-react';
import { skillsData } from '../../data/portfolioData';
import { ClickSpark } from '../reactbits/ClickSpark';
import { DecryptedText } from '../reactbits/DecryptedText';
import { ElectricBorder } from '../reactbits/ElectricBorder';
import { SpotlightCard } from '../reactbits/SpotlightCard';
import { playHoverSound, triggerPing } from '../../logic/audioEngine';

interface SkillTheme {
    color: string;
    spotlight: string;
    border: string;
    chipBg: string;
    gradient: string;
    level: number;
    tagline: string;
    icon: typeof Code2;
}

const SKILL_THEMES: Record<string, SkillTheme> = {
    Languages: {
        color: '#70d6ff',
        spotlight: 'rgba(112, 214, 255, 0.24)',
        border: 'rgba(112, 214, 255, 0.55)',
        chipBg: 'rgba(112, 214, 255, 0.14)',
        gradient: 'linear-gradient(90deg, #38bdf8, #818cf8)',
        level: 94,
        tagline: 'Polyglot Systems & Algorithms',
        icon: Code2,
    },
    Backend: {
        color: '#c084fc',
        spotlight: 'rgba(192, 132, 252, 0.24)',
        border: 'rgba(192, 132, 252, 0.55)',
        chipBg: 'rgba(192, 132, 252, 0.14)',
        gradient: 'linear-gradient(90deg, #c084fc, #f472b6)',
        level: 92,
        tagline: 'APIs, Security & Microservices',
        icon: Server,
    },
    Frontend: {
        color: '#fb7185',
        spotlight: 'rgba(251, 113, 133, 0.24)',
        border: 'rgba(251, 113, 133, 0.55)',
        chipBg: 'rgba(251, 113, 133, 0.14)',
        gradient: 'linear-gradient(90deg, #fb7185, #fbbf24)',
        level: 90,
        tagline: 'Interactive Motion & 3D Web UI',
        icon: Layout,
    },
    Databases: {
        color: '#4ade80',
        spotlight: 'rgba(74, 222, 128, 0.24)',
        border: 'rgba(74, 222, 128, 0.55)',
        chipBg: 'rgba(74, 222, 128, 0.14)',
        gradient: 'linear-gradient(90deg, #34d399, #38bdf8)',
        level: 88,
        tagline: 'SQL, NoSQL & Vector Stores',
        icon: Database,
    },
    'AI / ML': {
        color: '#fbbf24',
        spotlight: 'rgba(251, 191, 36, 0.24)',
        border: 'rgba(251, 191, 36, 0.55)',
        chipBg: 'rgba(251, 191, 36, 0.14)',
        gradient: 'linear-gradient(90deg, #fbbf24, #fb7185)',
        level: 89,
        tagline: 'LLMs, RAG Pipelines & Scoring',
        icon: BrainCircuit,
    },
    'Core CS': {
        color: '#60a5fa',
        spotlight: 'rgba(96, 165, 250, 0.24)',
        border: 'rgba(96, 165, 250, 0.55)',
        chipBg: 'rgba(96, 165, 250, 0.14)',
        gradient: 'linear-gradient(90deg, #60a5fa, #2dd4bf)',
        level: 95,
        tagline: '700+ DSA · CodeVita #985 Core',
        icon: Cpu,
    },
};

const SKILL_FREQUENCIES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

interface SkillCategoryCardProps {
    category: string;
    items: string[];
    index: number;
    isActive: boolean;
    eagerReveal: boolean;
    registerCard: (index: number, el: HTMLDivElement | null) => void;
    onHoverStart: (index: number) => void;
    onHoverEnd: () => void;
    onSelect: (index: number) => void;
}

function SkillCategoryCard({
    category,
    items,
    index,
    isActive,
    eagerReveal,
    registerCard,
    onHoverStart,
    onHoverEnd,
    onSelect,
}: SkillCategoryCardProps) {
    const outerRef = useRef<HTMLDivElement>(null);
    const [decodeSeed, setDecodeSeed] = useState(0);
    const [selectedChip, setSelectedChip] = useState<string | null>(null);

    const theme = SKILL_THEMES[category] || SKILL_THEMES.Languages;
    const Icon = theme.icon;

    const inView = useInView(outerRef, {
        once: false,
        amount: 0.12,
        margin: '0px 0px -28px 0px',
    });

    const isVisible = inView || eagerReveal;
    const isLeftCol = index % 2 === 0;
    const stepCode = String(index + 1).padStart(2, '0');

    const handleRef = useCallback(
        (el: HTMLDivElement | null) => {
            outerRef.current = el;
            registerCard(index, el);
        },
        [index, registerCard]
    );

    const handleCardClick = () => {
        setDecodeSeed((s) => s + 1);
        onSelect(index);
        triggerPing(SKILL_FREQUENCIES[index % SKILL_FREQUENCIES.length], 0.05, 0.38, 'sine');
    };

    return (
        <div ref={handleRef} style={{ perspective: '1050px' }} className="w-full h-full">
            <motion.div
                layout
                initial={{
                    opacity: 0,
                    y: 44,
                    x: isLeftCol ? -18 : 18,
                    scale: 0.93,
                    rotateX: 10,
                    filter: 'blur(7px)',
                }}
                animate={
                    isVisible
                        ? {
                              opacity: isActive ? 1 : 0.84,
                              y: 0,
                              x: 0,
                              scale: isActive ? 1.015 : 0.99,
                              rotateX: 0,
                              filter: 'blur(0px)',
                          }
                        : {
                              opacity: 0,
                              y: 44,
                              x: isLeftCol ? -18 : 18,
                              scale: 0.93,
                              rotateX: 10,
                              filter: 'blur(7px)',
                          }
                }
                transition={{
                    duration: 0.65,
                    delay: (index % 2) * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
            >
                <ElectricBorder
                    color={theme.color}
                    active={isActive}
                    speed={1.2}
                    chaos={0.13}
                    thickness={2}
                    borderRadius={24}
                    className="h-full"
                >
                    <SpotlightCard
                        spotlightColor={theme.spotlight}
                        accentColor={theme.color}
                        active={isActive}
                        tiltAmplitude={6}
                        onMouseEnter={() => {
                            onHoverStart(index);
                            playHoverSound();
                        }}
                        onMouseLeave={onHoverEnd}
                        onClick={handleCardClick}
                        className="p-5 sm:p-7 text-left h-full flex flex-col justify-between cursor-pointer"
                        style={
                            {
                                borderColor: isActive
                                    ? theme.border
                                    : 'rgba(255, 255, 255, 0.1)',
                                boxShadow: isActive
                                    ? `0 24px 60px rgba(0, 0, 0, 0.62), 0 0 44px ${theme.color}2b, inset 0 1px 0 rgba(255, 255, 255, 0.18)`
                                    : '0 14px 36px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                            } as CSSProperties
                        }
                    >
                        {/* Corner Holographic Target Reticles */}
                        <span
                            aria-hidden="true"
                            className="reveal-corner reveal-corner--tl transition-all duration-300"
                            style={{
                                color: theme.color,
                                opacity: isActive ? 0.95 : 0.25,
                                transform: isActive ? 'scale(1)' : 'scale(0.8)',
                            }}
                        />
                        <span
                            aria-hidden="true"
                            className="reveal-corner reveal-corner--br transition-all duration-300"
                            style={{
                                color: theme.color,
                                opacity: isActive ? 0.95 : 0.25,
                                transform: isActive ? 'scale(1)' : 'scale(0.8)',
                            }}
                        />

                        {/* Oversized Background Index Watermark */}
                        <span
                            aria-hidden="true"
                            className="pointer-events-none select-none absolute -top-2 right-4 font-mono text-6xl font-black tracking-tighter transition-all duration-500"
                            style={{
                                color: isActive ? `${theme.color}1e` : 'rgba(255,255,255,0.03)',
                                transform: isActive ? 'translateY(0)' : 'translateY(5px)',
                            }}
                        >
                            {stepCode}
                        </span>

                        <div>
                            {/* Category Header */}
                            <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
                                <div className="flex items-center gap-3.5">
                                    <div className="relative">
                                        {isActive && (
                                            <motion.span
                                                aria-hidden="true"
                                                className="pointer-events-none absolute -inset-1.5 rounded-2xl border border-dashed"
                                                style={{ borderColor: `${theme.color}88` }}
                                                animate={{ rotate: 360 }}
                                                transition={{
                                                    duration: 10,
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
                                            transition={{
                                                type: 'spring',
                                                stiffness: 320,
                                                damping: 20,
                                            }}
                                            className="w-11 h-11 rounded-2xl flex items-center justify-center border shrink-0 transition-shadow duration-300"
                                            style={{
                                                color: theme.color,
                                                borderColor: isActive
                                                    ? theme.border
                                                    : `${theme.color}40`,
                                                background: theme.chipBg,
                                                boxShadow: isActive
                                                    ? `0 0 24px ${theme.color}55`
                                                    : `0 0 12px ${theme.color}18`,
                                            }}
                                        >
                                            <Icon className="w-5 h-5" />
                                        </motion.div>
                                    </div>

                                    <div>
                                        <h3
                                            className="text-sm sm:text-base font-black uppercase tracking-[0.2em]"
                                            style={{
                                                color: theme.color,
                                                textShadow: isActive
                                                    ? `0 0 18px ${theme.color}70`
                                                    : 'none',
                                            }}
                                        >
                                            <DecryptedText
                                                key={`cat-${decodeSeed}`}
                                                text={category}
                                                trigger={isVisible}
                                                speed={24}
                                            />
                                        </h3>
                                        <p className="text-[11px] text-white/50 font-medium mt-0.5">
                                            {theme.tagline}
                                        </p>
                                    </div>
                                </div>

                                <span
                                    className="px-2.5 py-1 rounded-full border font-mono text-[10px] font-bold tracking-[0.16em] shrink-0 transition-all duration-300"
                                    style={{
                                        color: isActive ? '#ffffff' : 'rgba(255,255,255,0.6)',
                                        background: isActive
                                            ? `${theme.color}20`
                                            : 'rgba(255,255,255,0.05)',
                                        borderColor: isActive
                                            ? `${theme.color}65`
                                            : 'rgba(255,255,255,0.1)',
                                    }}
                                >
                                    <DecryptedText
                                        key={`cnt-${decodeSeed}`}
                                        text={`${String(items.length).padStart(2, '0')} TOOLS`}
                                        trigger={isVisible}
                                        speed={28}
                                    />
                                </span>
                            </div>

                            {/* Animated Neon Capability Meter */}
                            <div className="relative z-10 mb-5">
                                <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase tracking-[0.22em] text-white/40 mb-1.5">
                                    <span>{isActive ? '● ARSENAL ACTIVE' : 'MODULE READY'}</span>
                                    <span style={{ color: isActive ? theme.color : undefined }}>
                                        {theme.level}% DEPTH
                                    </span>
                                </div>
                                <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
                                    <motion.div
                                        className="h-full rounded-full"
                                        initial={{ width: '0%' }}
                                        animate={
                                            isVisible
                                                ? { width: `${theme.level}%` }
                                                : { width: '0%' }
                                        }
                                        transition={{
                                            duration: 0.95,
                                            delay: 0.14,
                                            ease: [0.16, 1, 0.3, 1],
                                        }}
                                        style={{
                                            background: theme.gradient,
                                            boxShadow: `0 0 12px ${theme.color}`,
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Interactive Glowing Skill Chips */}
                            <div className="relative z-10 flex flex-wrap gap-2">
                                {items.map((skill, sIdx) => {
                                    const isChipSelected = selectedChip === skill;
                                    return (
                                        <motion.button
                                            key={skill}
                                            type="button"
                                            initial={{ opacity: 0, y: 10, scale: 0.92 }}
                                            animate={
                                                isVisible
                                                    ? { opacity: 1, y: 0, scale: 1 }
                                                    : { opacity: 0, y: 10, scale: 0.92 }
                                            }
                                            transition={{
                                                delay: 0.1 + sIdx * 0.035,
                                                duration: 0.35,
                                                ease: [0.16, 1, 0.3, 1],
                                            }}
                                            whileHover={{
                                                y: -3,
                                                scale: 1.06,
                                                borderColor: theme.color,
                                                boxShadow: `0 6px 20px ${theme.color}42`,
                                            }}
                                            whileTap={{ scale: 0.95 }}
                                            onMouseEnter={() => playHoverSound()}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedChip((prev) =>
                                                    prev === skill ? null : skill
                                                );
                                                onSelect(index);
                                                triggerPing(
                                                    620 + ((sIdx * 65) % 420),
                                                    0.045,
                                                    0.26,
                                                    'sine'
                                                );
                                            }}
                                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs sm:text-[13px] font-semibold transition-colors duration-250"
                                            style={{
                                                color:
                                                    isChipSelected || isActive
                                                        ? '#ffffff'
                                                        : 'rgba(255, 255, 255, 0.84)',
                                                background: isChipSelected
                                                    ? `${theme.color}30`
                                                    : isActive
                                                      ? `${theme.color}16`
                                                      : 'rgba(255, 255, 255, 0.045)',
                                                border: `1px solid ${
                                                    isChipSelected
                                                        ? theme.color
                                                        : isActive
                                                          ? `${theme.color}45`
                                                          : 'rgba(255, 255, 255, 0.09)'
                                                }`,
                                                boxShadow: isChipSelected
                                                    ? `0 0 18px ${theme.color}55`
                                                    : 'none',
                                            }}
                                        >
                                            <span
                                                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                                    isChipSelected || isActive
                                                        ? 'animate-pulse'
                                                        : ''
                                                }`}
                                                style={{
                                                    background: theme.color,
                                                    boxShadow: `0 0 8px ${theme.color}`,
                                                }}
                                            />
                                            <span>{skill}</span>
                                        </motion.button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Ambient Bottom-Right Corner Bloom */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-14 -right-12 w-36 h-36 rounded-full blur-3xl transition-opacity duration-500"
                            style={{
                                background: theme.color,
                                opacity: isActive ? 0.28 : 0.07,
                            }}
                        />
                    </SpotlightCard>
                </ElectricBorder>
            </motion.div>
        </div>
    );
}

interface TechStackShowcaseProps {
    variant?: 'stage' | 'sky';
}

/**
 * Interactive React Bits-Powered Tech Stack Showcase:
 * - Interactive category filter dock with shared layoutId glow pill + scroll progress bar
 * - Scroll-triggered 3D blur-to-crisp unfold + DecryptedText category headers
 * - Auto scroll-focus & hover ignition with ElectricBorder, SpotlightCard 3D tilt,
 *   GlareHover sheen, animated depth meters & ClickSpark bursts
 */
export function TechStackShowcase({ variant = 'stage' }: TechStackShowcaseProps) {
    const uid = useId();
    const gridRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

    const [selectedFilter, setSelectedFilter] = useState<string>('ALL');
    const [scrollActiveIndex, setScrollActiveIndex] = useState(0);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const visibleCategories = useMemo(
        () =>
            selectedFilter === 'ALL'
                ? skillsData
                : skillsData.filter((c) => c.category === selectedFilter),
        [selectedFilter]
    );

    const totalToolCount = useMemo(
        () => skillsData.reduce((acc, cat) => acc + cat.items.length, 0),
        []
    );

    const safeScrollActive = Math.min(scrollActiveIndex, Math.max(0, visibleCategories.length - 1));
    const activeIndex =
        hoveredIndex !== null && hoveredIndex < visibleCategories.length
            ? hoveredIndex
            : safeScrollActive;

    const activeCategory = visibleCategories[activeIndex] || visibleCategories[0];
    const activeTheme =
        SKILL_THEMES[activeCategory?.category || 'Languages'] || SKILL_THEMES.Languages;

    const { scrollYProgress } = useScroll({
        target: gridRef,
        offset: ['start 75%', 'end 68%'],
    });
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 135,
        damping: 26,
        mass: 0.35,
    });
    const progressWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

    const registerCard = useCallback((index: number, el: HTMLDivElement | null) => {
        cardRefs.current[index] = el;
    }, []);

    // Track whichever Tech Stack card is closest to the viewport focus zone as the user scrolls
    useEffect(() => {
        let rafId = 0;

        const updateFromScroll = () => {
            rafId = 0;
            const targetY = window.innerHeight * 0.48;
            let bestIdx = 0;
            let bestDist = Number.POSITIVE_INFINITY;

            for (let idx = 0; idx < visibleCategories.length; idx++) {
                const el = cardRefs.current[idx];
                if (!el) continue;
                const rect = el.getBoundingClientRect();
                const centerY = rect.top + rect.height * 0.45;
                const dist = Math.abs(centerY - targetY);
                if (dist < bestDist) {
                    bestDist = dist;
                    bestIdx = idx;
                }
            }

            setScrollActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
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
    }, [visibleCategories.length]);

    const handleSelectFilter = (cat: string, idx: number) => {
        setSelectedFilter(cat);
        setHoveredIndex(null);
        setScrollActiveIndex(0);
        triggerPing(SKILL_FREQUENCIES[idx % SKILL_FREQUENCIES.length], 0.05, 0.35, 'sine');
    };

    return (
        <div
            className={`w-full max-w-5xl mx-auto ${
                variant === 'stage' ? 'mt-8 sm:mt-10' : 'mt-2'
            }`}
        >
            <ClickSpark
                sparkColor={activeTheme.color}
                sparkSize={12}
                sparkRadius={28}
                sparkCount={10}
                duration={440}
            >
                {/* ── INTERACTIVE CATEGORY FILTER DOCK + SCROLL PROGRESS BAR ── */}
                <div className="mb-7 sm:mb-9">
                    <div className="relative rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md p-2.5 sm:p-3 overflow-hidden">
                        {/* Scroll-linked luminous spectrum hairline */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.06]">
                            <motion.div
                                className="h-full rounded-full"
                                style={{
                                    width: progressWidth,
                                    background:
                                        'linear-gradient(90deg, #70d6ff, #c084fc, #fb7185, #4ade80, #fbbf24, #60a5fa)',
                                    boxShadow: `0 0 12px ${activeTheme.color}`,
                                }}
                            />
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                            <button
                                type="button"
                                onClick={() => handleSelectFilter('ALL', 0)}
                                onMouseEnter={() => playHoverSound()}
                                className="relative px-3 py-1.5 rounded-xl text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase transition-colors flex items-center gap-1.5"
                                style={{
                                    color:
                                        selectedFilter === 'ALL'
                                            ? '#ffffff'
                                            : 'rgba(255,255,255,0.55)',
                                }}
                            >
                                {selectedFilter === 'ALL' && (
                                    <motion.span
                                        layoutId={`skills-filter-pill-${uid}`}
                                        transition={{
                                            type: 'spring',
                                            stiffness: 380,
                                            damping: 30,
                                        }}
                                        className="absolute inset-0 rounded-xl border border-rose-400/60 bg-rose-500/18 shadow-[0_0_20px_rgba(251,113,133,0.3)]"
                                    />
                                )}
                                <Layers className="relative z-10 w-3 h-3 text-rose-300" />
                                <span className="relative z-10">All ({totalToolCount})</span>
                            </button>

                            {skillsData.map((cat, idx) => {
                                const catTheme =
                                    SKILL_THEMES[cat.category] || SKILL_THEMES.Languages;
                                const isTabSelected = selectedFilter === cat.category;
                                const isHighlightedByScroll =
                                    selectedFilter === 'ALL' &&
                                    activeCategory?.category === cat.category;

                                return (
                                    <button
                                        key={cat.category}
                                        type="button"
                                        onClick={() => handleSelectFilter(cat.category, idx + 1)}
                                        onMouseEnter={() => {
                                            if (selectedFilter === 'ALL') setHoveredIndex(idx);
                                            playHoverSound();
                                        }}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                        className="relative px-3 py-1.5 rounded-xl text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase transition-colors flex items-center gap-1.5"
                                        style={{
                                            color:
                                                isTabSelected || isHighlightedByScroll
                                                    ? '#ffffff'
                                                    : 'rgba(255,255,255,0.55)',
                                        }}
                                    >
                                        {isTabSelected && (
                                            <motion.span
                                                layoutId={`skills-filter-pill-${uid}`}
                                                transition={{
                                                    type: 'spring',
                                                    stiffness: 380,
                                                    damping: 30,
                                                }}
                                                className="absolute inset-0 rounded-xl border"
                                                style={{
                                                    background: `${catTheme.color}22`,
                                                    borderColor: `${catTheme.color}70`,
                                                    boxShadow: `0 0 20px ${catTheme.color}38`,
                                                }}
                                            />
                                        )}
                                        <span
                                            className="relative z-10 w-1.5 h-1.5 rounded-full shrink-0"
                                            style={{
                                                background: catTheme.color,
                                                boxShadow:
                                                    isTabSelected || isHighlightedByScroll
                                                        ? `0 0 10px ${catTheme.color}`
                                                        : 'none',
                                                opacity:
                                                    isTabSelected || isHighlightedByScroll
                                                        ? 1
                                                        : 0.55,
                                            }}
                                        />
                                        <span className="relative z-10">{cat.category}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* ── ANIMATED 2-COLUMN REACT BITS ARSENAL GRID ── */}
                <div
                    ref={gridRef}
                    className={`grid gap-5 sm:gap-6 ${
                        visibleCategories.length === 1
                            ? 'grid-cols-1 max-w-2xl mx-auto'
                            : 'grid-cols-1 md:grid-cols-2'
                    }`}
                >
                    <AnimatePresence mode="popLayout">
                        {visibleCategories.map((cat, idx) => (
                            <SkillCategoryCard
                                key={cat.category}
                                category={cat.category}
                                items={cat.items}
                                index={idx}
                                isActive={idx === activeIndex}
                                eagerReveal={variant === 'stage' && idx < 2}
                                registerCard={registerCard}
                                onHoverStart={setHoveredIndex}
                                onHoverEnd={() => setHoveredIndex(null)}
                                onSelect={setScrollActiveIndex}
                            />
                        ))}
                    </AnimatePresence>
                </div>

                {/* Subtle Interactive Hint Footer */}
                <div className="mt-8 sm:mt-10 flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/35">
                    <Sparkles className="w-3 h-3" style={{ color: activeTheme.color }} />
                    <span>
                        Scroll to illuminate modules · Hover cards for 3D tilt · Click chips to spark
                    </span>
                </div>
            </ClickSpark>
        </div>
    );
}
