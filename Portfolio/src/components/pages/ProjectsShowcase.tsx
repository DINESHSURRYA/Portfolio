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
    Code,
    ExternalLink,
    Github,
    Layers,
    Play,
    Sparkles,
    Zap,
} from 'lucide-react';
import {
    GITHUB_REPOS_URL,
    projectsData,
    videoLibrary,
    type ProjectData,
} from '../../data/portfolioData';
import {
    ProjectDemoModal,
    ProjectMediaPreview,
} from '../projects/ProjectMediaPreview';
import { ClickSpark } from '../reactbits/ClickSpark';
import { DecryptedText } from '../reactbits/DecryptedText';
import { ElectricBorder } from '../reactbits/ElectricBorder';
import { SpotlightCard } from '../reactbits/SpotlightCard';
import { playClickSound, playHoverSound, triggerPing } from '../../logic/audioEngine';

type ProjectFilterKey = 'all' | 'demos' | 'ai' | 'fullstack' | 'extensions';

interface ProjectAccent {
    color: string;
    spotlight: string;
    border: string;
    category: ProjectFilterKey;
}

const PROJECT_ACCENTS: Record<string, ProjectAccent> = {
    vetridqx: {
        color: '#38bdf8',
        spotlight: 'rgba(56, 189, 248, 0.24)',
        border: 'rgba(56, 189, 248, 0.58)',
        category: 'ai',
    },
    smartcampus: {
        color: '#c084fc',
        spotlight: 'rgba(192, 132, 252, 0.24)',
        border: 'rgba(192, 132, 252, 0.58)',
        category: 'fullstack',
    },
    ecocart: {
        color: '#34d399',
        spotlight: 'rgba(52, 211, 153, 0.25)',
        border: 'rgba(52, 211, 153, 0.58)',
        category: 'fullstack',
    },
    todoproject: {
        color: '#f472b6',
        spotlight: 'rgba(244, 114, 182, 0.24)',
        border: 'rgba(244, 114, 182, 0.58)',
        category: 'fullstack',
    },
    codingextension: {
        color: '#fbbf24',
        spotlight: 'rgba(251, 191, 36, 0.24)',
        border: 'rgba(251, 191, 36, 0.58)',
        category: 'extensions',
    },
    ytcaps: {
        color: '#2dd4bf',
        spotlight: 'rgba(45, 212, 191, 0.25)',
        border: 'rgba(45, 212, 191, 0.58)',
        category: 'extensions',
    },
};

const FILTER_TABS: Array<{ key: ProjectFilterKey; label: string; dot: string }> = [
    { key: 'all', label: 'All Works', dot: '#c084fc' },
    { key: 'demos', label: 'With Demo', dot: '#34d399' },
    { key: 'ai', label: 'AI & ML', dot: '#38bdf8' },
    { key: 'fullstack', label: 'Full-Stack', dot: '#f472b6' },
    { key: 'extensions', label: 'Extensions', dot: '#fbbf24' },
];

const PROJECT_FREQUENCIES = [493.88, 554.37, 659.25, 739.99, 880.0, 987.77];

interface ShowcaseProjectCardProps {
    project: ProjectData;
    index: number;
    isActive: boolean;
    isHovered: boolean;
    eagerReveal: boolean;
    registerCard: (index: number, el: HTMLDivElement | null) => void;
    onHoverStart: (index: number) => void;
    onHoverEnd: () => void;
    onSelect: (index: number) => void;
    onOpenDemo: (project: ProjectData) => void;
}

