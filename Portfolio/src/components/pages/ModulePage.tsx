import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import { TextType } from '../reactbits/TextType';
import { ShinyText } from '../reactbits/ShinyText';
import { ProfileShowcase } from './ProfileShowcase';
import { ProjectsShowcase } from './ProjectsShowcase';
import { TechStackShowcase } from './TechStackShowcase';
import { JourneyTimeline } from './JourneyTimeline';
import { AchievementsShowcase } from './AchievementsShowcase';
import { ContactShowcase } from './ContactShowcase';
import { bentoTiles, type SectionKey } from '../../data/portfolioData';
import { Sparkles } from 'lucide-react';

interface ModuleTheme {
    color: string;
    accent: string;
    border: string;
    glow: string;
    pillBg: string;
    gradientText: string;
}

const MODULE_THEMES: Record<SectionKey, ModuleTheme> = {
    profile: {
        color: '#70d6ff',
        accent: 'rgba(112, 214, 255, 0.45)',
        border: 'rgba(112, 214, 255, 0.4)',
        glow: 'rgba(112, 214, 255, 0.16)',
        pillBg: 'rgba(112, 214, 255, 0.12)',
        gradientText: 'from-white via-cyan-100 to-sky-300',
    },
    projects: {
        color: '#c084fc',
        accent: 'rgba(168, 85, 247, 0.45)',
        border: 'rgba(192, 132, 252, 0.42)',
        glow: 'rgba(192, 132, 252, 0.16)',
        pillBg: 'rgba(192, 132, 252, 0.12)',
        gradientText: 'from-white via-purple-100 to-fuchsia-300',
    },
    skills: {
        color: '#fb7185',
        accent: 'rgba(244, 63, 94, 0.45)',
        border: 'rgba(251, 113, 133, 0.42)',
        glow: 'rgba(251, 113, 133, 0.16)',
        pillBg: 'rgba(251, 113, 133, 0.12)',
        gradientText: 'from-white via-rose-100 to-pink-300',
    },
    experience: {
        color: '#4ade80',
        accent: 'rgba(34, 197, 94, 0.45)',
        border: 'rgba(74, 222, 128, 0.42)',
        glow: 'rgba(74, 222, 128, 0.16)',
        pillBg: 'rgba(74, 222, 128, 0.12)',
        gradientText: 'from-white via-emerald-100 to-green-300',
    },
    contact: {
        color: '#fbbf24',
        accent: 'rgba(234, 179, 8, 0.45)',
        border: 'rgba(251, 191, 36, 0.42)',
        glow: 'rgba(251, 191, 36, 0.16)',
        pillBg: 'rgba(251, 191, 36, 0.12)',
        gradientText: 'from-white via-amber-100 to-yellow-300',
    },
    achievements: {
        color: '#60a5fa',
        accent: 'rgba(59, 130, 246, 0.45)',
        border: 'rgba(96, 165, 250, 0.42)',
        glow: 'rgba(96, 165, 250, 0.16)',
        pillBg: 'rgba(96, 165, 250, 0.12)',
        gradientText: 'from-white via-blue-100 to-cyan-300',
    },
};

