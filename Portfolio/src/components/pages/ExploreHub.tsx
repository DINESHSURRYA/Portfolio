import { useState, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    User,
    FolderGit2,
    Cpu,
    Compass,
    Send,
    Award,
    ArrowUpRight,
    FileText,
    Download,
    Sparkles,
} from 'lucide-react';
import { bentoTiles, RESUME_URL, type SectionKey } from '../../data/portfolioData';
import { ClickSpark } from '../reactbits/ClickSpark';
import { DecryptedText } from '../reactbits/DecryptedText';
import { ElectricBorder } from '../reactbits/ElectricBorder';
import { SpotlightCard } from '../reactbits/SpotlightCard';
import { playClickSound, playHoverSound, triggerPing } from '../../logic/audioEngine';

interface TileVisualTheme {
    color: string;
    border: string;
    spotlight: string;
    badgeBg: string;
    icon: typeof User;
}

const TILE_THEMES: Record<SectionKey, TileVisualTheme> = {
    profile: {
        color: '#70d6ff',
        border: 'rgba(112, 214, 255, 0.58)',
        spotlight: 'rgba(112, 214, 255, 0.24)',
        badgeBg: 'rgba(112, 214, 255, 0.14)',
        icon: User,
    },
    projects: {
        color: '#c084fc',
        border: 'rgba(192, 132, 252, 0.58)',
        spotlight: 'rgba(192, 132, 252, 0.24)',
        badgeBg: 'rgba(192, 132, 252, 0.14)',
        icon: FolderGit2,
    },
    skills: {
        color: '#fb7185',
        border: 'rgba(251, 113, 133, 0.58)',
        spotlight: 'rgba(251, 113, 133, 0.24)',
        badgeBg: 'rgba(251, 113, 133, 0.14)',
        icon: Cpu,
    },
    experience: {
        color: '#4ade80',
        border: 'rgba(74, 222, 128, 0.58)',
        spotlight: 'rgba(74, 222, 128, 0.24)',
        badgeBg: 'rgba(74, 222, 128, 0.14)',
        icon: Compass,
    },
    contact: {
        color: '#fbbf24',
        border: 'rgba(251, 191, 36, 0.58)',
        spotlight: 'rgba(251, 191, 36, 0.24)',
        badgeBg: 'rgba(251, 191, 36, 0.14)',
        icon: Send,
    },
    achievements: {
        color: '#60a5fa',
        border: 'rgba(96, 165, 250, 0.58)',
        spotlight: 'rgba(96, 165, 250, 0.24)',
        badgeBg: 'rgba(96, 165, 250, 0.14)',
        icon: Award,
    },
};

