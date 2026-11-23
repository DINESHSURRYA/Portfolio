import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUp, Check } from 'lucide-react';
import { playClickSound, playHoverSound } from '../../logic/audioEngine';

interface CharacterGuide {
    name: string;
    avatar: string;
    accentHex: string;
    ringGradient: string;
    badge: string;
    message: string;
    /** CSS selector of the feature/button to glow & highlight (omit to show banner only, no ring/arrow) */
    targetSelector?: string;
    /** Label for the bouncing pointer badge */
    pointerLabel?: string;
    /** Preferred side for the pointer badge so it never overlaps nearby buttons */
    pointerPosition?: 'top' | 'bottom';
}

const PAGE_GUIDES: Record<string, CharacterGuide> = {
    '/': {
        name: 'Thorfinn',
        avatar: '/assets/guides/thorfinn.jpg',
        accentHex: '#fbbf24',
        ringGradient: 'from-amber-400 via-yellow-200 to-sky-300',
        badge: 'Thorfinn · Quest 01',
        message: 'Every true voyage starts with a single step. Tap the glowing Core Orb or press Enter to awaken DS_66.',
    },
    '/binary': {
        name: 'Luffy',
        avatar: '/assets/guides/luffy.jpg',
        accentHex: '#fb7185',
        ringGradient: 'from-red-500 via-amber-300 to-rose-400',
        badge: 'Monkey D. Luffy · Quest 02',
        message: 'Shishishi! Hover each orb to sense its secret — open The Footprint for deeds, or The Face Behind to unmask DS!',
        targetSelector: '[data-guide-target="reveal-explore"]',
        pointerLabel: 'Click Here',
        pointerPosition: 'bottom',
    },
    '/hub': {
        name: 'Ben 10',
        avatar: '/assets/guides/ben10.jpg',
        accentHex: '#4ade80',
        ringGradient: 'from-emerald-400 via-lime-300 to-green-500',
        badge: 'Ben 10 · Quest 03',
        message: "It's Hero Time! Pick any glowing tile to inspect his story, projects, or Resume CV — or use the arrow keys!",
        targetSelector: '.hub-card',
        pointerLabel: 'Click Here',
    },
    '/module/1': {
        name: 'Eren Yeager',
        avatar: '/assets/guides/eren.jpg',
        accentHex: '#34d399',
        ringGradient: 'from-emerald-500 via-teal-200 to-cyan-400',
        badge: 'Eren Yeager · Quest 04',
        message: 'Keep moving forward! Tap View Resume CV to inspect his dossier, or press → to see his creations.',
        targetSelector: 'a[href*="Resume.pdf"]',
        pointerLabel: 'Click Here',
    },
    '/module/2': {
        name: 'Gojo Satoru',
        avatar: '/assets/guides/gojo.jpg',
        accentHex: '#38bdf8',
        ringGradient: 'from-cyan-400 via-sky-200 to-violet-400',
        badge: 'Satoru Gojo · Quest 05',
        message: 'Impressive craftsmanship, right? Hover any project card for a live preview or jump straight to its GitHub repo.',
        targetSelector: '.journey-spotlight-card',
        pointerLabel: 'Explore',
    },
    '/module/3': {
        name: 'Naruto',
        avatar: '/assets/guides/naruto.jpg',
        accentHex: '#fb923c',
        ringGradient: 'from-orange-500 via-amber-300 to-yellow-200',
        badge: 'Naruto Uzumaki · Quest 06',
        message: 'Believe it! Glide across these glowing skill cards to check out his full-stack, cloud, and AI/ML jutsu!',
        targetSelector: '.journey-spotlight-card',
        pointerLabel: 'Explore',
    },
    '/module/4': {
        name: 'Tanjiro',
        avatar: '/assets/guides/tanjiro.jpg',
        accentHex: '#2dd4bf',
        ringGradient: 'from-teal-400 via-cyan-200 to-rose-400',
        badge: 'Tanjiro Kamado · Quest 07',
        message: 'Every milestone shapes the path ahead — scroll down to trace his full journey from 2023 to present!',
        targetSelector: '.journey-spotlight-card',
        pointerLabel: 'Timeline',
    },
    '/module/5': {
        name: 'Goku',
        avatar: '/assets/guides/goku.jpg',
        accentHex: '#facc15',
        ringGradient: 'from-yellow-400 via-amber-200 to-orange-500',
        badge: 'Son Goku · Quest 08',
        message: "Hey! Send him a quick message right here—it fires straight to his inbox—or grab his Resume CV and links!",
        targetSelector: 'form button[type="submit"]',
        pointerLabel: 'Send Now',
    },
    '/module/6': {
        name: 'Ichigo',
        avatar: '/assets/guides/ichigo.jpg',
        accentHex: '#60a5fa',
        ringGradient: 'from-sky-400 via-blue-200 to-indigo-500',
        badge: 'Ichigo Kurosaki · Quest 09',
        message: 'Solid proof of strength. Click any achievement or certificate tile to verify it directly on GitHub.',
        targetSelector: '.journey-spotlight-card',
        pointerLabel: 'Verify',
    },
    '/kite': {
        name: 'Sung Jin-Woo',
        avatar: '/assets/guides/sung-jinwoo.jpg',
        accentHex: '#a855f7',
        ringGradient: 'from-violet-500 via-cyan-300 to-purple-500',
        badge: 'Sung Jin-Woo · Quest 10',
        message: 'Arise. Flight Mode unlocked — open his Resume CV here or scroll down to inspect the complete dossier.',
        targetSelector: 'a[href*="Resume.pdf"]',
        pointerLabel: 'Click Here',
    },
};

