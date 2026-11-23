import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
    BookOpen,
    Check,
    Command,
    Copy,
    Download,
    ExternalLink,
    FileText,
    Maximize2,
    Search,
    Sparkles,
    Volume2,
    VolumeX,
    X,
    Zap,
} from 'lucide-react';
import { BOOK_PAGES, toggleFullscreenSafe } from '../../logic/bookNavigation';
import {
    CONTACT_EMAIL,
    GITHUB_REPOS_URL,
    projectsData,
    RESUME_URL,
    SOCIAL_PROFILES,
} from '../../data/portfolioData';
import { DecryptedText } from '../reactbits/DecryptedText';
import {
    getAudioMuted,
    playClickSound,
    playHoverSound,
    playPageTurnSound,
    subscribeAudio,
    toggleAudioMuted,
    triggerPing,
} from '../../logic/audioEngine';

interface CommandItem {
    id: string;
    group: 'Chapters' | 'Quick Actions' | 'Projects & Profiles';
    label: string;
    subtitle: string;
    badge?: string;
    accent: string;
    icon: typeof BookOpen;
    keywords: string;
    action: () => void;
}

interface CommandPaletteProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    onTurnPage: (direction: 1 | -1, targetPath: string) => void;
}

/**
 * Global Ctrl+K / Cmd+K Holographic Command Palette:
 * Instant fuzzy navigation across all 10 chapters, quick actions (Copy Email,
 * View/Download Resume, Toggle Soundscape, Fullscreen), projects & social links.
 */
