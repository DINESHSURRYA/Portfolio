import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type FormEvent,
} from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
    AlertCircle,
    Check,
    Copy,
    Download,
    ExternalLink,
    FileText,
    Loader2,
    Mail,
    MapPin,
    Phone,
    Send,
    Sparkles,
} from 'lucide-react';
import {
    CONTACT_EMAIL,
    RESUME_URL,
    SOCIAL_PROFILES,
} from '../../data/portfolioData';
import { ClickSpark } from '../reactbits/ClickSpark';
import { DecryptedText } from '../reactbits/DecryptedText';
import { ElectricBorder } from '../reactbits/ElectricBorder';
import { SpotlightCard } from '../reactbits/SpotlightCard';
import {
    playClickSound,
    playCountCompleteSound,
    playHoverSound,
    triggerPing,
} from '../../logic/audioEngine';

interface ContactShowcaseProps {
    variant?: 'stage' | 'sky';
}

/**
 * Interactive React Bits-Powered Contact / Synchronize Showcase:
 * - Left Card (Amber-Gold): Direct email copy, Resume CV actions, and all 7 verified profiles
 * - Right Card (Electric Cyan): Direct inbox message form with live submission state
 * - Both cards feature scroll-triggered 3D blur-to-crisp unfold, auto scroll-focus / hover /
 *   input-focus ignition with ElectricBorder, SpotlightCard, GlareHover, DecryptedText & ClickSpark
 */
