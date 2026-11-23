import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { motion, useInView } from 'framer-motion';
import {
    ArrowUp,
    ArrowUpRight,
    Check,
    Copy,
    Download,
    FileText,
    Github,
    GraduationCap,
    Mail,
    MapPin,
    Phone,
    Sparkles,
} from 'lucide-react';
import {
    CONTACT_EMAIL,
    GITHUB_REPOS_URL,
    RESUME_URL,
    SOCIAL_PROFILES,
} from '../../data/portfolioData';
import { ShinyText } from '../reactbits/ShinyText';
import { ProjectsShowcase } from './ProjectsShowcase';
import { TechStackShowcase } from './TechStackShowcase';
import { JourneyTimeline } from './JourneyTimeline';
import { AchievementsShowcase } from './AchievementsShowcase';
import { ContactShowcase } from './ContactShowcase';
import {
    CelestialAvatarCrest,
    HolographicName,
    ProfileFocusPillars,
    ProfileRoleTicker,
    ProfileTelemetryGrid,
} from './ProfileShowcase';
import { playClickSound, playHoverSound } from '../../logic/audioEngine';

function SectionHeader({
    eyebrow,
    title,
    accentHex,
    borderColor,
    bgColor,
    gradientClass,
}: {
    eyebrow: string;
    title: string;
    accentHex: string;
    borderColor: string;
    bgColor: string;
    gradientClass: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center mb-8 sm:mb-10"
        >
            <div
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border mb-3 backdrop-blur-md"
                style={{
                    color: accentHex,
                    borderColor,
                    background: bgColor,
                    boxShadow: `0 0 22px ${bgColor}`,
                }}
            >
                <Sparkles className="w-3 h-3" />
                <span className="text-[10px] font-black uppercase tracking-[0.26em]">
                    {eyebrow}
                </span>
            </div>
            <h2
                className={`text-2xl sm:text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r ${gradientClass} bg-clip-text text-transparent leading-tight`}
            >
                {title}
            </h2>
            <div
                className="mt-3 h-[2px] w-16 rounded-full"
                style={{
                    background: `linear-gradient(90deg, transparent, ${accentHex}, transparent)`,
                }}
            />
        </motion.div>
    );
}

const SKY_SECTIONS = [
    { id: 'sky-hero', label: 'Overview', accent: '#70d6ff' },
    { id: 'sky-stats', label: 'Impact', accent: '#38bdf8' },
    { id: 'sky-projects', label: 'Works', accent: '#c084fc' },
    { id: 'sky-skills', label: 'Stack', accent: '#fb7185' },
    { id: 'sky-journey', label: 'Journey', accent: '#4ade80' },
    { id: 'sky-achievements', label: 'Honors', accent: '#60a5fa' },
    { id: 'sky-contact', label: 'Contact', accent: '#fbbf24' },
] as const;