export function ExploreHub() {
    const navigate = useNavigate();
    const [activeTileKey, setActiveTileKey] = useState<string | null>(null);

    const sparkColor =
        activeTileKey && activeTileKey !== 'resume'
            ? TILE_THEMES[activeTileKey as SectionKey]?.color || '#70d6ff'
            : '#70d6ff';

    return (
        <motion.div
            className="min-h-screen w-full flex flex-col items-center justify-center py-28 px-6 sm:px-10 relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Refined Hub Header */}
            <motion.div
                className="text-center mb-10 max-w-2xl"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
            >
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/10 mb-3">
                    <Sparkles className="w-3 h-3 text-cyan-300" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-200/80">
                        <DecryptedText text="Command Hub" trigger={true} speed={26} />
                    </span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-white via-cyan-100 to-purple-200 bg-clip-text text-transparent">
                    Explore DS_66
                </h1>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <motion.button
                        type="button"
                        whileHover={{ scale: 1.04, y: -1 }}
                        whileTap={{ scale: 0.96 }}
                        onMouseEnter={() => playHoverSound()}
                        onClick={() => {
                            playClickSound();
                            navigate('/kite');
                        }}
                        className="btn-sheen-sweep inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/12 border border-cyan-300/38 hover:border-cyan-300/68 hover:bg-cyan-400/22 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-200 transition-all shadow-[0_0_20px_rgba(112,214,255,0.2)]"
                    >
                        <span>Quick Recruiter View · 1-Page Dossier</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                    </motion.button>
                </div>
            </motion.div>

            {/* Symmetrical 3-Column React Bits ElectricBorder + 3D Spotlight Glass Bento Grid */}
            <ClickSpark
                sparkColor={sparkColor}
                sparkSize={12}
                sparkRadius={28}
                sparkCount={10}
                duration={440}
                className="flex justify-center"
            >
                <div className="hub-bento-grid">
                    {bentoTiles.map((tile, index) => {
                        const theme = TILE_THEMES[tile.key] || TILE_THEMES.profile;
                        const Icon = theme.icon;
                        const isWide = tile.key === 'profile' || tile.key === 'achievements';
                        const chapterNum = String(index + 4).padStart(2, '0');
                        const isTileActive = activeTileKey === tile.key;

                        return (
                            <motion.div
                                key={tile.key}
                                className={isWide ? 'hub-card--span-2 h-full' : 'h-full'}
                                initial={{ opacity: 0, y: 26, scale: 0.95, filter: 'blur(6px)' }}
                                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                                transition={{
                                    delay: index * 0.06,
                                    duration: 0.55,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                            >
                                <ElectricBorder
                                    color={theme.color}
                                    active={isTileActive}
                                    speed={1.2}
                                    chaos={0.13}
                                    thickness={2}
                                    borderRadius={26}
                                    className="h-full"
                                >
                                    <SpotlightCard
                                        spotlightColor={theme.spotlight}
                                        accentColor={theme.color}
                                        active={isTileActive}
                                        tiltAmplitude={5.5}
                                        onMouseEnter={() => {
                                            setActiveTileKey(tile.key);
                                            playHoverSound();
                                        }}
                                        onMouseLeave={() => setActiveTileKey(null)}
                                        onClick={() => {
                                            playClickSound();
                                            triggerPing(540 + index * 65, 0.05, 0.34, 'sine');
                                            navigate(`/module/${index + 1}`);
                                        }}
                                        className="hub-card !p-6 sm:!p-7 rounded-[26px] h-full group cursor-pointer"
                                        style={
                                            {
                                                borderColor: isTileActive
                                                    ? theme.border
                                                    : 'rgba(255, 255, 255, 0.1)',
                                                boxShadow: isTileActive
                                                    ? `0 24px 60px rgba(0, 0, 0, 0.62), 0 0 44px ${theme.color}2c, inset 0 1px 0 rgba(255, 255, 255, 0.18)`
                                                    : '0 18px 45px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                                            } as CSSProperties
                                        }
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="reveal-corner reveal-corner--tl transition-opacity duration-300"
                                            style={{
                                                color: theme.color,
                                                opacity: isTileActive ? 0.95 : 0.2,
                                            }}
                                        />
                                        <span
                                            aria-hidden="true"
                                            className="reveal-corner reveal-corner--br transition-opacity duration-300"
                                            style={{
                                                color: theme.color,
                                                opacity: isTileActive ? 0.95 : 0.2,
                                            }}
                                        />

                                        {/* Top Row: Icon + Badge + Chapter Arrow */}
                                        <div className="relative z-10 flex items-center justify-between gap-3 mb-5">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="hub-card-icon"
                                                    style={{
                                                        color: theme.color,
                                                        borderColor: isTileActive
                                                            ? theme.border
                                                            : `${theme.color}40`,
                                                        background: theme.badgeBg,
                                                        boxShadow: isTileActive
                                                            ? `0 0 22px ${theme.color}50`
                                                            : 'none',
                                                    }}
                                                >
                                                    <Icon className="w-4 h-4" />
                                                </div>
                                                <span
                                                    className="text-[10px] font-black uppercase tracking-[0.26em]"
                                                    style={{ color: theme.color }}
                                                >
                                                    <DecryptedText
                                                        text={tile.badge}
                                                        trigger={true}
                                                        speed={24}
                                                    />
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-2 text-white/35 group-hover:text-white transition-colors">
                                                <span className="font-mono text-[10px] tracking-[0.2em]">
                                                    <DecryptedText
                                                        text={chapterNum}
                                                        trigger={true}
                                                        speed={28}
                                                    />
                                                </span>
                                                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="relative z-10">
                                            <h3
                                                className="text-2xl sm:text-[28px] font-black tracking-tight text-white mb-2.5 transition-transform duration-300 group-hover:translate-x-1"
                                                style={{
                                                    textShadow: isTileActive
                                                        ? `0 0 22px ${theme.color}48`
                                                        : 'none',
                                                }}
                                            >
                                                {tile.title}
                                            </h3>
                                            <p className="text-white/55 text-sm leading-relaxed group-hover:text-white/80 transition-colors">
                                                {tile.desc}
                                            </p>
                                        </div>

                                        {/* Bottom Accent Line */}
                                        <div
                                            className="relative z-10 mt-5 h-[1.5px] rounded-full transition-all duration-500"
                                            style={{
                                                width: isTileActive ? '96px' : '40px',
                                                opacity: isTileActive ? 1 : 0.45,
                                                background: theme.color,
                                                boxShadow: isTileActive
                                                    ? `0 0 12px ${theme.color}`
                                                    : 'none',
                                            }}
                                        />

                                        {/* Ambient Corner Aura */}
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute -bottom-12 -right-12 w-36 h-36 rounded-full blur-3xl transition-opacity duration-500"
                                            style={{
                                                background: theme.color,
                                                opacity: isTileActive ? 0.28 : 0.04,
                                            }}
                                        />
                                    </SpotlightCard>
                                </ElectricBorder>
                            </motion.div>
                        );
                    })}

                    {/* Dedicated Resume CV Quick Card — balances the 3-column bento grid cleanly */}
                    <motion.div
                        className="h-full"
                        initial={{ opacity: 0, y: 26, scale: 0.95, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                        transition={{ delay: 0.38, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <ElectricBorder
                            color="#70d6ff"
                            active={activeTileKey === 'resume'}
                            speed={1.2}
                            chaos={0.13}
                            thickness={2}
                            borderRadius={26}
                            className="h-full"
                        >
                            <SpotlightCard
                                spotlightColor="rgba(112, 214, 255, 0.24)"
                                accentColor="#70d6ff"
                                active={activeTileKey === 'resume'}
                                tiltAmplitude={5.5}
                                onMouseEnter={() => {
                                    setActiveTileKey('resume');
                                    playHoverSound();
                                }}
                                onMouseLeave={() => setActiveTileKey(null)}
                                className="hub-card !p-6 sm:!p-7 rounded-[26px] h-full group"
                                style={
                                    {
                                        borderColor:
                                            activeTileKey === 'resume'
                                                ? 'rgba(112, 214, 255, 0.6)'
                                                : 'rgba(255, 255, 255, 0.1)',
                                        boxShadow:
                                            activeTileKey === 'resume'
                                                ? '0 24px 60px rgba(0, 0, 0, 0.62), 0 0 44px rgba(112, 214, 255, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.18)'
                                                : '0 18px 45px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                                    } as CSSProperties
                                }
                            >
                                <div className="relative z-10 flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="hub-card-icon text-cyan-300 border-cyan-300/35 bg-cyan-400/12">
                                            <FileText className="w-4 h-4" />
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-[0.26em] text-cyan-300">
                                            <DecryptedText text="Dossier" trigger={true} speed={24} />
                                        </span>
                                    </div>
                                    <span className="font-mono text-[10px] tracking-[0.2em] text-white/40">
                                        PDF
                                    </span>
                                </div>

                                <div className="relative z-10 mb-5">
                                    <h3 className="text-2xl font-black tracking-tight text-white mb-1.5">
                                        Resume CV
                                    </h3>
                                    <p className="text-white/55 text-xs leading-relaxed">
                                        Dinesh Surrya G · Full-Stack &amp; AI Engineer
                                    </p>
                                </div>

                                <div className="relative z-10 flex gap-2.5">
                                    <a
                                        href={RESUME_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => playClickSound()}
                                        className="btn-sheen-sweep flex-1 py-2.5 px-3 rounded-xl font-bold text-xs text-[#050b1d] bg-gradient-to-r from-cyan-300 via-sky-200 to-purple-300 flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(112,214,255,0.3)] hover:shadow-[0_0_28px_rgba(112,214,255,0.55)] transition-shadow"
                                    >
                                        <FileText className="w-3.5 h-3.5" /> View
                                    </a>
                                    <a
                                        href={RESUME_URL}
                                        download="Dinesh_Surrya_Resume.pdf"
                                        onClick={() => playClickSound()}
                                        className="flex-1 py-2.5 px-3 rounded-xl font-bold text-xs text-white/80 bg-white/[0.06] border border-white/12 hover:bg-white/[0.12] hover:text-white flex items-center justify-center gap-1.5 transition-all"
                                    >
                                        <Download className="w-3.5 h-3.5" /> Save
                                    </a>
                                </div>
                            </SpotlightCard>
                        </ElectricBorder>
                    </motion.div>
                </div>
            </ClickSpark>
        </motion.div>
    );
}
