import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../../hooks/useAudio';
import { requestFullscreenSafe } from '../../logic/bookNavigation';

const SESSION_KEY = 'ds66_audio_prompt_answered';

export function AudioPromptModal() {
    const { setMuted } = useAudio();
    const [open, setOpen] = useState(() => {
        try {
            return !sessionStorage.getItem(SESSION_KEY);
        } catch {
            return true;
        }
    });

    const handleChoice = (shouldUnmute: boolean) => {
        requestFullscreenSafe();
        setMuted(!shouldUnmute);
        try {
            sessionStorage.setItem(SESSION_KEY, shouldUnmute ? 'unmuted' : 'muted');
        } catch {
            // ignore storage errors
        }
        setOpen(false);
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    data-audio-modal="open"
                    className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-[#030714]/70 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                >
                    <motion.div
                        className="relative w-full max-w-md rounded-3xl p-[1px] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
                        style={{
                            background:
                                'linear-gradient(135deg, rgba(112, 214, 255, 0.45), rgba(255, 255, 255, 0.08) 45%, rgba(192, 132, 252, 0.45))',
                        }}
                        initial={{ opacity: 0, scale: 0.9, y: 18, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 0.94, y: -12, filter: 'blur(8px)' }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                        {/* Inner Glassmorphic Surface */}
                        <div className="relative rounded-[23px] bg-[#070f26]/80 backdrop-blur-2xl px-7 py-8 text-center overflow-hidden">
                            {/* Ambient top glass sheen */}
                            <div
                                className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-40 rounded-full blur-3xl opacity-35"
                                style={{
                                    background:
                                        'radial-gradient(circle, rgba(112, 214, 255, 0.8), rgba(168, 85, 247, 0.5), transparent 70%)',
                                }}
                            />

                            {/* Animated Equalizer / Audio Pulse Emblem */}
                            <div className="relative mx-auto mb-5 w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-center shadow-[0_0_30px_rgba(112,214,255,0.2)]">
                                <div className="flex items-end gap-[3.5px] h-6">
                                    {[0.4, 0.95, 0.6, 1, 0.5].map((height, i) => (
                                        <motion.span
                                            key={i}
                                            className="w-[3px] rounded-full bg-gradient-to-t from-cyan-400 to-purple-300"
                                            animate={{
                                                height: [
                                                    `${Math.round(height * 10)}px`,
                                                    `${Math.round(height * 22)}px`,
                                                    `${Math.round(height * 8)}px`,
                                                ],
                                            }}
                                            transition={{
                                                duration: 0.9 + i * 0.14,
                                                repeat: Infinity,
                                                ease: 'easeInOut',
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Catchy Badge */}
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-300/25 mb-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
                                <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-cyan-200">
                                    Immersive Audio
                                </span>
                            </div>

                            {/* Headline */}
                            <h2 className="text-2xl sm:text-[26px] font-black tracking-tight text-white mb-2.5">
                                Sound On.{' '}
                                <span className="bg-gradient-to-r from-cyan-300 via-white to-purple-300 bg-clip-text text-transparent">
                                    Feel DS_66.
                                </span>
                            </h2>

                            {/* Description */}
                            <p className="text-sm text-white/60 leading-relaxed mb-7 max-w-xs mx-auto">
                                For the best experience, unmute and listen to the ambient audio as you step inside.
                            </p>

                            {/* Actions */}
                            <div className="flex flex-col sm:flex-row gap-3">
                                <motion.button
                                    type="button"
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={() => handleChoice(true)}
                                    className="flex-1 flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl font-bold text-sm text-[#050b1d] bg-gradient-to-r from-cyan-300 via-sky-200 to-purple-300 shadow-[0_0_28px_rgba(112,214,255,0.4)] hover:shadow-[0_0_38px_rgba(112,214,255,0.65)] transition-shadow"
                                >
                                    <Volume2 className="w-4 h-4" />
                                    <span>Unmute &amp; Listen</span>
                                </motion.button>

                                <motion.button
                                    type="button"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={() => handleChoice(false)}
                                    className="flex-1 flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl font-semibold text-sm text-white/70 bg-white/[0.05] border border-white/12 hover:bg-white/[0.1] hover:text-white transition-colors"
                                >
                                    <VolumeX className="w-4 h-4" />
                                    <span>Stay Muted</span>
                                </motion.button>
                            </div>

                            <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-white/30">
                                You can toggle sound anytime at the bottom left
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