export function ModulePage() {
    const { id } = useParams<{ id: string }>();
    const index = parseInt(id || '1', 10) - 1;
    const tile = bentoTiles[index];
    const isProfilePage = tile?.key === 'profile';
    const isProjectsPage = tile?.key === 'projects';
    const isSkillsPage = tile?.key === 'skills';
    const isExperiencePage = tile?.key === 'experience';
    const isContactPage = tile?.key === 'contact';
    const isAchievementsPage = tile?.key === 'achievements';
    const hasAtmosphericStage =
        isProfilePage ||
        isProjectsPage ||
        isSkillsPage ||
        isExperiencePage ||
        isContactPage ||
        isAchievementsPage;

    const currentId = id || '1';
    const [dismissedIntroId, setDismissedIntroId] = useState<string | null>(null);
    const [typedIntroId, setTypedIntroId] = useState<string | null>(null);

    const showNameIntro = isProfilePage && dismissedIntroId !== currentId;
    const nameTyped = typedIntroId === currentId;

    const handleNameTypingComplete = useCallback(() => {
        setTypedIntroId(currentId);
    }, [currentId]);

    useEffect(() => {
        if (!showNameIntro || !nameTyped) return;
        const exitTimer = setTimeout(() => {
            setDismissedIntroId(currentId);
        }, 1200);
        return () => clearTimeout(exitTimer);
    }, [showNameIntro, nameTyped, currentId]);

    if (!tile) return null;

    const theme = MODULE_THEMES[tile.key] || MODULE_THEMES.profile;
    const chapterNum = String(index + 4).padStart(2, '0');

    const renderContent = () => {
        switch (tile.key) {
            case 'projects':
                return <ProjectsShowcase variant="stage" />;

            case 'skills':
                return <TechStackShowcase variant="stage" />;

            case 'experience':
                return <JourneyTimeline variant="stage" />;

            case 'achievements':
                return <AchievementsShowcase variant="stage" />;

            case 'contact':
                return <ContactShowcase variant="stage" />;

            default: // profile (Page 04)
                return <ProfileShowcase isRevealed={!showNameIntro} />;
        }
    };

    const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!hasAtmosphericStage) return;
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--stage-x', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--stage-y', `${e.clientY - rect.top}px`);
    };

    return (
        <motion.div
            className="min-h-screen w-full bg-[#050b1d] flex flex-col items-center justify-center px-3.5 sm:px-6 md:px-10 pt-20 sm:pt-28 pb-24 relative"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
            {/* Full-Page React Bits Typing Name Intro Overlay on Page 04 (Who I Am) */}
            {typeof document !== 'undefined' &&
                createPortal(
                    <AnimatePresence>
                        {showNameIntro && (
                            <motion.div
                                key="profile-name-intro"
                                onClick={() => setDismissedIntroId(currentId)}
                                className="fixed inset-0 z-[220] bg-[#050b1d]/96 backdrop-blur-2xl flex flex-col items-center justify-center px-6 text-center cursor-pointer select-none overflow-hidden"
                                initial={{ opacity: 1 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
                                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                            >
                                {/* Ambient Center Spotlight */}
                                <div
                                    className="pointer-events-none absolute w-[540px] h-[540px] rounded-full blur-[140px] opacity-30"
                                    style={{
                                        background:
                                            'radial-gradient(circle, rgba(0,242,255,0.65) 0%, rgba(168,85,247,0.35) 50%, transparent 72%)',
                                    }}
                                />

                                {/* Subtle Concentric Holographic Orbital Rings */}
                                <motion.div
                                    className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[500px] sm:h-[500px] rounded-full border border-cyan-300/10"
                                    animate={{ rotate: 360, scale: [0.96, 1.03, 0.96] }}
                                    transition={{
                                        rotate: { duration: 30, repeat: Infinity, ease: 'linear' },
                                        scale: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                                    }}
                                />
                                <motion.div
                                    className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] rounded-full border border-dashed border-purple-300/15"
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                                />

                                {/* Typed Highlighted Full Name */}
                                <div className="relative z-10 flex flex-col items-center">
                                    <h1
                                        className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent leading-tight"
                                        style={{
                                            filter: 'drop-shadow(0 0 28px rgba(112, 214, 255, 0.45))',
                                        }}
                                    >
                                        <TextType
                                            text="Dinesh Surrya G"
                                            typingSpeed={75}
                                            initialDelay={220}
                                            showCursor={true}
                                            cursorCharacter="|"
                                            soundEnabled={true}
                                            cursorClassName="text-cyan-300 drop-shadow-[0_0_12px_#00f2ff]"
                                            onComplete={handleNameTypingComplete}
                                        />
                                    </h1>

                                    {/* Glowing DS_66 Monogram Directly Below the Name */}
                                    <motion.div
                                        className="mt-5 sm:mt-7 flex items-center gap-4"
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{
                                            opacity: nameTyped ? 1 : 0.35,
                                            y: nameTyped ? 0 : 8,
                                        }}
                                        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                                    >
                                        <span className="h-[1px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-cyan-300/70" />
                                        <ShinyText
                                            text="DS_66"
                                            speed={2.8}
                                            className="font-mono text-xl sm:text-3xl md:text-4xl font-black tracking-[0.42em] pl-[0.42em]"
                                        />
                                        <span className="h-[1px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-purple-300/70" />
                                    </motion.div>
                                </div>

                                <span className="absolute bottom-10 text-[10px] font-semibold uppercase tracking-[0.35em] text-white/30">
                                    Click anywhere to enter
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>,
                    document.body
                )}
            <motion.div
                onMouseMove={handleStageMouseMove}
                className="module-stage-card group/stage px-5 py-8 sm:px-10 sm:py-12 md:px-14 md:py-14 relative z-10"
                style={{
                    boxShadow: isProfilePage
                        ? `0 28px 95px rgba(0,0,0,0.68), 0 0 130px ${theme.glow}, inset 0 1px 0 rgba(186, 230, 253, 0.2)`
                        : `0 28px 90px rgba(0,0,0,0.62), 0 0 110px ${theme.glow}`,
                }}
            >
                {/* Atmospheric Holographic Stage Backdrop Layers (Who I Am — Page 04) */}
                {isProfilePage && (
                    <>
                        {/* Subtle Animated Tech Constellation Grid */}
                        <div className="profile-stage-grid pointer-events-none absolute inset-0 z-0 opacity-70" />

                        {/* Interactive Cursor-Tracking Ambient Stage Spotlight */}
                        <div className="profile-stage-spotlight pointer-events-none absolute inset-0 z-0 opacity-0 group-hover/stage:opacity-100" />

                        {/* Drifting Dual Aurora Glows */}
                        <div
                            className="profile-aurora-blob pointer-events-none absolute -top-24 -left-20 w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full blur-[110px] z-0"
                            style={{
                                background:
                                    'radial-gradient(circle, rgba(56,189,248,0.42) 0%, rgba(14,165,233,0.12) 55%, transparent 75%)',
                            }}
                        />
                        <div
                            className="profile-aurora-blob--alt pointer-events-none absolute -bottom-28 -right-16 w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full blur-[120px] z-0"
                            style={{
                                background:
                                    'radial-gradient(circle, rgba(192,132,252,0.38) 0%, rgba(244,114,182,0.12) 55%, transparent 75%)',
                            }}
                        />

                        {/* Ultra-Subtle Periodic Holographic Scan Beam */}
                        <div className="profile-scan-beam pointer-events-none absolute inset-x-0 top-0 h-28 z-0" />

                        {/* Crisp Luminous Top Edge Rim Highlight */}
                        <div
                            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] z-10"
                            style={{
                                background:
                                    'linear-gradient(90deg, transparent, rgba(112,214,255,0.75), rgba(192,132,252,0.6), transparent)',
                            }}
                        />
                    </>
                )}

                {/* Atmospheric Holographic Stage Backdrop Layers (Selected Works — Page 05) */}
                {isProjectsPage && (
                    <>
                        <div className="projects-stage-grid pointer-events-none absolute inset-0 z-0 opacity-75" />
                        <div className="projects-stage-spotlight pointer-events-none absolute inset-0 z-0 opacity-0 group-hover/stage:opacity-100" />
                        <div
                            className="profile-aurora-blob pointer-events-none absolute -top-24 -left-20 w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full blur-[115px] z-0"
                            style={{
                                background:
                                    'radial-gradient(circle, rgba(192,132,252,0.36) 0%, rgba(168,85,247,0.12) 55%, transparent 75%)',
                            }}
                        />
                        <div
                            className="profile-aurora-blob--alt pointer-events-none absolute -bottom-28 -right-16 w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full blur-[120px] z-0"
                            style={{
                                background:
                                    'radial-gradient(circle, rgba(52,211,153,0.3) 0%, rgba(56,189,248,0.12) 55%, transparent 75%)',
                            }}
                        />
                        <div
                            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] z-10"
                            style={{
                                background:
                                    'linear-gradient(90deg, transparent, rgba(192,132,252,0.75), rgba(56,189,248,0.65), transparent)',
                            }}
                        />
                    </>
                )}

                {/* Atmospheric Holographic Stage Backdrop Layers (Tech Stack — Page 06) */}
                {isSkillsPage && (
                    <>
                        <div className="skills-stage-grid pointer-events-none absolute inset-0 z-0 opacity-75" />
                        <div className="skills-stage-spotlight pointer-events-none absolute inset-0 z-0 opacity-0 group-hover/stage:opacity-100" />
                        <div
                            className="profile-aurora-blob pointer-events-none absolute -top-24 -left-20 w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full blur-[115px] z-0"
                            style={{
                                background:
                                    'radial-gradient(circle, rgba(251,113,133,0.34) 0%, rgba(244,63,94,0.12) 55%, transparent 75%)',
                            }}
                        />
                        <div
                            className="profile-aurora-blob--alt pointer-events-none absolute -bottom-28 -right-16 w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full blur-[120px] z-0"
                            style={{
                                background:
                                    'radial-gradient(circle, rgba(112,214,255,0.3) 0%, rgba(192,132,252,0.12) 55%, transparent 75%)',
                            }}
                        />
                        <div
                            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] z-10"
                            style={{
                                background:
                                    'linear-gradient(90deg, transparent, rgba(251,113,133,0.75), rgba(112,214,255,0.65), transparent)',
                            }}
                        />
                    </>
                )}

                {/* Atmospheric Holographic Stage Backdrop Layers (The Journey — Page 07) */}
                {isExperiencePage && (
                    <>
                        <div className="journey-stage-grid pointer-events-none absolute inset-0 z-0 opacity-75" />
                        <div className="journey-stage-spotlight pointer-events-none absolute inset-0 z-0 opacity-0 group-hover/stage:opacity-100" />
                        <div
                            className="profile-aurora-blob pointer-events-none absolute -top-24 -left-20 w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full blur-[115px] z-0"
                            style={{
                                background:
                                    'radial-gradient(circle, rgba(52,211,153,0.36) 0%, rgba(16,185,129,0.12) 55%, transparent 75%)',
                            }}
                        />
                        <div
                            className="profile-aurora-blob--alt pointer-events-none absolute -bottom-28 -right-16 w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full blur-[120px] z-0"
                            style={{
                                background:
                                    'radial-gradient(circle, rgba(56,189,248,0.32) 0%, rgba(192,132,252,0.12) 55%, transparent 75%)',
                            }}
                        />
                        <div
                            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] z-10"
                            style={{
                                background:
                                    'linear-gradient(90deg, transparent, rgba(52,211,153,0.75), rgba(56,189,248,0.65), transparent)',
                            }}
                        />
                    </>
                )}

                {/* Atmospheric Holographic Stage Backdrop Layers (Synchronize — Page 08) */}
                {isContactPage && (
                    <>
                        <div className="contact-stage-grid pointer-events-none absolute inset-0 z-0 opacity-75" />
                        <div className="contact-stage-spotlight pointer-events-none absolute inset-0 z-0 opacity-0 group-hover/stage:opacity-100" />
                        <div
                            className="profile-aurora-blob pointer-events-none absolute -top-24 -left-20 w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full blur-[115px] z-0"
                            style={{
                                background:
                                    'radial-gradient(circle, rgba(251,191,36,0.34) 0%, rgba(245,158,11,0.12) 55%, transparent 75%)',
                            }}
                        />
                        <div
                            className="profile-aurora-blob--alt pointer-events-none absolute -bottom-28 -right-16 w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full blur-[120px] z-0"
                            style={{
                                background:
                                    'radial-gradient(circle, rgba(56,189,248,0.34) 0%, rgba(168,85,247,0.12) 55%, transparent 75%)',
                            }}
                        />
                        <div
                            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] z-10"
                            style={{
                                background:
                                    'linear-gradient(90deg, transparent, rgba(251,191,36,0.75), rgba(56,189,248,0.7), transparent)',
                            }}
                        />
                    </>
                )}

                {/* Atmospheric Holographic Stage Backdrop Layers (Achievements — Page 09) */}
                {isAchievementsPage && (
                    <>
                        <div className="achievements-stage-grid pointer-events-none absolute inset-0 z-0 opacity-75" />
                        <div className="achievements-stage-spotlight pointer-events-none absolute inset-0 z-0 opacity-0 group-hover/stage:opacity-100" />
                        <div
                            className="profile-aurora-blob pointer-events-none absolute -top-24 -left-20 w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full blur-[115px] z-0"
                            style={{
                                background:
                                    'radial-gradient(circle, rgba(96,165,250,0.36) 0%, rgba(59,130,246,0.12) 55%, transparent 75%)',
                            }}
                        />
                        <div
                            className="profile-aurora-blob--alt pointer-events-none absolute -bottom-28 -right-16 w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full blur-[120px] z-0"
                            style={{
                                background:
                                    'radial-gradient(circle, rgba(251,191,36,0.28) 0%, rgba(56,189,248,0.12) 55%, transparent 75%)',
                            }}
                        />
                        <div
                            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] z-10"
                            style={{
                                background:
                                    'linear-gradient(90deg, transparent, rgba(96,165,250,0.75), rgba(251,191,36,0.65), transparent)',
                            }}
                        />
                    </>
                )}

                {/* Luminous Top Accent Bar */}
                <div
                    className={`relative z-10 w-24 sm:w-32 h-1.5 mx-auto mb-6 sm:mb-8 rounded-full overflow-hidden ${
                        hasAtmosphericStage ? 'profile-top-beam' : ''
                    }`}
                    style={{
                        background: 'rgba(255,255,255,0.06)',
                        boxShadow: hasAtmosphericStage
                            ? `0 0 20px ${theme.color}80`
                            : undefined,
                    }}
                >
                    <motion.div
                        className="h-full rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                        style={{
                            originX: 0.5,
                            background: isProfilePage
                                ? 'linear-gradient(90deg, #38bdf8, #a5f3fc, #c084fc)'
                                : isProjectsPage
                                  ? 'linear-gradient(90deg, #c084fc, #38bdf8, #34d399)'
                                  : isSkillsPage
                                    ? 'linear-gradient(90deg, #fb7185, #c084fc, #70d6ff)'
                                    : isExperiencePage
                                      ? 'linear-gradient(90deg, #34d399, #38bdf8, #c084fc)'
                                      : isContactPage
                                        ? 'linear-gradient(90deg, #fbbf24, #fde68a, #38bdf8)'
                                        : isAchievementsPage
                                          ? 'linear-gradient(90deg, #fbbf24, #60a5fa, #38bdf8)'
                                          : theme.color,
                        }}
                    />
                </div>

                {/* Subtle Holographic Corner Accents */}
                <span className="reveal-corner reveal-corner--tl" style={{ color: theme.color }} />
                <span className="reveal-corner reveal-corner--tr" style={{ color: theme.color }} />
                <span className="reveal-corner reveal-corner--bl" style={{ color: theme.color }} />
                <span className="reveal-corner reveal-corner--br" style={{ color: theme.color }} />

                {/* Centered Module Header */}
                <div className="relative z-10 text-center max-w-3xl mx-auto">
                    <motion.div
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        whileHover={isProfilePage ? { scale: 1.04 } : undefined}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-4 backdrop-blur-md"
                        style={{
                            background: theme.pillBg,
                            borderColor: theme.border,
                            color: theme.color,
                            boxShadow: isProfilePage
                                ? '0 0 24px rgba(112, 214, 255, 0.22)'
                                : undefined,
                        }}
                    >
                        <motion.span
                            animate={isProfilePage ? { rotate: [0, 18, -14, 0] } : undefined}
                            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                            className="inline-flex"
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                        </motion.span>
                        <span className="text-[10px] font-black uppercase tracking-[0.26em]">
                            Chapter {chapterNum} · {tile.badge}
                        </span>
                    </motion.div>

                    <motion.h1
                        className={`text-3xl sm:text-5xl md:text-6xl font-black mb-4 tracking-tight leading-[1.1] ${
                            isProfilePage
                                ? 'profile-prismatic-heading'
                                : `bg-gradient-to-r ${theme.gradientText} bg-clip-text text-transparent`
                        }`}
                        style={
                            isProfilePage
                                ? { filter: 'drop-shadow(0 0 26px rgba(112, 214, 255, 0.34))' }
                                : undefined
                        }
                        initial={{ y: 16, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.08 }}
                    >
                        {tile.title}
                    </motion.h1>

                    <motion.p
                        initial={{ y: 14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.14 }}
                        className="text-white/65 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed"
                    >
                        {tile.desc}
                    </motion.p>
                </div>

                {/* Centered Module Body */}
                <div className="relative z-10 w-full flex flex-col items-center">{renderContent()}</div>
            </motion.div>

            {/* Ambient Stage Glows */}
            <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
                <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-cyan-500/20 to-transparent blur-3xl" />
                <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-purple-500/20 to-transparent blur-3xl" />
            </div>

            <div
                className="fixed -bottom-[30%] -right-[15%] w-[600px] sm:w-[800px] h-[600px] sm:h-[800px] rounded-full blur-[160px] opacity-10 pointer-events-none"
                style={{ background: theme.accent }}
            />
            <div
                className="fixed -top-[20%] -left-[10%] w-[450px] sm:w-[600px] h-[450px] sm:h-[600px] rounded-full blur-[140px] opacity-5 pointer-events-none"
                style={{ background: theme.accent }}
            />
        </motion.div>
    );
}
