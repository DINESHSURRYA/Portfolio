import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
    ExternalLink,
    Github,
    Images,
    Play,
    RotateCcw,
    X,
} from 'lucide-react';
import type { ProjectData } from '../../data/portfolioData';
import { playClickSound, playHoverSound } from '../../logic/audioEngine';

interface ProjectMediaPreviewProps {
    project: ProjectData;
    isHovered: boolean;
    fallbackVideoUrl?: string;
    onOpenDemo?: () => void;
    heightClass?: string;
}

/**
 * Interactive Project Card Banner:
 * - Default state: Displays the project's custom cover artwork.
 * - Hover on projects with a real demo (e.g. EcoCart):
 *   1) Instantly plays an animated Ken-Burns sneak-peek reel of real upright demo screenshots
 *   2) Streams the muted YouTube demo preview upright inside the card once buffered
 *   3) Shows a live "Demo Sneak Peek" indicator & clickable "Watch Full Demo" action
 * - Hover on other projects: Plays the ambient fallback background loop when provided.
 */
/**
 * Mounted only while hovered so screenshot cycling & YouTube buffer state reset cleanly on each hover.
 */
function HoverDemoReel({ project }: { project: ProjectData }) {
    const [shotIdx, setShotIdx] = useState(0);
    const [ytReady, setYtReady] = useState(false);

    const screenshots = project.screenshots ?? [];
    const isRotatedDemo = project.demoRotateDeg === -90;
    const activeShot = screenshots[shotIdx % Math.max(screenshots.length, 1)];

    useEffect(() => {
        if (screenshots.length <= 1) return;
        const timer = window.setInterval(() => {
            setShotIdx((prev) => (prev + 1) % screenshots.length);
        }, 1650);
        return () => window.clearInterval(timer);
    }, [screenshots.length]);

    return (
        <motion.div
            key="demo-sneak-peek"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
            className="absolute inset-0 overflow-hidden bg-[#050b1d]"
        >
            {/* Instant Animated Upright Screenshot Reel (zero black frame while video buffers) */}
            {activeShot && (
                <AnimatePresence mode="sync">
                    <motion.img
                        key={activeShot.src}
                        src={activeShot.src}
                        alt={`${project.title} — ${activeShot.label}`}
                        initial={{ opacity: 0, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1.0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.65, ease: 'easeOut' }}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </AnimatePresence>
            )}

            {/* Live Muted Autoplaying YouTube Sneak Peek (rotated upright if Short was filmed sideways) */}
            {project.youtubeId && (
                <div
                    className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700 ${
                        ytReady ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                    <iframe
                        src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${project.youtubeId}&controls=0&modestbranding=1&rel=0&playsinline=1&iv_load_policy=3${
                            project.demoStartSec ? `&start=${project.demoStartSec}` : ''
                        }`}
                        title={`${project.title} demo sneak peek`}
                        allow="autoplay; encrypted-media; picture-in-picture"
                        onLoad={() => {
                            window.setTimeout(() => setYtReady(true), 700);
                        }}
                        className={
                            isRotatedDemo
                                ? 'pointer-events-none absolute top-1/2 left-1/2 w-[250px] sm:w-[290px] h-[520px] sm:h-[600px] -translate-x-1/2 -translate-y-1/2 -rotate-90 scale-[1.12] border-0'
                                : 'pointer-events-none absolute inset-0 w-full h-full scale-[1.14] border-0'
                        }
                    />
                </div>
            )}

            {/* Animated Neon Sneak-Peek Progress Strip */}
            <motion.div
                className="pointer-events-none absolute bottom-0 inset-x-0 h-[2.5px] z-20"
                style={{
                    background: 'linear-gradient(90deg, #34d399, #38bdf8, #c084fc)',
                }}
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            />
        </motion.div>
    );
}

export function ProjectMediaPreview({
    project,
    isHovered,
    fallbackVideoUrl,
    onOpenDemo,
    heightClass = 'h-44 sm:h-52',
}: ProjectMediaPreviewProps) {
    const screenshots = project.screenshots ?? [];
    const hasCustomDemo = Boolean(project.youtubeId || screenshots.length > 0);

    return (
        <div
            onClick={() => {
                if (hasCustomDemo && onOpenDemo) {
                    playClickSound();
                    onOpenDemo();
                }
            }}
            className={`relative ${heightClass} w-full overflow-hidden bg-[#040917] ${
                hasCustomDemo && onOpenDemo ? 'cursor-pointer' : ''
            }`}
        >
            {/* Base Cover Image (always underneath for zero-flicker transitions) */}
            <img
                src={project.image}
                alt={project.title}
                className={`w-full h-full object-cover transition-all duration-700 ${
                    isHovered && hasCustomDemo
                        ? 'opacity-30 scale-105'
                        : 'opacity-85 group-hover:scale-105 group-hover:opacity-95'
                }`}
            />

            {/* Custom Demo Sneak-Peek Layer (Screenshot Motion Reel + Live Muted YouTube Demo) */}
            {hasCustomDemo ? (
                <AnimatePresence>
                    {isHovered && <HoverDemoReel project={project} />}
                </AnimatePresence>
            ) : (
                isHovered &&
                fallbackVideoUrl && (
                    <video
                        src={fallbackVideoUrl}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover opacity-80 scale-105 transition-transform duration-700"
                    />
                )
            )}

            {/* Bottom Legibility Vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070d22] via-[#070d22]/20 to-transparent" />

            {/* Bottom Sneak-Peek & Watch Demo Badges for Custom Demo Projects */}
            {hasCustomDemo && (
                <div className="absolute bottom-3 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
                    <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full backdrop-blur-md text-[10px] font-black uppercase tracking-[0.18em] transition-all ${
                            isHovered
                                ? 'bg-emerald-500/25 border border-emerald-400/55 text-emerald-200 shadow-[0_0_16px_rgba(52,211,153,0.45)]'
                                : 'bg-[#050b1d]/80 border border-emerald-400/30 text-emerald-300/90'
                        }`}
                    >
                        <span
                            className={`w-1.5 h-1.5 rounded-full bg-emerald-400 ${
                                isHovered ? 'animate-ping' : 'animate-pulse'
                            }`}
                        />
                        {isHovered ? 'Demo Sneak Peek' : 'Hover for Demo'}
                    </span>

                    {onOpenDemo && (
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                playClickSound();
                                onOpenDemo();
                            }}
                            onMouseEnter={() => playHoverSound()}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#050b1d]/85 hover:bg-emerald-400/25 border border-white/20 hover:border-emerald-300/60 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-all"
                        >
                            <Play size={10} className="fill-emerald-300 text-emerald-300" />
                            <span>Full Demo</span>
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}

interface ProjectDemoModalProps {
    project: ProjectData | null;
    onClose: () => void;
}

/**
 * Inner modal body keyed by project.id so view mode, screenshot index, and rotation
 * always reset cleanly when opening a different project.
 */
function ProjectDemoModalBody({
    project,
    onClose,
}: {
    project: ProjectData;
    onClose: () => void;
}) {
    const [viewMode, setViewMode] = useState<'video' | 'screenshots'>('video');
    const [selectedShot, setSelectedShot] = useState(0);
    const [rotateUpright, setRotateUpright] = useState(true);

    const screenshots = project.screenshots ?? [];
    const shouldRotate = Boolean(project.demoRotateDeg === -90 && rotateUpright);
    const activeScreenshot = screenshots[selectedShot] ?? screenshots[0];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-[28px] p-[1.5px] bg-gradient-to-br from-emerald-400/60 via-cyan-300/35 to-purple-400/55 shadow-[0_32px_100px_rgba(0,0,0,0.85)]"
        >
            <div className="relative rounded-[26.5px] bg-[#071028]/95 backdrop-blur-2xl p-5 sm:p-7 overflow-hidden">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="text-left">
                        <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-emerald-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Project Demo Theater
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-0.5">
                            {project.title}{' '}
                            <span className="text-xs sm:text-sm font-semibold text-white/45">
                                · {project.tag}
                            </span>
                        </h3>
                    </div>

                    <div className="flex items-center gap-2">
                        {screenshots.length > 0 && (
                            <div className="inline-flex p-1 rounded-xl bg-white/[0.05] border border-white/10">
                                <button
                                    type="button"
                                    onClick={() => {
                                        playClickSound();
                                        setViewMode('video');
                                    }}
                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                                        viewMode === 'video'
                                            ? 'bg-emerald-400/20 text-emerald-200 border border-emerald-400/40'
                                            : 'text-white/60 hover:text-white'
                                    }`}
                                >
                                    <Play size={12} /> Demo Video
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        playClickSound();
                                        setViewMode('screenshots');
                                    }}
                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                                        viewMode === 'screenshots'
                                            ? 'bg-cyan-400/20 text-cyan-200 border border-cyan-400/40'
                                            : 'text-white/60 hover:text-white'
                                    }`}
                                >
                                    <Images size={12} /> Screenshots ({screenshots.length})
                                </button>
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={() => {
                                playClickSound();
                                onClose();
                            }}
                            aria-label="Close demo preview"
                            className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/12 hover:border-rose-400/50 hover:bg-rose-500/15 text-white/75 hover:text-white flex items-center justify-center transition-all"
                        >
                            <X size={16} />
                        </button>
                    </div>
                </div>

                {/* Media Stage */}
                {viewMode === 'video' && project.youtubeId ? (
                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#040917] border border-white/10 flex items-center justify-center">
                        <iframe
                            src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                            title={`${project.title} full demo video`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className={
                                shouldRotate
                                    ? 'w-[56.25%] h-[177.78%] -rotate-90 border-0'
                                    : 'w-full h-full border-0'
                            }
                        />

                        {project.demoRotateDeg === -90 && (
                            <button
                                type="button"
                                onClick={() => {
                                    playClickSound();
                                    setRotateUpright((v) => !v);
                                }}
                                className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#050b1d]/85 backdrop-blur-md border border-white/15 hover:border-emerald-300/55 text-[11px] font-bold text-white/85 hover:text-emerald-200 transition-all"
                            >
                                <RotateCcw size={12} />
                                {rotateUpright ? 'Original Vertical' : 'Rotate Upright'}
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="space-y-3">
                        {activeScreenshot && (
                            <div className="relative w-full aspect-[2/1] rounded-2xl overflow-hidden bg-[#040917] border border-white/10">
                                <img
                                    src={activeScreenshot.src}
                                    alt={`${project.title} — ${activeScreenshot.label}`}
                                    className="w-full h-full object-contain bg-[#040917]"
                                />
                                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#050b1d]/85 border border-emerald-400/35 text-[11px] font-bold text-emerald-200">
                                    {activeScreenshot.label}
                                </span>
                            </div>
                        )}

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            {screenshots.map((shot, idx) => (
                                <button
                                    key={shot.src}
                                    type="button"
                                    onClick={() => {
                                        playClickSound();
                                        setSelectedShot(idx);
                                    }}
                                    className={`relative rounded-xl overflow-hidden border transition-all text-left group ${
                                        selectedShot === idx
                                            ? 'border-emerald-400 ring-2 ring-emerald-400/35'
                                            : 'border-white/10 opacity-70 hover:opacity-100 hover:border-white/30'
                                    }`}
                                >
                                    <img
                                        src={shot.src}
                                        alt={shot.label}
                                        className="w-full h-16 sm:h-20 object-cover"
                                    />
                                    <div className="px-2 py-1 bg-[#050b1d]/90 text-[10px] font-bold text-white/80 truncate">
                                        {shot.label}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Footer Actions */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
                    <p className="text-xs text-white/60 max-w-lg text-left">
                        {project.desc}
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5">
                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => playClickSound()}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-400/18 border border-emerald-400/45 hover:bg-emerald-400/28 text-xs font-bold text-emerald-200 transition-all"
                            >
                                <Play size={13} /> Open on YouTube <ExternalLink size={12} />
                            </a>
                        )}
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => playClickSound()}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-500/15 border border-purple-400/35 hover:bg-purple-500/25 text-xs font-bold text-purple-100 transition-all"
                        >
                            <Github size={13} /> View Repo <ExternalLink size={12} />
                        </a>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

/**
 * Full-Screen Glassmorphic Demo Theater Modal:
 * Plays the project's YouTube demo upright (with rotation toggle) + browsable HD demo screenshots.
 */
export function ProjectDemoModal({ project, onClose }: ProjectDemoModalProps) {
    useEffect(() => {
        if (!project) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [project, onClose]);

    if (typeof document === 'undefined') return null;

    return createPortal(
        <AnimatePresence>
            {project && (
                <motion.div
                    key={`demo-modal-${project.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 z-[260] bg-[#030714]/86 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
                >
                    <ProjectDemoModalBody
                        key={project.id}
                        project={project}
                        onClose={onClose}
                    />
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}
