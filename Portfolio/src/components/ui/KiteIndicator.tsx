import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { projectsData } from '../../data/portfolioData';

export function KiteIndicator() {
    const { scrollYProgress } = useScroll();
    const [isVisible, setIsVisible] = useState(false);
    
    // Smooth movement for the kite
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 80,
        damping: 25,
        restDelta: 0.001
    });

    // INVERTED MOVEMENT: 
    // scrollProgress 0 (top) -> Kite at BOTTOM (90%)
    // scrollProgress 1 (bottom) -> Kite at TOP (10%)
    const y = useTransform(smoothProgress, [0, 1], ["90%", "0%"]);
    
    // Physical swaying based on scroll velocity (derived from progress change)
    const rotate = useTransform(smoothProgress, p => Math.sin(p * 30) * 12);

    // Calculate Dynamic Rows and Bells
    const totalProjects = Object.keys(projectsData).length;
    const totalRows = Math.ceil(totalProjects / 2);
    
    // Current Row reached based on scroll progress
    const [currentRow, setCurrentRow] = useState(1);
    
    useEffect(() => {
        const unsubscribe = scrollYProgress.onChange(p => {
            // Map 0-1 progress to 1-totalRows
            const row = Math.min(totalRows, Math.floor(p * totalRows) + 1);
            if (row !== currentRow) setCurrentRow(row);
        });
        return () => unsubscribe();
    }, [scrollYProgress, totalRows, currentRow]);

    useEffect(() => {
        const checkScrollable = () => {
            setIsVisible(document.documentElement.scrollHeight > window.innerHeight);
        };
        checkScrollable();
        window.addEventListener('resize', checkScrollable);
        window.addEventListener('scroll', checkScrollable);
        return () => {
            window.removeEventListener('resize', checkScrollable);
            window.removeEventListener('scroll', checkScrollable);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div className="fixed right-8 top-12 bottom-12 w-1 z-[1000] pointer-events-none">
            {/* Minimalist Track */}
            <div className="absolute inset-x-0 top-0 bottom-0 bg-white/5 rounded-full border-l border-white/10" />
            
            {/* The Kite Wrapper */}
            <motion.div
                className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center"
                style={{ top: y, rotate }}
            >
                {/* Kite Bloom/Glow Streak (Trailing Effect) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-cyan-500/20 blur-[40px] rounded-full animate-pulse" />

                {/* Main Kite Body */}
                <div className="relative w-12 h-16 flex items-center justify-center">
                    <svg viewBox="0 0 100 130" className="w-full h-full drop-shadow-[0_0_15px_rgba(112,214,255,0.8)]">
                        <defs>
                            <linearGradient id="kiteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#70d6ff" />
                                <stop offset="100%" stopColor="#a855f7" />
                            </linearGradient>
                        </defs>
                        <motion.path 
                            d="M50 0 L100 65 L50 130 L0 65 Z" 
                            fill="rgba(2, 6, 23, 0.9)" 
                            stroke="url(#kiteGrad)" 
                            strokeWidth="4"
                            animate={{ 
                                stroke: ["#70d6ff", "#a855f7", "#f43f5e", "#70d6ff"]
                            }}
                            transition={{ duration: 6, repeat: Infinity }}
                        />
                        {/* Interior Cross */}
                        <path d="M50 0 L50 130 M0 65 L100 65" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                        
                        <text x="50" y="55" fontSize="30" fontWeight="900" textAnchor="middle" fill="white" className="select-none">DS</text>
                        <text x="50" y="85" fontSize="18" fontWeight="700" textAnchor="middle" fill="rgba(112,214,255,0.8)" className="select-none glow-text">66</text>
                    </svg>
                </div>

                {/* Ribbon Tail with Bells */}
                <div className="relative flex flex-col items-center pt-2">
                    {/* Flowing Ribbon */}
                    <svg className="absolute top-0 w-24 h-64 pointer-events-none" style={{ left: '-8px' }}>
                        <motion.path
                            d="M8 0 C8 30, 40 30, 40 60 S8 90, 8 120"
                            stroke="rgba(112,214,255,0.4)"
                            strokeWidth="1.5"
                            fill="none"
                            animate={{ d: [
                                "M8 0 C8 30, 40 30, 40 60 S8 90, 8 120",
                                "M8 0 C8 30, -20 30, -20 60 S8 90, 8 120",
                                "M8 0 C8 30, 40 30, 40 60 S8 90, 8 120"
                            ]}}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </svg>

                    {/* Sequential Bells based on Row Count */}
                    <div className="flex flex-col gap-4 mt-8 relative z-10 scale-75">
                        <AnimatePresence>
                            {Array.from({ length: currentRow }).map((_, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ scale: 0, opacity: 0, y: -10 }}
                                    animate={{ scale: 1, opacity: 1, y: 0 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    className={`w-6 h-6 rounded-full glass-bell flex items-center justify-center text-[8px] font-black text-white/50 border border-cyan-500/30 shadow-[0_0_10px_rgba(112,214,255,0.2)] ${
                                        i % 2 === 0 ? '-translate-x-3' : 'translate-x-3'
                                    }`}
                                >
                                    {i + 1}
                                    {/* Small Glow Sparkle */}
                                    <div className="absolute inset-0 rounded-full animate-pulse bg-cyan-400/10" />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