interface HighlightRect {
    top: number;
    left: number;
    width: number;
    height: number;
}

/**
 * Character Guide Medallion — dynamically adapts portrait, halo, and aura color per page.
 */
function CharacterGuidePortrait({
    guide,
    size = 64,
}: {
    guide: CharacterGuide;
    size?: number;
}) {
    return (
        <motion.div
            className={`relative shrink-0 rounded-full p-[2.5px] bg-gradient-to-tr ${guide.ringGradient}`}
            style={{
                width: size,
                height: size,
                boxShadow: `0 0 26px ${guide.accentHex}88, 0 0 14px rgba(0, 242, 255, 0.25)`,
            }}
            animate={{ y: [0, -2.5, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
            {/* Outer subtle rotating mythic halo */}
            <motion.div
                className="pointer-events-none absolute -inset-1.5 rounded-full border border-dashed"
                style={{ borderColor: `${guide.accentHex}75` }}
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            />

            <div className="relative w-full h-full rounded-full overflow-hidden bg-[#071029] border border-white/25">
                <img
                    src={guide.avatar}
                    alt={guide.name}
                    className="w-full h-full object-cover object-top scale-105"
                />
                <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background: `linear-gradient(to top, rgba(7,16,41,0.35), transparent 55%, ${guide.accentHex}22)`,
                    }}
                />
            </div>

            {/* Crown Diamond Marker */}
            <span
                className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 border border-white/85"
                style={{
                    backgroundColor: guide.accentHex,
                    boxShadow: `0 0 10px ${guide.accentHex}`,
                }}
            />
        </motion.div>
    );
}

interface GuidanceBarProps {
    onTurnPage?: (direction: 1 | -1, targetPath: string) => void;
}

export function GuidanceBar({ onTurnPage: _onTurnPage }: GuidanceBarProps) {
    void _onTurnPage;
    const location = useLocation();
    const [activePath, setActivePath] = useState<string | null>(null);
    const [targetRect, setTargetRect] = useState<HighlightRect | null>(null);
    const [revealHighlightRect, setRevealHighlightRect] = useState<HighlightRect | null>(null);

    const active = activePath === location.pathname;
    const guide = PAGE_GUIDES[location.pathname] || PAGE_GUIDES['/'];
    const isBinaryPage = location.pathname === '/binary';

    const measureTarget = useCallback(() => {
        if (!guide.targetSelector) {
            setTargetRect(null);
            setRevealHighlightRect(null);
            return;
        }
        const el = document.querySelector(guide.targetSelector) as HTMLElement | null;
        if (!el) {
            setTargetRect(null);
            setRevealHighlightRect(null);
            return;
        }
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
            setTargetRect(null);
            setRevealHighlightRect(null);
            return;
        }
        const inView = rect.bottom > 20 && rect.top < window.innerHeight - 20;
        if (!inView) {
            setTargetRect(null);
            setRevealHighlightRect(null);
            return;
        }
        const measured = {
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
        };
        if (isBinaryPage) {
            setRevealHighlightRect(measured);
            setTargetRect(null);
        } else {
            setTargetRect(measured);
            setRevealHighlightRect(null);
        }
    }, [guide.targetSelector, isBinaryPage]);

    // On /binary, watch for the reveal dialog's Explore Hub button
    useEffect(() => {
        if (!isBinaryPage) return;

        const initTimer = window.setTimeout(measureTarget, 40);
        const poll = window.setInterval(measureTarget, 250);
        window.addEventListener('resize', measureTarget);
        window.addEventListener('scroll', measureTarget, { passive: true });

        return () => {
            window.clearTimeout(initTimer);
            window.clearInterval(poll);
            window.removeEventListener('resize', measureTarget);
            window.removeEventListener('scroll', measureTarget);
            setRevealHighlightRect(null);
        };
    }, [isBinaryPage, measureTarget]);

    // Track highlighted target on all other pages while guide is active
    useEffect(() => {
        if (isBinaryPage || !active || !guide.targetSelector) {
            return;
        }

        const initTimer = window.setTimeout(measureTarget, 30);
        const rafTick = window.setInterval(measureTarget, 350);
        window.addEventListener('resize', measureTarget);
        window.addEventListener('scroll', measureTarget, { passive: true });

        const onDocClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            if (guide.targetSelector && target?.closest(guide.targetSelector)) {
                setActivePath(null);
            }
        };
        document.addEventListener('click', onDocClick, true);

        return () => {
            window.clearTimeout(initTimer);
            window.clearInterval(rafTick);
            window.removeEventListener('resize', measureTarget);
            window.removeEventListener('scroll', measureTarget);
            document.removeEventListener('click', onDocClick, true);
            setTargetRect(null);
        };
    }, [active, isBinaryPage, measureTarget, guide.targetSelector]);

    const activeHighlight = isBinaryPage ? revealHighlightRect : active ? targetRect : null;
    const hasSpaceBelow = activeHighlight
        ? window.innerHeight - (activeHighlight.top + activeHighlight.height) > 54
        : true;
    const arrowAbove =
        guide.pointerPosition === 'bottom'
            ? !hasSpaceBelow
            : activeHighlight
              ? activeHighlight.top > 110
              : true;
    const pointerText = guide.pointerLabel || 'Click Here';

    // Hide the bottom speech banner on /binary while the reveal dialog is open
    const showBanner = active && !(isBinaryPage && revealHighlightRect !== null);

    return (
        <>
            {/* 1. LIVE PULSING SPOTLIGHT RING & BOUNCING "CLICK HERE" POINTER */}
            <AnimatePresence>
                {activeHighlight && (
                    <motion.div
                        key={`spotlight-${location.pathname}-${isBinaryPage ? 'reveal' : 'page'}`}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.35 }}
                        className="fixed z-[115] pointer-events-none"
                        style={{
                            top: activeHighlight.top - 7,
                            left: activeHighlight.left - 7,
                            width: activeHighlight.width + 14,
                            height: activeHighlight.height + 14,
                        }}
                    >
                        <motion.div
                            className="w-full h-full rounded-[22px] border-2"
                            style={{ borderColor: guide.accentHex }}
                            animate={{
                                boxShadow: [
                                    `0 0 18px ${guide.accentHex}99, inset 0 0 14px ${guide.accentHex}40`,
                                    `0 0 38px rgba(56, 189, 248, 0.85), inset 0 0 22px ${guide.accentHex}66`,
                                    `0 0 18px ${guide.accentHex}99, inset 0 0 14px ${guide.accentHex}40`,
                                ],
                                scale: [1, 1.02, 1],
                            }}
                            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
                        />

                        <motion.div
                            className={`absolute left-1/2 -translate-x-1/2 flex flex-col items-center ${
                                arrowAbove ? '-top-11' : '-bottom-11'
                            }`}
                            animate={{ y: arrowAbove ? [0, -7, 0] : [0, 7, 0] }}
                            transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <div
                                className="px-3 py-1 rounded-full text-[#050b1d] flex items-center gap-1 whitespace-nowrap"
                                style={{
                                    background: `linear-gradient(90deg, ${guide.accentHex}, #fef08a, ${guide.accentHex})`,
                                    boxShadow: `0 0 22px ${guide.accentHex}`,
                                }}
                            >
                                {arrowAbove ? (
                                    <ArrowDown className="w-3.5 h-3.5 stroke-[3]" />
                                ) : (
                                    <ArrowUp className="w-3.5 h-3.5 stroke-[3]" />
                                )}
                                <span className="text-[9px] font-black uppercase tracking-[0.16em]">
                                    {pointerText}
                                </span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* 2. CHARACTER GUIDE SPEECH BANNER & BOTTOM-RIGHT MEDALLION */}
            <AnimatePresence mode="wait">
                {showBanner ? (
                    <motion.div
                        key={`guide-banner-${location.pathname}`}
                        initial={{ opacity: 0, y: 28, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.94 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                        className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-[135] w-[calc(100%-24px)] max-w-[520px] pointer-events-auto"
                        role="status"
                        aria-live="polite"
                    >
                        <div
                            className={`relative rounded-[24px] p-[1.5px] bg-gradient-to-r ${guide.ringGradient}`}
                            style={{
                                boxShadow: `0 20px 60px rgba(0,0,0,0.75), 0 0 36px ${guide.accentHex}44`,
                            }}
                        >
                            <div className="relative rounded-[22.5px] bg-[#071029]/95 backdrop-blur-2xl px-4 py-3.5 sm:px-5 sm:py-4 flex items-center gap-3.5 sm:gap-4">
                                <div className="relative -ml-0.5">
                                    <CharacterGuidePortrait guide={guide} size={64} />
                                </div>

                                <div className="flex-1 min-w-0 text-left">
                                    <span
                                        className="inline-block text-[9px] sm:text-[10px] font-black uppercase tracking-[0.22em] mb-1"
                                        style={{ color: guide.accentHex }}
                                    >
                                        {guide.badge}
                                    </span>
                                    <p className="text-xs sm:text-[13px] font-medium text-white/90 leading-snug">
                                        {guide.message}
                                    </p>
                                </div>

                                <motion.button
                                    type="button"
                                    onMouseEnter={() => playHoverSound()}
                                    onClick={() => {
                                        playClickSound();
                                        setActivePath(null);
                                    }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.94 }}
                                    className="shrink-0 px-3.5 py-2.5 rounded-xl font-black text-[11px] uppercase tracking-[0.14em] text-[#050b1d] flex items-center gap-1 transition-shadow"
                                    style={{
                                        background: `linear-gradient(180deg, #ffffff, ${guide.accentHex})`,
                                        boxShadow: `0 0 18px ${guide.accentHex}75`,
                                    }}
                                >
                                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                                    <span>Got it</span>
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    /* Bottom-Right Character Medallion (swaps character automatically on every page!) */
                    <motion.button
                        key={`guide-resummon-${location.pathname}`}
                        type="button"
                        initial={{ opacity: 0, scale: 0.8, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 10 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        onMouseEnter={() => playHoverSound()}
                        onClick={() => {
                            playClickSound();
                            setActivePath(location.pathname);
                        }}
                        aria-label={`Doubt? Ask ${guide.name} for guidance`}
                        className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[130] flex flex-col items-end gap-1.5 group"
                    >
                        {/* Floating Character Cue Pill */}
                        <motion.span
                            animate={{ opacity: [0.76, 1, 0.76], y: [0, -2, 0] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                            className="px-2.5 py-0.5 rounded-full bg-[#071029]/92 backdrop-blur-md text-[9px] font-black uppercase tracking-[0.15em] whitespace-nowrap"
                            style={{
                                border: `1px solid ${guide.accentHex}75`,
                                color: guide.accentHex,
                                boxShadow: `0 0 16px ${guide.accentHex}40`,
                            }}
                        >
                            Ask {guide.name} · ?
                        </motion.span>

                        <div className="relative rounded-full">
                            {/* Pulsing Character-Themed Beacon Ring */}
                            <motion.span
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-2 rounded-full border-2"
                                style={{ borderColor: `${guide.accentHex}cc` }}
                                animate={{
                                    scale: [1, 1.38, 1],
                                    opacity: [0.95, 0, 0.95],
                                }}
                                transition={{
                                    duration: 1.45,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                            />
                            <motion.span
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-1 rounded-full blur-md"
                                style={{ backgroundColor: `${guide.accentHex}45` }}
                                animate={{ opacity: [0.3, 0.95, 0.3] }}
                                transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut' }}
                            />
                            <CharacterGuidePortrait guide={guide} size={58} />
                        </div>
                    </motion.button>
                )}
            </AnimatePresence>
        </>
    );
}