export function SkyPage() {
    const navUid = useId();
    const [emailCopied, setEmailCopied] = useState(false);
    const [activeSectionId, setActiveSectionId] = useState<string>('sky-hero');

    const statsSectionRef = useRef<HTMLDivElement>(null);
    const statsInView = useInView(statsSectionRef, { once: true, amount: 0.2 });

    // Live scroll-spy for the Flight Mode Quick-Jump Dossier Nav Bar
    useEffect(() => {
        let rafId = 0;

        const updateActiveSection = () => {
            rafId = 0;
            const probeY = window.innerHeight * 0.36;
            let currentId: string = SKY_SECTIONS[0].id;
            let bestDist = Number.POSITIVE_INFINITY;

            for (const sec of SKY_SECTIONS) {
                const el = document.getElementById(sec.id);
                if (!el) continue;
                const rect = el.getBoundingClientRect();
                if (rect.top <= probeY && rect.bottom >= probeY) {
                    currentId = sec.id;
                    break;
                }
                const dist = Math.abs(rect.top - probeY);
                if (dist < bestDist) {
                    bestDist = dist;
                    currentId = sec.id;
                }
            }
            setActiveSectionId((prev) => (prev === currentId ? prev : currentId));
        };

        const schedule = () => {
            if (!rafId) rafId = requestAnimationFrame(updateActiveSection);
        };

        updateActiveSection();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule, { passive: true });
        return () => {
            if (rafId) cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, []);

    const jumpToSection = (sectionId: string) => {
        playClickSound();
        setActiveSectionId(sectionId);
        const el = document.getElementById(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const ambientClouds = useMemo(
        () =>
            Array.from({ length: 6 }, (_, i) => ({
                id: i,
                width: `${420 + ((i * 110) % 450)}px`,
                height: `${240 + ((i * 80) % 280)}px`,
                left: `${(i * 23 + 8) % 88}%`,
                top: `${(i * 19 + 5) % 85}%`,
                duration: 28 + i * 5,
            })),
        []
    );

    const heroMotes = useMemo(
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

    const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--stage-x', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--stage-y', `${e.clientY - rect.top}px`);
    };

    const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    };

    const handleCopyEmail = () => {
        playClickSound();
        navigator.clipboard?.writeText(CONTACT_EMAIL).catch(() => {});
        setEmailCopied(true);
        window.setTimeout(() => setEmailCopied(false), 2200);
    };

    return (
        <div className="relative min-h-screen w-full bg-transparent overflow-x-clip selection:bg-cyan-500/30">
            {/* Soft Ambient Sky Glow */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden mix-blend-screen opacity-20">
                {ambientClouds.map((cloud) => (
                    <motion.div
                        key={cloud.id}
                        className="absolute bg-sky-500/10 blur-[120px] rounded-full"
                        style={{
                            width: cloud.width,
                            height: cloud.height,
                            left: cloud.left,
                            top: cloud.top,
                        }}
                        animate={{
                            x: [0, 60, 0],
                            y: [0, 35, 0],
                            scale: [1, 1.08, 1],
                        }}
                        transition={{
                            duration: cloud.duration,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                ))}
            </div>

            {/* Foreground Complete Dossier Content */}
            <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-8 md:px-10">
                {/* 1. HOLOGRAPHIC HERO STAGE — MATCHING PAGE 04 (WHO I AM) */}
                <section id="sky-hero" className="min-h-screen flex flex-col items-center justify-center text-center pt-24 sm:pt-28 pb-14 relative scroll-mt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        onMouseMove={handleStageMouseMove}
                        className="module-stage-card group/stage px-5 py-8 sm:px-10 sm:py-12 md:px-14 md:py-14 flex flex-col items-center"
                        style={{
                            boxShadow:
                                '0 28px 95px rgba(0,0,0,0.68), 0 0 130px rgba(112, 214, 255, 0.16), inset 0 1px 0 rgba(186, 230, 253, 0.2)',
                        }}
                    >
                        {/* Atmospheric Holographic Backdrop Layers */}
                        <div className="profile-stage-grid pointer-events-none absolute inset-0 z-0 opacity-70" />
                        <div className="profile-stage-spotlight pointer-events-none absolute inset-0 z-0 opacity-0 group-hover/stage:opacity-100" />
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
                        <div className="profile-scan-beam pointer-events-none absolute inset-x-0 top-0 h-28 z-0" />
                        <div
                            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] z-10"
                            style={{
                                background:
                                    'linear-gradient(90deg, transparent, rgba(112,214,255,0.75), rgba(192,132,252,0.6), transparent)',
                            }}
                        />

                        {/* Floating Stardust Motes Inside Hero Stage */}
                        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
                            {heroMotes.map((m) => (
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
                                        opacity: [0.18, 0.72, 0.18],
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

                        {/* Luminous Top Accent Bar with Laser Sweep */}
                        <div
                            className="relative z-10 w-24 sm:w-32 h-1.5 mx-auto mb-6 sm:mb-7 rounded-full overflow-hidden profile-top-beam shadow-[0_0_20px_rgba(112,214,255,0.5)]"
                            style={{ background: 'rgba(255,255,255,0.06)' }}
                        >
                            <motion.div
                                className="h-full rounded-full"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.85, ease: 'easeOut' }}
                                style={{
                                    originX: 0.5,
                                    background:
                                        'linear-gradient(90deg, #38bdf8, #a5f3fc, #c084fc)',
                                }}
                            />
                        </div>

                        {/* Holographic Corner Reticles */}
                        <span className="reveal-corner reveal-corner--tl text-cyan-300" />
                        <span className="reveal-corner reveal-corner--tr text-cyan-300" />
                        <span className="reveal-corner reveal-corner--bl text-purple-300" />
                        <span className="reveal-corner reveal-corner--br text-purple-300" />

                        {/* Chapter 10 Pill */}
                        <motion.div
                            whileHover={{ scale: 1.04 }}
                            className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/12 border border-cyan-300/40 text-cyan-200 mb-5 backdrop-blur-md shadow-[0_0_24px_rgba(112,214,255,0.22)]"
                        >
                            <motion.span
                                animate={{ rotate: [0, 18, -14, 0] }}
                                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                                className="inline-flex"
                            >
                                <Sparkles className="w-3.5 h-3.5" />
                            </motion.span>
                            <span className="text-[10px] font-black uppercase tracking-[0.26em]">
                                Chapter 10 · Flight Mode Dossier
                            </span>
                        </motion.div>

                        {/* Interactive Celestial Avatar Crest */}
                        <div className="relative z-10 mb-3">
                            <CelestialAvatarCrest />
                        </div>

                        {/* Kinetic Holographic Name + Flanked Shiny DS_66 + Role Ticker */}
                        <div className="relative z-10 flex flex-col items-center">
                            <HolographicName isRevealed={true} />

                            <div className="mt-2 flex items-center justify-center gap-3">
                                <motion.span
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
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
                                    animate={{ scaleX: 1 }}
                                    transition={{ duration: 0.7, delay: 0.25 }}
                                    style={{ originX: 0 }}
                                    className="h-[1px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-purple-300/75"
                                />
                            </div>

                            <ProfileRoleTicker />
                        </div>

                        <p className="relative z-10 max-w-2xl mx-auto mt-4 text-white/65 text-sm sm:text-base leading-relaxed">
                            Self-driven engineering student passionate about building reliable, scalable,
                            and impactful software with Java 17, Spring Boot, React 19, TypeScript, and
                            AI systems. Global Rank 985 in TCS CodeVita and 700+ LeetCode problems solved
                            with a 500+ day coding streak.
                        </p>

                        {/* Color-Coded Specialty Pillars */}
                        <div className="relative z-10 mt-5">
                            <ProfileFocusPillars isRevealed={true} />
                        </div>

                        {/* Quick Info Chips with One-Click Email Copy */}
                        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 mt-6 text-xs text-white/70">
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
                                <MapPin className="w-3.5 h-3.5 text-cyan-300 shrink-0" /> Namakkal · Coimbatore, TN
                            </span>
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                onMouseEnter={() => playHoverSound()}
                                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border transition-all break-all ${
                                    emailCopied
                                        ? 'bg-emerald-400/18 border-emerald-400/50 text-emerald-200'
                                        : 'bg-white/[0.04] border-white/10 hover:border-cyan-300/50 hover:text-cyan-200'
                                }`}
                            >
                                {emailCopied ? (
                                    <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                                ) : (
                                    <Mail className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                                )}
                                <span>{emailCopied ? 'Email Copied!' : CONTACT_EMAIL}</span>
                                {!emailCopied && <Copy className="w-3 h-3 opacity-55 shrink-0" />}
                            </button>
                            <a
                                href="tel:+919789255214"
                                onMouseEnter={() => playHoverSound()}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-cyan-300/45 hover:text-cyan-200 transition-colors"
                            >
                                <Phone className="w-3.5 h-3.5 text-cyan-300 shrink-0" /> (+91) 9789255214
                            </a>
                        </div>

                        {/* Primary Animated Resume & GitHub Actions */}
                        <div className="relative z-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5 mt-7 w-full sm:w-auto">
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
                                <FileText className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-6" />
                                <span>View Resume CV</span>
                                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </motion.a>
                            <motion.a
                                href={RESUME_URL}
                                download="Dinesh_Surrya_Resume.pdf"
                                onClick={() => playClickSound()}
                                onMouseEnter={() => playHoverSound()}
                                whileHover={{ scale: 1.04, y: -2 }}
                                whileTap={{ scale: 0.97 }}
                                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm text-white/90 bg-white/[0.06] border border-white/15 hover:bg-cyan-400/12 hover:border-cyan-300/55 hover:shadow-[0_0_28px_rgba(112,214,255,0.22)] backdrop-blur-md transition-all"
                            >
                                <Download className="w-4 h-4 text-cyan-300 transition-transform duration-300 group-hover:translate-y-0.5" />
                                <span>Download PDF</span>
                            </motion.a>
                            <motion.a
                                href={GITHUB_REPOS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => playClickSound()}
                                onMouseEnter={() => playHoverSound()}
                                whileHover={{ scale: 1.04, y: -2 }}
                                whileTap={{ scale: 0.97 }}
                                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm text-white/90 bg-white/[0.06] border border-white/15 hover:bg-purple-400/15 hover:border-purple-300/55 hover:shadow-[0_0_28px_rgba(192,132,252,0.24)] backdrop-blur-md transition-all"
                            >
                                <Github className="w-4 h-4 text-purple-300" />
                                <span>GitHub</span>
                                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                            </motion.a>
                        </div>

                        {/* Verified Social & Competitive Coding Profiles */}
                        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 mt-6">
                            {SOCIAL_PROFILES.map((profile) => (
                                <motion.a
                                    key={profile.id}
                                    href={profile.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onMouseEnter={() => playHoverSound()}
                                    onClick={() => playClickSound()}
                                    whileHover={{ y: -2, scale: 1.04 }}
                                    whileTap={{ scale: 0.96 }}
                                    className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-cyan-300/45 hover:bg-white/[0.09] text-[11px] font-semibold text-white/80 hover:text-white transition-all"
                                >
                                    <span
                                        className="w-1.5 h-1.5 rounded-full shrink-0"
                                        style={{
                                            background: profile.accent,
                                            boxShadow: `0 0 8px ${profile.accent}`,
                                        }}
                                    />
                                    <span>{profile.label}</span>
                                    <ArrowUpRight className="w-3 h-3 text-white/35 group-hover:text-cyan-300 transition-colors" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 6, 0] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="mt-10 flex flex-col items-center gap-2 opacity-60"
                    >
                        <span className="text-[9px] font-bold uppercase tracking-[0.42em] text-cyan-200">
                            Scroll to Explore Full Dossier
                        </span>
                        <div className="w-[1.5px] h-9 bg-gradient-to-b from-cyan-400/80 via-purple-400/40 to-transparent rounded-full" />
                    </motion.div>
                </section>

                {/* STICKY QUICK-JUMP DOSSIER SECTION BAR */}
                <nav
                    aria-label="Flight Mode section navigation"
                    className="sticky top-[70px] sm:top-[76px] z-[85] mx-auto w-fit max-w-full my-2"
                >
                    <div className="flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#060e24]/86 backdrop-blur-xl border border-white/14 shadow-[0_12px_36px_rgba(0,0,0,0.55)] overflow-x-auto custom-scrollbar">
                        {SKY_SECTIONS.map((sec) => {
                            const isSecActive = activeSectionId === sec.id;
                            return (
                                <button
                                    key={sec.id}
                                    type="button"
                                    onClick={() => jumpToSection(sec.id)}
                                    onMouseEnter={() => playHoverSound()}
                                    className="relative px-2.5 sm:px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] whitespace-nowrap transition-colors flex items-center gap-1.5"
                                    style={{
                                        color: isSecActive
                                            ? '#ffffff'
                                            : 'rgba(255, 255, 255, 0.55)',
                                    }}
                                >
                                    {isSecActive && (
                                        <motion.span
                                            layoutId={`sky-quickjump-${navUid}`}
                                            transition={{
                                                type: 'spring',
                                                stiffness: 400,
                                                damping: 32,
                                            }}
                                            className="absolute inset-0 rounded-full border"
                                            style={{
                                                background: `${sec.accent}24`,
                                                borderColor: `${sec.accent}70`,
                                                boxShadow: `0 0 16px ${sec.accent}38`,
                                            }}
                                        />
                                    )}
                                    <span
                                        className="relative z-10 w-1.5 h-1.5 rounded-full shrink-0"
                                        style={{
                                            background: sec.accent,
                                            opacity: isSecActive ? 1 : 0.45,
                                            boxShadow: isSecActive
                                                ? `0 0 8px ${sec.accent}`
                                                : 'none',
                                        }}
                                    />
                                    <span className="relative z-10">{sec.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </nav>

                {/* 2. 3D-TILT TELEMETRY STATS & EDUCATION — MATCHING PAGE 04 */}
                <section id="sky-stats" ref={statsSectionRef} className="py-12 sm:py-16 space-y-6 scroll-mt-28">
                    <SectionHeader
                        eyebrow="Telemetry · Highlights"
                        title="Impact & Education"
                        accentHex="#70d6ff"
                        borderColor="rgba(112, 214, 255, 0.4)"
                        bgColor="rgba(112, 214, 255, 0.12)"
                        gradientClass="from-white via-cyan-100 to-sky-300"
                    />

                    <ProfileTelemetryGrid isRevealed={statsInView} />

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        onMouseMove={handleCardMouseMove}
                        onMouseEnter={() => playHoverSound()}
                        className="hub-card !min-h-0 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-center text-center sm:text-left gap-4 sm:gap-5 group"
                        style={
                            {
                                '--card-spotlight': 'rgba(112, 214, 255, 0.2)',
                                '--card-border': 'rgba(112, 214, 255, 0.45)',
                                '--card-glow': 'rgba(112, 214, 255, 0.18)',
                            } as CSSProperties
                        }
                    >
                        <span className="reveal-corner reveal-corner--tl text-cyan-300" />
                        <span className="reveal-corner reveal-corner--br text-purple-300" />
                        <div className="relative z-10 w-14 h-14 rounded-2xl bg-cyan-400/12 border border-cyan-300/35 flex items-center justify-center text-cyan-300 shrink-0 shadow-[0_0_26px_rgba(112,214,255,0.24)] group-hover:scale-105 group-hover:-rotate-3 transition-transform">
                            <GraduationCap className="w-7 h-7" />
                        </div>
                        <div className="relative z-10">
                            <p className="text-[10px] font-black uppercase tracking-[0.28em] text-cyan-300/90">
                                Education · 2023 – 2027
                            </p>
                            <h3 className="text-lg sm:text-2xl font-black text-white mt-0.5">
                                Karpagam Institute of Technology, Coimbatore
                            </h3>
                            <p className="text-xs sm:text-sm text-white/65 mt-1">
                                B.E. in Electronics and Communication Engineering · CGPA:{' '}
                                <span className="text-cyan-200 font-bold">7.9 / 10.0</span>
                            </p>
                        </div>
                    </motion.div>
                </section>

                {/* 3. PROJECTS & EXTENSIONS — MATCHING PAGE 05 (SELECTED WORKS) */}
                <section id="sky-projects" className="py-12 sm:py-16 scroll-mt-28">
                    <SectionHeader
                        eyebrow="Creations · Repositories"
                        title="Selected Works"
                        accentHex="#c084fc"
                        borderColor="rgba(192, 132, 252, 0.42)"
                        bgColor="rgba(192, 132, 252, 0.12)"
                        gradientClass="from-white via-purple-100 to-fuchsia-300"
                    />

                    <ProjectsShowcase variant="sky" />
                </section>

                {/* 4. SPOTLIGHT TECHNICAL SKILLS ARSENAL — MATCHING PAGE 06 */}
                <section id="sky-skills" className="py-12 sm:py-16 scroll-mt-28">
                    <SectionHeader
                        eyebrow="Arsenal · Capabilities"
                        title="Tech Stack"
                        accentHex="#fb7185"
                        borderColor="rgba(251, 113, 133, 0.42)"
                        bgColor="rgba(251, 113, 133, 0.12)"
                        gradientClass="from-white via-rose-100 to-pink-300"
                    />

                    <TechStackShowcase variant="sky" />
                </section>

                {/* 5. LUMINOUS TIMELINE — MATCHING PAGE 07 (THE JOURNEY) */}
                <section id="sky-journey" className="py-12 sm:py-16 scroll-mt-28">
                    <SectionHeader
                        eyebrow="Timeline · 2023 – Present"
                        title="The Journey"
                        accentHex="#4ade80"
                        borderColor="rgba(74, 222, 128, 0.42)"
                        bgColor="rgba(74, 222, 128, 0.12)"
                        gradientClass="from-white via-emerald-100 to-green-300"
                    />

                    <JourneyTimeline variant="sky" />
                </section>

                {/* 6. ACHIEVEMENTS & CERTIFICATES — MATCHING PAGE 09 */}
                <section id="sky-achievements" className="py-12 sm:py-16 scroll-mt-28">
                    <SectionHeader
                        eyebrow="Verified Credentials"
                        title="Achievements & Certificates"
                        accentHex="#60a5fa"
                        borderColor="rgba(96, 165, 250, 0.42)"
                        bgColor="rgba(96, 165, 250, 0.12)"
                        gradientClass="from-white via-blue-100 to-cyan-300"
                    />

                    <AchievementsShowcase variant="sky" />
                </section>

                {/* 7. SYNCHRONIZE & DIRECT CONTACT — MATCHING PAGE 08 */}
                <section id="sky-contact" className="py-12 sm:py-16 scroll-mt-28">
                    <SectionHeader
                        eyebrow="Link · Direct Uplink"
                        title="Synchronize"
                        accentHex="#fbbf24"
                        borderColor="rgba(251, 191, 36, 0.42)"
                        bgColor="rgba(251, 191, 36, 0.12)"
                        gradientClass="from-white via-amber-100 to-yellow-300"
                    />

                    <ContactShowcase variant="sky" />
                </section>

                {/* 8. HOLOGRAPHIC FOOTER */}
                <footer className="relative pt-12 pb-28 sm:py-16 mt-6 flex flex-col items-center justify-center text-center gap-5">
                    <div
                        className="w-full max-w-md h-[1px]"
                        style={{
                            background:
                                'linear-gradient(90deg, transparent, rgba(112,214,255,0.45), rgba(192,132,252,0.45), transparent)',
                        }}
                    />
                    <div className="flex items-center gap-3 text-xs tracking-[0.26em] uppercase text-white/50 font-mono">
                        <span>© Dinesh Surrya G</span>
                        <span className="w-1 h-1 rounded-full bg-cyan-300/70" />
                        <ShinyText text="DS_66" speed={3} className="font-black tracking-[0.3em]" />
                    </div>
                    <motion.button
                        type="button"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        onMouseEnter={() => playHoverSound()}
                        onClick={() => {
                            playClickSound();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.06] border border-white/15 hover:border-cyan-300/55 hover:bg-cyan-400/12 hover:shadow-[0_0_24px_rgba(112,214,255,0.22)] text-xs font-bold uppercase tracking-[0.2em] text-white/85 hover:text-cyan-200 transition-all"
                    >
                        <ArrowUp className="w-3.5 h-3.5" /> Back to Top
                    </motion.button>
                </footer>
            </div>
        </div>
    );
}