export function ContactShowcase({ variant = 'stage' }: ContactShowcaseProps) {
    const leftCardRef = useRef<HTMLDivElement>(null);
    const rightCardRef = useRef<HTMLDivElement>(null);

    const [activeCard, setActiveCard] = useState<0 | 1>(0);
    const [hoveredCard, setHoveredCard] = useState<0 | 1 | null>(null);
    const [formFocused, setFormFocused] = useState(false);

    const [emailCopied, setEmailCopied] = useState(false);
    const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
    const [contactStatus, setContactStatus] = useState<
        'idle' | 'sending' | 'sent' | 'needs_activation' | 'error'
    >('idle');
    const [contactFeedback, setContactFeedback] = useState('');

    const leftInView = useInView(leftCardRef, {
        once: false,
        amount: 0.12,
        margin: '0px 0px -24px 0px',
    });
    const rightInView = useInView(rightCardRef, {
        once: false,
        amount: 0.12,
        margin: '0px 0px -24px 0px',
    });

    const isLeftVisible = leftInView || variant === 'stage';
    const isRightVisible = rightInView || variant === 'stage';

    // Determine which card's ElectricBorder is currently ignited
    const focusedIndex: 0 | 1 = formFocused ? 1 : hoveredCard ?? activeCard;
    const isLeftActive = focusedIndex === 0;
    const isRightActive = focusedIndex === 1;
    const sparkColor = isRightActive ? '#38bdf8' : '#fbbf24';

    // Track scroll focus on stacked mobile viewports
    useEffect(() => {
        let rafId = 0;
        const updateFromScroll = () => {
            rafId = 0;
            const targetY = window.innerHeight * 0.48;
            const refs = [leftCardRef.current, rightCardRef.current];
            let best: 0 | 1 = 0;
            let bestDist = Number.POSITIVE_INFINITY;
            refs.forEach((el, idx) => {
                if (!el) return;
                const rect = el.getBoundingClientRect();
                const dist = Math.abs(rect.top + rect.height * 0.45 - targetY);
                if (dist < bestDist) {
                    bestDist = dist;
                    best = idx as 0 | 1;
                }
            });
            setActiveCard((prev) => (prev === best ? prev : best));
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
    }, []);

    const handleCopyEmail = useCallback(() => {
        playClickSound();
        triggerPing(880, 0.055, 0.35, 'sine');
        navigator.clipboard?.writeText(CONTACT_EMAIL).catch(() => {});
        setEmailCopied(true);
        window.setTimeout(() => setEmailCopied(false), 2200);
    }, []);

    const handleContactSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (contactStatus === 'sending') return;

        const name = contactForm.name.trim();
        const email = contactForm.email.trim();
        const message = contactForm.message.trim();
        if (!name || !email || !message) return;

        playClickSound();
        setContactStatus('sending');
        setContactFeedback('');

        try {
            const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
            const formspreeUrl = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

            let response: Response;
            if (web3FormsKey) {
                response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify({
                        access_key: web3FormsKey,
                        name,
                        email,
                        message,
                        subject: `Portfolio Inquiry from ${name}`,
                        from_name: 'DS_66 Portfolio',
                    }),
                });
            } else if (formspreeUrl) {
                response = await fetch(formspreeUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        message,
                        _subject: `Portfolio Inquiry from ${name}`,
                    }),
                });
            } else {
                response = await fetch(
                    `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            Accept: 'application/json',
                        },
                        body: JSON.stringify({
                            name,
                            email,
                            message,
                            _replyto: email,
                            _subject: `Portfolio Inquiry from ${name}`,
                            _template: 'table',
                            _captcha: 'false',
                            _honey: '',
                        }),
                    }
                );
            }

            const data = (await response.json().catch(() => ({}))) as {
                success?: boolean | string;
                ok?: boolean;
                message?: string;
            };

            const serverMsg = typeof data.message === 'string' ? data.message : '';
            const isSuccess =
                response.ok &&
                (data.success === true || data.success === 'true' || data.ok === true);

            if (isSuccess) {
                setContactStatus('sent');
                setContactFeedback(`Delivered directly to ${CONTACT_EMAIL}.`);
                setContactForm({ name: '', email: '', message: '' });
                playCountCompleteSound();
                window.setTimeout(() => {
                    setContactStatus((curr) => (curr === 'sent' ? 'idle' : curr));
                    setContactFeedback((curr) =>
                        curr === `Delivered directly to ${CONTACT_EMAIL}.` ? '' : curr
                    );
                }, 5000);
                return;
            }

            if (/activat/i.test(serverMsg)) {
                setContactStatus('needs_activation');
                setContactFeedback(
                    `One-time activation email sent to ${CONTACT_EMAIL}. Click "Activate Form" in your inbox once — every message after that sends automatically.`
                );
                return;
            }

            throw new Error(serverMsg || 'Could not deliver message. Please try again.');
        } catch (err) {
            setContactStatus('error');
            setContactFeedback(
                err instanceof Error && err.message
                    ? err.message
                    : 'Unable to send right now. Please check your connection and try again.'
            );
        }
    };

    return (
        <div
            className={`w-full max-w-4xl mx-auto ${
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
                <div className="flex flex-col items-center text-center space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full items-stretch">
                        {/* ── LEFT CARD: DIRECT CHANNELS, RESUME & 7 PROFILES ── */}
                        <div ref={leftCardRef} style={{ perspective: '1050px' }} className="w-full h-full">
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    y: 40,
                                    x: -18,
                                    scale: 0.94,
                                    rotateX: 9,
                                    filter: 'blur(7px)',
                                }}
                                animate={
                                    isLeftVisible
                                        ? {
                                              opacity: isLeftActive ? 1 : 0.88,
                                              y: 0,
                                              x: 0,
                                              scale: isLeftActive ? 1.01 : 0.995,
                                              rotateX: 0,
                                              filter: 'blur(0px)',
                                          }
                                        : {
                                              opacity: 0,
                                              y: 40,
                                              x: -18,
                                              scale: 0.94,
                                              rotateX: 9,
                                              filter: 'blur(7px)',
                                          }
                                }
                                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                                className="h-full"
                            >
                                <ElectricBorder
                                    color="#fbbf24"
                                    active={isLeftActive}
                                    speed={1.15}
                                    chaos={0.12}
                                    thickness={2}
                                    borderRadius={28}
                                    className="h-full"
                                >
                                    <SpotlightCard
                                        spotlightColor="rgba(251, 191, 36, 0.22)"
                                        accentColor="#fbbf24"
                                        active={isLeftActive}
                                        tiltAmplitude={4.5}
                                        onMouseEnter={() => {
                                            setHoveredCard(0);
                                            playHoverSound();
                                        }}
                                        onMouseLeave={() => setHoveredCard(null)}
                                        onClick={() => setActiveCard(0)}
                                        className="p-6 sm:p-8 rounded-[28px] h-full flex flex-col justify-between gap-5"
                                        style={
                                            {
                                                borderColor: isLeftActive
                                                    ? 'rgba(251, 191, 36, 0.6)'
                                                    : 'rgba(255, 255, 255, 0.1)',
                                                boxShadow: isLeftActive
                                                    ? '0 24px 62px rgba(0, 0, 0, 0.62), 0 0 46px rgba(251, 191, 36, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.18)'
                                                    : '0 14px 36px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                                            } as CSSProperties
                                        }
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="reveal-corner reveal-corner--tl transition-opacity duration-300"
                                            style={{
                                                color: '#fbbf24',
                                                opacity: isLeftActive ? 0.95 : 0.25,
                                            }}
                                        />
                                        <span
                                            aria-hidden="true"
                                            className="reveal-corner reveal-corner--br transition-opacity duration-300"
                                            style={{
                                                color: '#fbbf24',
                                                opacity: isLeftActive ? 0.95 : 0.25,
                                            }}
                                        />

                                        <div>
                                            <div className="relative w-12 h-12 mx-auto mb-3 rounded-2xl bg-amber-400/14 border border-amber-400/40 flex items-center justify-center text-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.24)]">
                                                {isLeftActive && (
                                                    <motion.span
                                                        aria-hidden="true"
                                                        className="pointer-events-none absolute -inset-1.5 rounded-2xl border border-dashed border-amber-300/70"
                                                        animate={{ rotate: 360 }}
                                                        transition={{
                                                            duration: 10,
                                                            repeat: Infinity,
                                                            ease: 'linear',
                                                        }}
                                                    />
                                                )}
                                                <Mail size={22} />
                                            </div>

                                            <p className="font-mono text-[10px] font-black uppercase tracking-[0.26em] text-amber-300/85 mb-1">
                                                <DecryptedText
                                                    text="DIRECT UPLINK // 01"
                                                    trigger={isLeftVisible}
                                                    speed={24}
                                                />
                                            </p>
                                            <h3 className="text-xl sm:text-2xl font-black text-white mb-1.5">
                                                Direct Channels
                                            </h3>
                                            <p className="text-xs text-white/55 mb-5">
                                                Open to Full-Stack &amp; AI Engineering roles and impactful builds.
                                            </p>

                                            {/* Email + One-Click Copy */}
                                            <div className="flex items-stretch gap-2 mb-3.5">
                                                <a
                                                    href={`mailto:${CONTACT_EMAIL}`}
                                                    onClick={() => playClickSound()}
                                                    className="flex-1 flex items-center justify-center gap-2 px-3.5 py-3 bg-amber-400/10 rounded-xl border border-amber-400/30 hover:bg-amber-400/20 hover:border-amber-300/60 transition-all text-xs sm:text-sm font-bold text-amber-100 break-all"
                                                >
                                                    <Mail size={16} className="shrink-0 text-amber-300" />
                                                    <span>{CONTACT_EMAIL}</span>
                                                </a>
                                                <motion.button
                                                    type="button"
                                                    whileHover={{ scale: 1.04 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={handleCopyEmail}
                                                    onMouseEnter={() => playHoverSound()}
                                                    aria-label="Copy email address"
                                                    className={`px-3.5 rounded-xl border font-bold text-xs flex items-center justify-center gap-1.5 transition-all shrink-0 ${
                                                        emailCopied
                                                            ? 'bg-emerald-400/20 border-emerald-400/55 text-emerald-200 shadow-[0_0_18px_rgba(52,211,153,0.3)]'
                                                            : 'bg-white/[0.06] border-white/15 hover:border-amber-300/55 text-white/85 hover:text-white'
                                                    }`}
                                                >
                                                    {emailCopied ? <Check size={15} /> : <Copy size={15} />}
                                                    <span className="hidden sm:inline">
                                                        {emailCopied ? 'Copied!' : 'Copy'}
                                                    </span>
                                                </motion.button>
                                            </div>

                                            {/* Resume CV Actions */}
                                            <div className="grid grid-cols-2 gap-2.5 mb-5">
                                                <motion.a
                                                    href={RESUME_URL}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    whileHover={{ scale: 1.03, y: -1 }}
                                                    whileTap={{ scale: 0.97 }}
                                                    onMouseEnter={() => playHoverSound()}
                                                    onClick={() => playClickSound()}
                                                    className="btn-sheen-sweep flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl font-bold text-xs text-[#050b1d] bg-gradient-to-r from-cyan-300 via-sky-200 to-purple-300 shadow-[0_0_20px_rgba(112,214,255,0.32)] hover:shadow-[0_0_32px_rgba(112,214,255,0.58)] transition-all"
                                                >
                                                    <FileText size={14} /> View Resume
                                                </motion.a>
                                                <motion.a
                                                    href={RESUME_URL}
                                                    download="Dinesh_Surrya_Resume.pdf"
                                                    whileHover={{ scale: 1.03, y: -1 }}
                                                    whileTap={{ scale: 0.97 }}
                                                    onMouseEnter={() => playHoverSound()}
                                                    onClick={() => playClickSound()}
                                                    className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl font-bold text-xs text-white/90 bg-white/[0.06] border border-white/15 hover:bg-white/[0.12] hover:border-cyan-300/50 transition-all"
                                                >
                                                    <Download size={14} /> Download CV
                                                </motion.a>
                                            </div>

                                            {/* All 7 Real Social & Coding Profiles */}
                                            <p className="text-[10px] font-black uppercase tracking-[0.24em] text-white/40 mb-2.5">
                                                Verified Profiles
                                            </p>
                                            <div className="grid grid-cols-2 gap-2">
                                                {SOCIAL_PROFILES.map((profile) => (
                                                    <motion.a
                                                        key={profile.id}
                                                        href={profile.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        whileHover={{ y: -2, scale: 1.02 }}
                                                        whileTap={{ scale: 0.97 }}
                                                        onMouseEnter={() => playHoverSound()}
                                                        onClick={() => playClickSound()}
                                                        className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.1] hover:border-amber-300/45 transition-all text-left group"
                                                    >
                                                        <div className="min-w-0">
                                                            <div className="text-xs font-bold text-white flex items-center gap-1.5">
                                                                <span
                                                                    className="w-1.5 h-1.5 rounded-full shrink-0"
                                                                    style={{
                                                                        background: profile.accent,
                                                                        boxShadow: `0 0 8px ${profile.accent}`,
                                                                    }}
                                                                />
                                                                <span className="truncate">{profile.label}</span>
                                                            </div>
                                                            <div className="text-[10px] text-white/45 truncate pl-3">
                                                                {profile.handle}
                                                            </div>
                                                        </div>
                                                        <ExternalLink
                                                            size={12}
                                                            className="text-white/30 group-hover:text-amber-300 shrink-0 transition-colors"
                                                        />
                                                    </motion.a>
                                                ))}
                                            </div>
                                        </div>
                                    </SpotlightCard>
                                </ElectricBorder>
                            </motion.div>
                        </div>

                        {/* ── RIGHT CARD: INTERACTIVE DIRECT MESSAGE TRANSMITTER ── */}
                        <div ref={rightCardRef} style={{ perspective: '1050px' }} className="w-full h-full">
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    y: 40,
                                    x: 18,
                                    scale: 0.94,
                                    rotateX: 9,
                                    filter: 'blur(7px)',
                                }}
                                animate={
                                    isRightVisible
                                        ? {
                                              opacity: isRightActive ? 1 : 0.88,
                                              y: 0,
                                              x: 0,
                                              scale: isRightActive ? 1.01 : 0.995,
                                              rotateX: 0,
                                              filter: 'blur(0px)',
                                          }
                                        : {
                                              opacity: 0,
                                              y: 40,
                                              x: 18,
                                              scale: 0.94,
                                              rotateX: 9,
                                              filter: 'blur(7px)',
                                          }
                                }
                                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                                className="h-full"
                            >
                                <ElectricBorder
                                    color="#38bdf8"
                                    active={isRightActive}
                                    speed={1.15}
                                    chaos={0.12}
                                    thickness={2}
                                    borderRadius={28}
                                    className="h-full"
                                >
                                    <SpotlightCard
                                        spotlightColor="rgba(56, 189, 248, 0.22)"
                                        accentColor="#38bdf8"
                                        active={isRightActive}
                                        tiltAmplitude={2.5}
                                        onMouseEnter={() => {
                                            setHoveredCard(1);
                                            playHoverSound();
                                        }}
                                        onMouseLeave={() => setHoveredCard(null)}
                                        onClick={() => setActiveCard(1)}
                                        className="rounded-[28px] h-full"
                                        style={
                                            {
                                                borderColor: isRightActive
                                                    ? 'rgba(56, 189, 248, 0.6)'
                                                    : 'rgba(255, 255, 255, 0.1)',
                                                boxShadow: isRightActive
                                                    ? '0 24px 62px rgba(0, 0, 0, 0.62), 0 0 46px rgba(56, 189, 248, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.18)'
                                                    : '0 14px 36px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                                            } as CSSProperties
                                        }
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="reveal-corner reveal-corner--tl transition-opacity duration-300"
                                            style={{
                                                color: '#38bdf8',
                                                opacity: isRightActive ? 0.95 : 0.25,
                                            }}
                                        />
                                        <span
                                            aria-hidden="true"
                                            className="reveal-corner reveal-corner--br transition-opacity duration-300"
                                            style={{
                                                color: '#38bdf8',
                                                opacity: isRightActive ? 0.95 : 0.25,
                                            }}
                                        />

                                        <form
                                            onSubmit={handleContactSubmit}
                                            onFocus={() => setFormFocused(true)}
                                            onBlur={(e) => {
                                                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                                                    setFormFocused(false);
                                                }
                                            }}
                                            className="p-6 sm:p-8 h-full flex flex-col justify-between text-left"
                                        >
                                            <div>
                                                <div className="flex items-center justify-between gap-2.5 mb-2">
                                                    <div className="flex items-center gap-2.5">
                                                        <span className="w-10 h-10 rounded-xl bg-cyan-400/14 border border-cyan-300/35 flex items-center justify-center text-cyan-300 shadow-[0_0_20px_rgba(56,189,248,0.22)]">
                                                            <Send size={16} />
                                                        </span>
                                                        <div>
                                                            <p className="font-mono text-[9px] font-black uppercase tracking-[0.24em] text-cyan-300/80">
                                                                <DecryptedText
                                                                    text="TRANSMIT // LIVE"
                                                                    trigger={isRightVisible}
                                                                    speed={24}
                                                                />
                                                            </p>
                                                            <h3 className="text-lg sm:text-xl font-black text-white leading-tight">
                                                                Send a Quick Message
                                                            </h3>
                                                        </div>
                                                    </div>

                                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-400/12 border border-emerald-400/35 text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300 shrink-0">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                                        Online
                                                    </span>
                                                </div>

                                                <p className="text-[11px] text-white/50 mb-4">
                                                    Delivered directly to {CONTACT_EMAIL}
                                                </p>

                                                <div className="space-y-3.5">
                                                    <div>
                                                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/55 mb-1.5">
                                                            Your Name
                                                        </label>
                                                        <input
                                                            type="text"
                                                            required
                                                            disabled={contactStatus === 'sending'}
                                                            value={contactForm.name}
                                                            onChange={(e) =>
                                                                setContactForm((p) => ({
                                                                    ...p,
                                                                    name: e.target.value,
                                                                }))
                                                            }
                                                            placeholder="Recruiter / Collaborator Name"
                                                            className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/12 focus:border-cyan-300/65 focus:bg-white/[0.08] focus:outline-none text-sm text-white placeholder:text-white/30 disabled:opacity-60 transition-all"
                                                        />
                                                    </div>

                                                    <div>
                                                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/55 mb-1.5">
                                                            Your Email
                                                        </label>
                                                        <input
                                                            type="email"
                                                            required
                                                            disabled={contactStatus === 'sending'}
                                                            value={contactForm.email}
                                                            onChange={(e) =>
                                                                setContactForm((p) => ({
                                                                    ...p,
                                                                    email: e.target.value,
                                                                }))
                                                            }
                                                            placeholder="you@company.com"
                                                            className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/12 focus:border-cyan-300/65 focus:bg-white/[0.08] focus:outline-none text-sm text-white placeholder:text-white/30 disabled:opacity-60 transition-all"
                                                        />
                                                    </div>

                                                    <div>
                                                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/55 mb-1.5">
                                                            Message
                                                        </label>
                                                        <textarea
                                                            rows={4}
                                                            required
                                                            disabled={contactStatus === 'sending'}
                                                            value={contactForm.message}
                                                            onChange={(e) =>
                                                                setContactForm((p) => ({
                                                                    ...p,
                                                                    message: e.target.value,
                                                                }))
                                                            }
                                                            placeholder="Hi Dinesh, I'd love to discuss an opportunity..."
                                                            className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/12 focus:border-cyan-300/65 focus:bg-white/[0.08] focus:outline-none text-sm text-white placeholder:text-white/30 resize-none disabled:opacity-60 transition-all"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <AnimatePresence>
                                                {contactFeedback &&
                                                    (contactStatus === 'sent' ||
                                                        contactStatus === 'needs_activation' ||
                                                        contactStatus === 'error') && (
                                                        <motion.div
                                                            key={contactStatus}
                                                            initial={{ opacity: 0, y: 6 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            exit={{ opacity: 0, y: -4 }}
                                                            className={`mt-4 px-3.5 py-2.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                                                                contactStatus === 'sent'
                                                                    ? 'bg-emerald-400/12 border-emerald-400/35 text-emerald-200'
                                                                    : contactStatus === 'needs_activation'
                                                                      ? 'bg-amber-400/12 border-amber-400/35 text-amber-100'
                                                                      : 'bg-rose-500/12 border-rose-400/35 text-rose-200'
                                                            }`}
                                                        >
                                                            {contactStatus === 'sent' ? (
                                                                <Check
                                                                    size={14}
                                                                    className="shrink-0 mt-0.5 text-emerald-300"
                                                                />
                                                            ) : (
                                                                <AlertCircle
                                                                    size={14}
                                                                    className="shrink-0 mt-0.5"
                                                                />
                                                            )}
                                                            <span>{contactFeedback}</span>
                                                        </motion.div>
                                                    )}
                                            </AnimatePresence>

                                            <motion.button
                                                type="submit"
                                                disabled={contactStatus === 'sending'}
                                                whileHover={{ scale: 1.02, y: -1 }}
                                                whileTap={{ scale: 0.98 }}
                                                onMouseEnter={() => playHoverSound()}
                                                className={`btn-sheen-sweep mt-5 w-full py-3.5 px-5 rounded-xl font-black text-xs uppercase tracking-[0.2em] text-[#050b1d] flex items-center justify-center gap-2 transition-all disabled:opacity-75 ${
                                                    contactStatus === 'sent'
                                                        ? 'bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 shadow-[0_0_28px_rgba(52,211,153,0.45)]'
                                                        : 'bg-gradient-to-r from-amber-300 via-yellow-200 to-cyan-300 shadow-[0_0_24px_rgba(251,191,36,0.35)] hover:shadow-[0_0_38px_rgba(112,214,255,0.58)]'
                                                }`}
                                            >
                                                {contactStatus === 'sending' ? (
                                                    <>
                                                        <Loader2 size={15} className="animate-spin" /> Sending
                                                        Message...
                                                    </>
                                                ) : contactStatus === 'sent' ? (
                                                    <>
                                                        <Check size={15} /> Message Sent!
                                                    </>
                                                ) : (
                                                    <>
                                                        <Send size={14} /> Send Message
                                                    </>
                                                )}
                                            </motion.button>
                                        </form>
                                    </SpotlightCard>
                                </ElectricBorder>
                            </motion.div>
                        </div>
                    </div>

                    {/* Location & Direct Phone Pills */}
                    <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-white/60">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
                            <MapPin size={13} className="text-amber-300" /> Namakkal · Coimbatore, TN
                        </span>
                        <a
                            href="tel:+919789255214"
                            onMouseEnter={() => playHoverSound()}
                            onClick={() => playClickSound()}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-amber-300/45 hover:text-amber-200 transition-colors"
                        >
                            <Phone size={13} className="text-amber-300" /> (+91) 9789255214
                        </a>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/35">
                        <Sparkles className="w-3 h-3" style={{ color: sparkColor }} />
                        <span>Click email to copy · Or fire a live message straight to inbox</span>
                    </div>
                </div>
            </ClickSpark>
        </div>
    );
}