function ShowcaseProjectCard({
    project,
    index,
    isActive,
    isHovered,
    eagerReveal,
    registerCard,
    onHoverStart,
    onHoverEnd,
    onSelect,
    onOpenDemo,
}: ShowcaseProjectCardProps) {
    const outerRef = useRef<HTMLDivElement>(null);
    const [decodeSeed, setDecodeSeed] = useState(0);

    const accent = PROJECT_ACCENTS[project.id] || PROJECT_ACCENTS.smartcampus;
    const videoUrl = videoLibrary[index % videoLibrary.length];
    const hasDemo = Boolean(project.demoUrl || project.youtubeId);

    const inView = useInView(outerRef, {
        once: false,
        amount: 0.1,
        margin: '0px 0px -28px 0px',
    });

    const isVisible = inView || eagerReveal;
    const isLeftCol = index % 2 === 0;
    const codeLabel = `PRJ // ${String(index + 1).padStart(2, '0')}`;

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
        triggerPing(PROJECT_FREQUENCIES[index % PROJECT_FREQUENCIES.length], 0.045, 0.36, 'sine');
    };

    return (
        <div ref={handleRef} style={{ perspective: '1100px' }} className="w-full h-full">
            <motion.div
                layout
                initial={{
                    opacity: 0,
                    y: 48,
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
                              scale: isActive ? 1.012 : 0.99,
                              rotateX: 0,
                              filter: 'blur(0px)',
                          }
                        : {
                              opacity: 0,
                              y: 48,
                              x: isLeftCol ? -18 : 18,
                              scale: 0.93,
                              rotateX: 10,
                              filter: 'blur(7px)',
                          }
                }
                transition={{
                    duration: 0.66,
                    delay: (index % 2) * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
            >
                <ElectricBorder
                    color={accent.color}
                    active={isActive}
                    speed={1.15}
                    chaos={0.12}
                    thickness={2}
                    borderRadius={24}
                    className="h-full"
                >
                    <SpotlightCard
                        spotlightColor={accent.spotlight}
                        accentColor={accent.color}
                        active={isActive}
                        tiltAmplitude={4.5}
                        onMouseEnter={() => {
                            onHoverStart(index);
                            playHoverSound();
                        }}
                        onMouseLeave={onHoverEnd}
                        onClick={handleCardClick}
                        className="group h-full flex flex-col text-left"
                        style={
                            {
                                borderColor: isActive
                                    ? accent.border
                                    : 'rgba(255, 255, 255, 0.1)',
                                boxShadow: isActive
                                    ? `0 24px 62px rgba(0, 0, 0, 0.65), 0 0 46px ${accent.color}2b, inset 0 1px 0 rgba(255, 255, 255, 0.18)`
                                    : '0 14px 38px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                            } as CSSProperties
                        }
                    >
                        {/* Media Preview Banner with Hover Demo Sneak Peek */}
                        <div className="relative overflow-hidden rounded-t-[23px]">
                            <ProjectMediaPreview
                                project={project}
                                isHovered={isHovered}
                                fallbackVideoUrl={videoUrl}
                                heightClass="h-44 sm:h-52"
                                onOpenDemo={hasDemo ? () => onOpenDemo(project) : undefined}
                            />

                            {/* Compact Top-Right Decoded Index Chip (keeps project artwork unobstructed) */}
                            <div className="pointer-events-none absolute top-3 right-3 z-10">
                                <span
                                    className="font-mono text-[10px] font-black bg-[#050b1d]/82 backdrop-blur-md px-2.5 py-0.5 rounded-full border shrink-0 transition-colors duration-300"
                                    style={{
                                        color: isActive
                                            ? '#ffffff'
                                            : 'rgba(255, 255, 255, 0.6)',
                                        borderColor: isActive
                                            ? `${accent.color}65`
                                            : 'rgba(255, 255, 255, 0.14)',
                                    }}
                                >
                                    <DecryptedText
                                        key={`prj-idx-${decodeSeed}`}
                                        text={codeLabel}
                                        trigger={isVisible}
                                        speed={24}
                                    />
                                </span>
                            </div>
                        </div>

                        {/* Stylized Content Body */}
                        <div className="relative p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                            {/* Holographic Corner Reticles */}
                            <span
                                aria-hidden="true"
                                className="reveal-corner reveal-corner--bl transition-all duration-300"
                                style={{
                                    color: accent.color,
                                    opacity: isActive ? 0.9 : 0.22,
                                    transform: isActive ? 'scale(1)' : 'scale(0.8)',
                                }}
                            />
                            <span
                                aria-hidden="true"
                                className="reveal-corner reveal-corner--br transition-all duration-300"
                                style={{
                                    color: accent.color,
                                    opacity: isActive ? 0.9 : 0.22,
                                    transform: isActive ? 'scale(1)' : 'scale(0.8)',
                                }}
                            />

                            <div>
                                {/* Clean Category Eyebrow Tag (placed inside body so cover image stays 100% clear) */}
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <span
                                        className="inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10px] uppercase font-black tracking-[0.18em] truncate transition-all duration-300"
                                        style={{
                                            color: accent.color,
                                            background: `${accent.color}14`,
                                            borderColor: isActive
                                                ? `${accent.color}65`
                                                : `${accent.color}34`,
                                        }}
                                    >
                                        {project.tag}
                                    </span>

                                    {isActive && (
                                        <span
                                            className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-[0.2em] shrink-0"
                                            style={{ color: accent.color }}
                                        >
                                            <span
                                                className="w-1.5 h-1.5 rounded-full animate-pulse"
                                                style={{
                                                    background: accent.color,
                                                    boxShadow: `0 0 8px ${accent.color}`,
                                                }}
                                            />
                                            ACTIVE
                                        </span>
                                    )}
                                </div>

                                <h3
                                    className="text-xl sm:text-2xl font-black tracking-tight mb-2 transition-colors duration-300"
                                    style={{
                                        color: isActive
                                            ? '#ffffff'
                                            : 'rgba(255, 255, 255, 0.93)',
                                        textShadow: isActive
                                            ? `0 0 22px ${accent.color}48`
                                            : 'none',
                                    }}
                                >
                                    {project.title}
                                </h3>

                                {/* Case-Study Impact Highlight */}
                                <div
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold mb-3 transition-all duration-300"
                                    style={{
                                        color: '#f0f9ff',
                                        background: isActive
                                            ? `${accent.color}1c`
                                            : 'rgba(56, 189, 248, 0.08)',
                                        borderColor: isActive
                                            ? `${accent.color}58`
                                            : 'rgba(56, 189, 248, 0.24)',
                                    }}
                                >
                                    <Zap
                                        size={12}
                                        className="shrink-0"
                                        style={{
                                            color: accent.color,
                                            filter: `drop-shadow(0 0 6px ${accent.color})`,
                                        }}
                                    />
                                    <span>{project.impact}</span>
                                </div>

                                <p className="text-white/65 text-sm leading-relaxed">
                                    {project.desc}
                                </p>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-white/[0.08]">
                                {/* Tech Stack Chips */}
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <Code
                                        size={13}
                                        className="mr-1 shrink-0"
                                        style={{ color: accent.color }}
                                    />
                                    {project.tech.map((tech, tIdx) => (
                                        <motion.span
                                            key={tech}
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={
                                                isVisible
                                                    ? { opacity: 1, y: 0 }
                                                    : { opacity: 0, y: 6 }
                                            }
                                            transition={{
                                                delay: 0.1 + tIdx * 0.035,
                                                duration: 0.32,
                                            }}
                                            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors duration-250"
                                            style={{
                                                color: isActive
                                                    ? '#ffffff'
                                                    : 'rgba(255, 255, 255, 0.75)',
                                                background: isActive
                                                    ? `${accent.color}14`
                                                    : 'rgba(255, 255, 255, 0.05)',
                                                border: `1px solid ${
                                                    isActive
                                                        ? `${accent.color}42`
                                                        : 'rgba(255, 255, 255, 0.1)'
                                                }`,
                                            }}
                                        >
                                            {tech}
                                        </motion.span>
                                    ))}
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <motion.a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ y: -2, scale: 1.03 }}
                                        whileTap={{ scale: 0.96 }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            playClickSound();
                                        }}
                                        onMouseEnter={() => playHoverSound()}
                                        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-500/15 border border-purple-400/35 hover:bg-purple-500/25 hover:border-purple-300/65 text-xs font-bold text-purple-100 transition-all"
                                    >
                                        <Github size={14} /> View Repo <ExternalLink size={12} />
                                    </motion.a>

                                    {hasDemo && (
                                        <motion.button
                                            type="button"
                                            whileHover={{ y: -2, scale: 1.03 }}
                                            whileTap={{ scale: 0.96 }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                playClickSound();
                                                onOpenDemo(project);
                                            }}
                                            onMouseEnter={() => playHoverSound()}
                                            className="btn-sheen-sweep flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-400/18 border border-emerald-300/45 hover:bg-emerald-400/28 hover:border-emerald-300/75 text-xs font-bold text-emerald-200 transition-all shadow-[0_0_20px_rgba(52,211,153,0.2)]"
                                        >
                                            <Play
                                                size={13}
                                                className="fill-emerald-300 text-emerald-300"
                                            />
                                            Watch Demo
                                        </motion.button>
                                    )}

                                    {project.liveUrl && (
                                        <motion.a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ y: -2, scale: 1.03 }}
                                            whileTap={{ scale: 0.96 }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                playClickSound();
                                            }}
                                            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-cyan-400/15 border border-cyan-300/35 hover:bg-cyan-400/25 text-xs font-bold text-cyan-200 transition-all"
                                        >
                                            Live Demo <ExternalLink size={12} />
                                        </motion.a>
                                    )}
                                </div>
                            </div>

                            {/* Bottom-Right Ambient Glow */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -bottom-14 -right-12 w-36 h-36 rounded-full blur-3xl transition-opacity duration-500"
                                style={{
                                    background: accent.color,
                                    opacity: isActive ? 0.25 : 0.05,
                                }}
                            />
                        </div>
                    </SpotlightCard>
                </ElectricBorder>
            </motion.div>
        </div>
    );
}

