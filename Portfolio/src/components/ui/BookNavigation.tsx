import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, BookOpen, Keyboard, Search, X } from 'lucide-react';
import {
    BOOK_PAGES,
    getBookNavState,
    requestFullscreenSafe,
} from '../../logic/bookNavigation';
import { playClickSound, playHoverSound, playPageTurnSound } from '../../logic/audioEngine';

interface BookNavigationProps {
    onTurnPage: (direction: 1 | -1, targetPath: string) => void;
    onOpenCommandPalette?: () => void;
}

export function BookNavigation({ onTurnPage, onOpenCommandPalette }: BookNavigationProps) {
    const location = useLocation();
    const { prevPage, nextPage, currentPage, isLastPage } = getBookNavState(location.pathname);
    const [pressedKey, setPressedKey] = useState<'left' | 'right' | null>(null);
    const [showKeyHint, setShowKeyHint] = useState(true);

    const flashKey = useCallback((dir: 'left' | 'right') => {
        setPressedKey(dir);
        window.setTimeout(() => {
            setPressedKey((curr) => (curr === dir ? null : curr));
        }, 320);
    }, []);

    const handlePrev = useCallback(() => {
        if (!prevPage) return;
        requestFullscreenSafe();
        playPageTurnSound(-1);
        flashKey('left');
        onTurnPage(-1, prevPage.path);
    }, [prevPage, onTurnPage, flashKey]);

    const handleNext = useCallback(() => {
        requestFullscreenSafe();
        playPageTurnSound(1);
        flashKey('right');
        onTurnPage(1, nextPage.path);
    }, [nextPage, onTurnPage, flashKey]);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.metaKey || e.ctrlKey || e.altKey) return;
            const target = e.target as HTMLElement | null;
            if (
                target instanceof HTMLInputElement ||
                target instanceof HTMLTextAreaElement ||
                target?.isContentEditable
            ) {
                return;
            }
            if (e.key === 'ArrowLeft' && prevPage) {
                e.preventDefault();
                playPageTurnSound(-1);
                flashKey('left');
                onTurnPage(-1, prevPage.path);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                playPageTurnSound(1);
                flashKey('right');
                onTurnPage(1, nextPage.path);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [prevPage, nextPage, onTurnPage, flashKey]);

    return (
        <>
            {/* ── TOP-LEFT BACK BUTTON ── */}
            {prevPage && (
                <motion.button
                    type="button"
                    onClick={handlePrev}
                    onMouseEnter={() => playHoverSound()}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.04, x: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="book-nav-btn book-nav-btn--prev group"
                    aria-label={`Previous page: ${prevPage.label}`}
                >
                    <span className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-white/[0.06] border border-white/10 text-cyan-300 group-hover:bg-cyan-400/20 group-hover:-translate-x-0.5 transition-all shrink-0">
                        <ChevronLeft className="w-4 h-4" />
                    </span>
                    <span className="flex flex-col items-start leading-tight">
                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.26em] text-cyan-300/75">
                            <span className="hidden sm:inline">Back · </span>
                            {prevPage.chapter}
                        </span>
                        <span className="hidden sm:inline text-xs font-bold tracking-wide text-white/85 group-hover:text-white">
                            {prevPage.label}
                        </span>
                        <span className="sm:hidden text-[11px] font-bold tracking-wide text-white/90">
                            Back
                        </span>
                    </span>
                </motion.button>
            )}

            {/* ── TOP-CENTER CHAPTER INDICATOR & CTRL+K COMMAND PALETTE LAUNCHER ── */}
            <button
                type="button"
                onClick={() => {
                    playClickSound();
                    onOpenCommandPalette?.();
                }}
                onMouseEnter={() => playHoverSound()}
                aria-label="Open quick command palette (Ctrl+K)"
                title="Open Quick Command Palette (Ctrl+K)"
                className="book-chapter-pill flex items-center gap-1.5 sm:gap-2.5 group"
            >
                <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-300/80 shrink-0" />
                <span className="font-mono text-[10px] font-bold tracking-[0.18em] sm:tracking-[0.24em] text-cyan-200/90">
                    {currentPage.chapter} / {String(BOOK_PAGES.length).padStart(2, '0')}
                </span>
                <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-white/25" />
                <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-[0.22em] text-white/65 group-hover:text-white transition-colors">
                    {currentPage.label}
                </span>
                <span className="hidden md:inline-flex items-center gap-1 ml-1 px-1.5 py-0.5 rounded-md bg-white/[0.06] border border-white/15 group-hover:border-cyan-300/50 text-[9px] font-mono font-bold text-cyan-200/80 transition-colors">
                    <Search className="w-2.5 h-2.5" />
                    Ctrl K
                </span>
            </button>

            {/* ── TOP-RIGHT NEXT BUTTON ── */}
            <motion.button
                type="button"
                onClick={handleNext}
                onMouseEnter={() => playHoverSound()}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.04, x: 2 }}
                whileTap={{ scale: 0.96 }}
                className="book-nav-btn book-nav-btn--next group"
                aria-label={`Next page: ${nextPage.label}`}
            >
                <span className="flex flex-col items-end leading-tight">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.26em] text-purple-300/80">
                        <span className="hidden sm:inline">{isLastPage ? 'Restart' : 'Next'} · </span>
                        {nextPage.chapter}
                    </span>
                    <span className="hidden sm:inline text-xs font-bold tracking-wide text-white/85 group-hover:text-white">
                        {nextPage.label}
                    </span>
                    <span className="sm:hidden text-[11px] font-bold tracking-wide text-white/90">
                        {isLastPage ? 'Start' : 'Next'}
                    </span>
                </span>
                <span className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-white/[0.06] border border-white/10 text-purple-300 group-hover:bg-purple-400/20 group-hover:translate-x-0.5 transition-all shrink-0">
                    <ChevronRight className="w-4 h-4" />
                </span>
            </motion.button>

            {/* ── MIDDLE-LEFT FLOATING SIDE ARROW MARK ── */}
            {prevPage && (
                <div className="book-side-arrow-wrap book-side-arrow-wrap--prev">
                    <motion.button
                        type="button"
                        onClick={handlePrev}
                        onMouseEnter={() => playHoverSound()}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ scale: 1.08, x: -2 }}
                        whileTap={{ scale: 0.93 }}
                        className={`book-side-arrow book-side-arrow--prev group ${
                            pressedKey === 'left' ? 'is-key-active' : ''
                        }`}
                        aria-label={`Previous page: ${prevPage.label} (Left Arrow Key)`}
                    >
                        <motion.span
                            animate={{ x: [0, -2.5, 0] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                            className="text-cyan-300 group-hover:text-cyan-100 transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.4]" />
                        </motion.span>
                        <kbd
                            className={`hidden sm:inline-flex book-kbd book-kbd--mini ${
                                pressedKey === 'left' ? 'is-pressed-left' : ''
                            }`}
                        >
                            ←
                        </kbd>

                        {/* Hover Flyout Label */}
                        <span className="book-side-tooltip flex flex-col items-start text-left">
                            <span className="text-[9px] font-black uppercase tracking-[0.22em] text-cyan-300">
                                Back · {prevPage.chapter}
                            </span>
                            <span className="text-xs font-bold text-white">{prevPage.label}</span>
                        </span>
                    </motion.button>
                </div>
            )}

            {/* ── MIDDLE-RIGHT FLOATING SIDE ARROW MARK ── */}
            <div className="book-side-arrow-wrap book-side-arrow-wrap--next">
                <motion.button
                    type="button"
                    onClick={handleNext}
                    onMouseEnter={() => playHoverSound()}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.08, x: 2 }}
                    whileTap={{ scale: 0.93 }}
                    className={`book-side-arrow book-side-arrow--next group ${
                        pressedKey === 'right' ? 'is-key-active' : ''
                    }`}
                    aria-label={`${isLastPage ? 'Restart at' : 'Next page:'} ${nextPage.label} (Right Arrow Key)`}
                >
                    <motion.span
                        animate={{ x: [0, 2.5, 0] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="text-purple-300 group-hover:text-purple-100 transition-colors"
                    >
                        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.4]" />
                    </motion.span>
                    <kbd
                        className={`hidden sm:inline-flex book-kbd book-kbd--mini ${
                            pressedKey === 'right' ? 'is-pressed-right' : ''
                        }`}
                    >
                        →
                    </kbd>

                    {/* Hover Flyout Label */}
                    <span className="book-side-tooltip flex flex-col items-end text-right">
                        <span className="text-[9px] font-black uppercase tracking-[0.22em] text-purple-300">
                            {isLastPage ? 'Restart' : 'Next'} · {nextPage.chapter}
                        </span>
                        <span className="text-xs font-bold text-white">{nextPage.label}</span>
                    </span>
                </motion.button>
            </div>

            {/* ── BOTTOM-CENTER KEYBOARD ARROW-KEY ROUTING HINT HUD ── */}
            <div className="book-key-hint-wrap">
                <AnimatePresence>
                    {showKeyHint && (
                        <motion.div
                            key="keyboard-arrow-hint"
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 14 }}
                            transition={{ duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                            className="book-key-hint"
                            role="note"
                            aria-label="Tip: Use Left and Right Arrow keys to navigate pages"
                        >
                            <Keyboard className="w-3.5 h-3.5 text-cyan-300/80 shrink-0" />

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    disabled={!prevPage}
                                    onClick={handlePrev}
                                    onMouseEnter={() => prevPage && playHoverSound()}
                                    title={prevPage ? `Previous: ${prevPage.label}` : 'First page'}
                                    className={`book-kbd ${
                                        pressedKey === 'left' ? 'is-pressed-left' : ''
                                    } ${
                                        prevPage
                                            ? 'hover:border-cyan-300 hover:text-cyan-200'
                                            : 'opacity-35 pointer-events-none'
                                    }`}
                                >
                                    ←
                                </button>
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    onMouseEnter={() => playHoverSound()}
                                    title={`${isLastPage ? 'Restart' : 'Next'}: ${nextPage.label}`}
                                    className={`book-kbd ${
                                        pressedKey === 'right' ? 'is-pressed-right' : ''
                                    } hover:border-purple-300 hover:text-purple-200`}
                                >
                                    →
                                </button>
                            </div>

                            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/75">
                                Use Arrow Keys to Navigate
                            </span>

                            <button
                                type="button"
                                onClick={() => {
                                    playClickSound();
                                    setShowKeyHint(false);
                                }}
                                onMouseEnter={() => playHoverSound()}
                                aria-label="Hide arrow key navigation tip"
                                className="ml-0.5 w-4 h-4 rounded-full flex items-center justify-center text-white/35 hover:text-white/85 hover:bg-white/10 transition-colors"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </>
    );
}