export function CommandPalette({
    isOpen,
    onOpenChange,
    onTurnPage,
}: CommandPaletteProps) {
    const location = useLocation();
    const inputRef = useRef<HTMLInputElement>(null);
    const [query, setQuery] = useState('');
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [copiedNotice, setCopiedNotice] = useState(false);
    const [isMuted, setIsMuted] = useState(getAudioMuted);

    useEffect(() => subscribeAudio(setIsMuted), []);

    // Global Ctrl+K / Cmd+K keyboard shortcut
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                playClickSound();
                onOpenChange(!isOpen);
            } else if (e.key === 'Escape' && isOpen) {
                e.preventDefault();
                onOpenChange(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, onOpenChange]);

    // Auto-focus search input whenever opened
    useEffect(() => {
        if (!isOpen) return;
        const t = window.setTimeout(() => inputRef.current?.focus(), 40);
        return () => window.clearTimeout(t);
    }, [isOpen]);

    const closePalette = useCallback(() => {
        setQuery('');
        setSelectedIdx(0);
        onOpenChange(false);
    }, [onOpenChange]);

    const navigateChapter = useCallback(
        (targetPath: string) => {
            const currIdx = BOOK_PAGES.findIndex((p) => p.path === location.pathname);
            const nextIdx = BOOK_PAGES.findIndex((p) => p.path === targetPath);
            const dir: 1 | -1 = nextIdx >= currIdx ? 1 : -1;
            playPageTurnSound(dir);
            onTurnPage(dir, targetPath);
            closePalette();
        },
        [location.pathname, onTurnPage, closePalette]
    );

    const allItems = useMemo<CommandItem[]>(() => {
        const chapterItems: CommandItem[] = BOOK_PAGES.map((page) => ({
            id: `chapter-${page.path}`,
            group: 'Chapters',
            label: page.label,
            subtitle: `Chapter ${page.chapter} · ${page.path}`,
            badge: page.path === location.pathname ? 'CURRENT' : `CH ${page.chapter}`,
            accent: '#38bdf8',
            icon: BookOpen,
            keywords: `${page.label} chapter ${page.chapter} ${page.path} page`,
            action: () => navigateChapter(page.path),
        }));

        const quickActions: CommandItem[] = [
            {
                id: 'action-copy-email',
                group: 'Quick Actions',
                label: copiedNotice ? 'Email Copied to Clipboard!' : 'Copy Direct Email',
                subtitle: CONTACT_EMAIL,
                badge: 'COPY',
                accent: '#fbbf24',
                icon: copiedNotice ? Check : Copy,
                keywords: 'email contact mail copy clipboard dinesh',
                action: () => {
                    navigator.clipboard?.writeText(CONTACT_EMAIL).catch(() => {});
                    triggerPing(880, 0.06, 0.38, 'sine');
                    setCopiedNotice(true);
                    window.setTimeout(() => setCopiedNotice(false), 1800);
                },
            },
            {
                id: 'action-view-resume',
                group: 'Quick Actions',
                label: 'View Resume CV (PDF)',
                subtitle: 'Opens Dinesh Surrya G official Resume in a new tab',
                badge: 'PDF',
                accent: '#34d399',
                icon: FileText,
                keywords: 'resume cv pdf view recruiter hire',
                action: () => {
                    playClickSound();
                    window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
                    closePalette();
                },
            },
            {
                id: 'action-download-resume',
                group: 'Quick Actions',
                label: 'Download Resume PDF',
                subtitle: 'Save Dinesh_Surrya_Resume.pdf directly',
                badge: 'SAVE',
                accent: '#2dd4bf',
                icon: Download,
                keywords: 'download save resume cv pdf',
                action: () => {
                    playClickSound();
                    const a = document.createElement('a');
                    a.href = RESUME_URL;
                    a.download = 'Dinesh_Surrya_Resume.pdf';
                    a.click();
                    closePalette();
                },
            },
            {
                id: 'action-toggle-audio',
                group: 'Quick Actions',
                label: isMuted ? 'Unmute Ambient Soundscape & SFX' : 'Mute Ambient Soundscape & SFX',
                subtitle: isMuted ? 'Currently muted' : 'Soundscape active',
                badge: isMuted ? 'OFF' : 'ON',
                accent: '#c084fc',
                icon: isMuted ? VolumeX : Volume2,
                keywords: 'audio sound mute unmute music sfx',
                action: () => {
                    toggleAudioMuted();
                    closePalette();
                },
            },
            {
                id: 'action-fullscreen',
                group: 'Quick Actions',
                label: 'Toggle Fullscreen Immersion',
                subtitle: 'Expand or exit browser fullscreen mode',
                badge: 'VIEW',
                accent: '#60a5fa',
                icon: Maximize2,
                keywords: 'fullscreen screen display expand',
                action: () => {
                    playClickSound();
                    toggleFullscreenSafe();
                    closePalette();
                },
            },
        ];

        const projectLinks: CommandItem[] = Object.values(projectsData).map((p) => ({
            id: `project-${p.id}`,
            group: 'Projects & Profiles',
            label: p.title,
            subtitle: `${p.tag} · ${p.impact}`,
            badge: 'REPO',
            accent: '#c084fc',
            icon: Zap,
            keywords: `${p.title} ${p.tag} ${p.tech.join(' ')} project github`,
            action: () => {
                playClickSound();
                window.open(p.githubUrl, '_blank', 'noopener,noreferrer');
                closePalette();
            },
        }));

        const socialLinks: CommandItem[] = [
            {
                id: 'social-all-repos',
                group: 'Projects & Profiles',
                label: 'All GitHub Repositories',
                subtitle: '@DINESHSURRYA · Source code archive',
                badge: 'LINK',
                accent: '#e2e8f0',
                icon: ExternalLink,
                keywords: 'github repos code source',
                action: () => {
                    playClickSound();
                    window.open(GITHUB_REPOS_URL, '_blank', 'noopener,noreferrer');
                    closePalette();
                },
            },
            ...SOCIAL_PROFILES.map((s) => ({
                id: `social-${s.id}`,
                group: 'Projects & Profiles' as const,
                label: s.label,
                subtitle: s.handle,
                badge: 'OPEN',
                accent: s.accent,
                icon: ExternalLink,
                keywords: `${s.label} ${s.handle} social profile link`,
                action: () => {
                    playClickSound();
                    window.open(s.url, '_blank', 'noopener,noreferrer');
                    closePalette();
                },
            })),
        ];

        return [...chapterItems, ...quickActions, ...projectLinks, ...socialLinks];
    }, [location.pathname, copiedNotice, isMuted, navigateChapter, closePalette]);

    const filteredItems = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return allItems;
        return allItems.filter(
            (item) =>
                item.label.toLowerCase().includes(q) ||
                item.subtitle.toLowerCase().includes(q) ||
                item.keywords.toLowerCase().includes(q)
        );
    }, [allItems, query]);

    const safeSelectedIdx = Math.min(selectedIdx, Math.max(0, filteredItems.length - 1));

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIdx((i) => (i + 1) % Math.max(filteredItems.length, 1));
            playHoverSound();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIdx(
                (i) => (i - 1 + Math.max(filteredItems.length, 1)) % Math.max(filteredItems.length, 1)
            );
            playHoverSound();
        } else if (e.key === 'Enter' && filteredItems[safeSelectedIdx]) {
            e.preventDefault();
            filteredItems[safeSelectedIdx].action();
        }
    };

    const grouped = useMemo(() => {
        const groups: Array<{ name: CommandItem['group']; items: Array<{ item: CommandItem; flatIdx: number }> }> = [];
        const order: CommandItem['group'][] = ['Chapters', 'Quick Actions', 'Projects & Profiles'];
        order.forEach((groupName) => {
            const matches: Array<{ item: CommandItem; flatIdx: number }> = [];
            filteredItems.forEach((item, flatIdx) => {
                if (item.group === groupName) matches.push({ item, flatIdx });
            });
            if (matches.length > 0) groups.push({ name: groupName, items: matches });
        });
        return groups;
    }, [filteredItems]);

    if (typeof document === 'undefined') return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    key="command-palette-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={closePalette}
                    className="fixed inset-0 z-[280] bg-[#030714]/82 backdrop-blur-xl flex items-start justify-center pt-[10vh] sm:pt-[12vh] px-4"
                >
                    <motion.div
                        key="command-palette-dialog"
                        role="dialog"
                        aria-modal="true"
                        aria-label="DS_66 Quick Command Palette"
                        initial={{ opacity: 0, y: -16, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.96 }}
                        transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-xl rounded-[26px] p-[1.5px] bg-gradient-to-br from-cyan-400/65 via-purple-400/40 to-emerald-400/55 shadow-[0_32px_100px_rgba(0,0,0,0.88),0_0_60px_rgba(56,189,248,0.22)]"
                    >
                        <div className="rounded-[24.5px] bg-[#060e24]/96 backdrop-blur-2xl overflow-hidden flex flex-col max-h-[74vh]">
                            {/* Search Header */}
                            <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-white/10">
                                <Search className="w-4 h-4 text-cyan-300 shrink-0" />
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={query}
                                    onChange={(e) => {
                                        setQuery(e.target.value);
                                        setSelectedIdx(0);
                                    }}
                                    onKeyDown={handleInputKeyDown}
                                    placeholder="Jump to chapter, project, Resume CV, or action..."
                                    className="flex-1 bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
                                />
                                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 font-mono text-[10px] text-white/55">
                                    ESC
                                </span>
                                <button
                                    type="button"
                                    onClick={closePalette}
                                    aria-label="Close command palette"
                                    className="w-7 h-7 rounded-lg bg-white/[0.05] hover:bg-white/12 text-white/60 hover:text-white flex items-center justify-center transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Results List */}
                            <div className="overflow-y-auto custom-scrollbar p-2.5 sm:p-3 space-y-3">
                                {grouped.length === 0 ? (
                                    <div className="py-10 text-center text-xs text-white/45">
                                        No matching commands for &ldquo;{query}&rdquo;
                                    </div>
                                ) : (
                                    grouped.map((group) => (
                                        <div key={group.name}>
                                            <div className="px-2.5 pb-1.5 text-[9px] font-black uppercase tracking-[0.26em] text-cyan-300/65 flex items-center gap-1.5">
                                                <Sparkles className="w-2.5 h-2.5" />
                                                <DecryptedText
                                                    text={group.name}
                                                    trigger={isOpen}
                                                    speed={22}
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                {group.items.map(({ item, flatIdx }) => {
                                                    const Icon = item.icon;
                                                    const isSelected = flatIdx === safeSelectedIdx;
                                                    return (
                                                        <button
                                                            key={item.id}
                                                            type="button"
                                                            onMouseEnter={() => {
                                                                setSelectedIdx(flatIdx);
                                                                playHoverSound();
                                                            }}
                                                            onClick={item.action}
                                                            className="w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-all"
                                                            style={{
                                                                background: isSelected
                                                                    ? `${item.accent}1c`
                                                                    : 'transparent',
                                                                border: `1px solid ${
                                                                    isSelected
                                                                        ? `${item.accent}55`
                                                                        : 'transparent'
                                                                }`,
                                                                boxShadow: isSelected
                                                                    ? `0 0 20px ${item.accent}22`
                                                                    : 'none',
                                                            }}
                                                        >
                                                            <div className="flex items-center gap-3 min-w-0">
                                                                <span
                                                                    className="w-8 h-8 rounded-lg flex items-center justify-center border shrink-0"
                                                                    style={{
                                                                        color: item.accent,
                                                                        background: `${item.accent}16`,
                                                                        borderColor: `${item.accent}42`,
                                                                    }}
                                                                >
                                                                    <Icon className="w-4 h-4" />
                                                                </span>
                                                                <div className="min-w-0">
                                                                    <div className="text-xs sm:text-sm font-bold text-white truncate">
                                                                        {item.label}
                                                                    </div>
                                                                    <div className="text-[11px] text-white/45 truncate">
                                                                        {item.subtitle}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {item.badge && (
                                                                <span
                                                                    className="font-mono text-[9px] font-black tracking-[0.18em] px-2 py-0.5 rounded-full border shrink-0"
                                                                    style={{
                                                                        color: item.accent,
                                                                        borderColor: `${item.accent}42`,
                                                                        background: `${item.accent}14`,
                                                                    }}
                                                                >
                                                                    {item.badge}
                                                                </span>
                                                            )}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Footer Shortcuts Bar */}
                            <div className="px-4 py-2.5 border-t border-white/[0.08] bg-white/[0.02] flex items-center justify-between text-[10px] text-white/45 font-mono">
                                <span className="inline-flex items-center gap-1.5">
                                    <Command className="w-3 h-3 text-cyan-300" />
                                    DS_66 Command Nexus
                                </span>
                                <span className="hidden sm:inline">
                                    ↑↓ Navigate · ↵ Run · Esc Close
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}