interface ProjectsShowcaseProps {
    variant?: 'stage' | 'sky';
}

/**
 * Interactive React Bits-Powered Projects Showcase:
 * - Interactive filter dock + GitHub CTA + scroll progress hairline
 * - Scroll-triggered 3D blur-to-crisp reveals + DecryptedText project indices
 * - Auto scroll-focus & hover ignition with ElectricBorder, SpotlightCard 3D tilt,
 *   GlareHover sheen, hover demo sneak peeks, Demo Theater modal & ClickSpark bursts
 */
export function ProjectsShowcase({ variant = 'stage' }: ProjectsShowcaseProps) {
    const uid = useId();
    const gridRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

    const [filter, setFilter] = useState<ProjectFilterKey>('all');
    const [scrollActiveIndex, setScrollActiveIndex] = useState(0);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [activeDemoProject, setActiveDemoProject] = useState<ProjectData | null>(null);

    const allProjects = useMemo(() => Object.values(projectsData), []);

    const filteredProjects = useMemo(() => {
        if (filter === 'all') return allProjects;
        if (filter === 'demos') {
            return allProjects.filter((p) => Boolean(p.demoUrl || p.youtubeId));
        }
        return allProjects.filter((p) => PROJECT_ACCENTS[p.id]?.category === filter);
    }, [allProjects, filter]);

    const safeScrollActive = Math.min(
        scrollActiveIndex,
        Math.max(0, filteredProjects.length - 1)
    );
    const activeIndex =
        hoveredIndex !== null && hoveredIndex < filteredProjects.length
            ? hoveredIndex
            : safeScrollActive;

    const activeProject = filteredProjects[activeIndex] || filteredProjects[0];
    const activeAccent =
        PROJECT_ACCENTS[activeProject?.id || 'smartcampus'] || PROJECT_ACCENTS.smartcampus;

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

    useEffect(() => {
        let rafId = 0;

        const updateFromScroll = () => {
            rafId = 0;
            const targetY = window.innerHeight * 0.48;
            let bestIdx = 0;
            let bestDist = Number.POSITIVE_INFINITY;

            for (let idx = 0; idx < filteredProjects.length; idx++) {
                const el = cardRefs.current[idx];
                if (!el) continue;
                const rect = el.getBoundingClientRect();
                const centerY = rect.top + rect.height * 0.42;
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
    }, [filteredProjects.length]);

    const handleFilterChange = (nextKey: ProjectFilterKey, tabIdx: number) => {
        setFilter(nextKey);
        setHoveredIndex(null);
        setScrollActiveIndex(0);
        triggerPing(PROJECT_FREQUENCIES[tabIdx % PROJECT_FREQUENCIES.length], 0.05, 0.34, 'sine');
    };

    return (
        <div
            className={`w-full max-w-5xl mx-auto ${
                variant === 'stage' ? 'mt-8 sm:mt-10' : 'mt-2'
            }`}
        >
            <ClickSpark
                sparkColor={activeAccent.color}
                sparkSize={12}
                sparkRadius={28}
                sparkCount={10}
                duration={440}
            >
                {/* Top CTA + Filter Telemetry Dock */}
                <div className="flex flex-col items-center gap-5 mb-7 sm:mb-9">
                    <motion.a
                        href={GITHUB_REPOS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.04, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        onMouseEnter={() => playHoverSound()}
                        onClick={() => playClickSound()}
                        className="btn-sheen-sweep inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-purple-500/14 border border-purple-400/38 hover:border-purple-300/70 hover:bg-purple-500/24 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-purple-100 transition-all shadow-[0_0_26px_rgba(192,132,252,0.2)]"
                    >
                        <Github size={16} /> View All GitHub Repositories{' '}
                        <ExternalLink size={13} />
                    </motion.a>

                    <div className="relative w-full max-w-2xl rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md p-2 sm:p-2.5 overflow-hidden">
                        {/* Live Scroll Progress Rail */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.06]">
                            <motion.div
                                className="h-full rounded-full"
                                style={{
                                    width: progressWidth,
                                    background:
                                        'linear-gradient(90deg, #38bdf8, #c084fc, #34d399, #f472b6, #fbbf24)',
                                    boxShadow: `0 0 12px ${activeAccent.color}`,
                                }}
                            />
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-1.5">
                            {FILTER_TABS.map((tab, idx) => {
                                const isTabActive = filter === tab.key;
                                return (
                                    <button
                                        key={tab.key}
                                        type="button"
                                        onClick={() => handleFilterChange(tab.key, idx)}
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
                                                layoutId={`projects-filter-pill-${uid}`}
                                                transition={{
                                                    type: 'spring',
                                                    stiffness: 380,
                                                    damping: 30,
                                                }}
                                                className="absolute inset-0 rounded-xl border"
                                                style={{
                                                    background: `${tab.dot}22`,
                                                    borderColor: `${tab.dot}70`,
                                                    boxShadow: `0 0 18px ${tab.dot}36`,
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

                {/* 2-Column Scroll-Reveal Project Cards */}
                <div
                    ref={gridRef}
                    className={`grid gap-5 sm:gap-7 ${
                        filteredProjects.length === 1
                            ? 'grid-cols-1 max-w-xl mx-auto'
                            : 'grid-cols-1 md:grid-cols-2'
                    }`}
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, idx) => (
                            <ShowcaseProjectCard
                                key={project.id}
                                project={project}
                                index={idx}
                                isActive={idx === activeIndex}
                                isHovered={hoveredIndex === idx}
                                eagerReveal={variant === 'stage' && idx < 2}
                                registerCard={registerCard}
                                onHoverStart={setHoveredIndex}
                                onHoverEnd={() => setHoveredIndex(null)}
                                onSelect={setScrollActiveIndex}
                                onOpenDemo={setActiveDemoProject}
                            />
                        ))}
                    </AnimatePresence>
                </div>

                {/* Subtle Interactive Footer Cue */}
                <div className="mt-8 sm:mt-10 flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/35">
                    <Sparkles className="w-3 h-3" style={{ color: activeAccent.color }} />
                    <span>
                        Scroll to spotlight builds · Hover cards for 3D tilt &amp; live demo sneak peek
                    </span>
                </div>
            </ClickSpark>

            <ProjectDemoModal
                project={activeDemoProject}
                onClose={() => setActiveDemoProject(null)}
            />
        </div>
    );
}
