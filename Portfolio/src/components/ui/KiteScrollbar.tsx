import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export function KiteScrollbar() {
    const { scrollYProgress } = useScroll();
    const [isVisible, setIsVisible] = useState(false);

    // Smooth movement for the kite
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Translate progress (0-1) to top position (0-92% to keep kite within track)
    const y = useTransform(smoothProgress, [0, 1], ["0%", "92%"]);
    
    // Animate rotation based on progress (simulated swaying)
    const rotate = useTransform(smoothProgress, p => Math.sin(p * 20) * 15);

    useEffect(() => {
        const checkScrollable = () => {
            const isScrollable = document.documentElement.scrollHeight > window.innerHeight;
            setIsVisible(isScrollable);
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
        <div className="fixed right-6 top-10 bottom-10 w-1 z-[1000] pointer-events-none">
            {/* Scroll Track */}
            <div className="absolute inset-0 bg-white/5 rounded-full border-l border-white/10" />
            
            {/* Glowing Indicator Progress Line */}
            <motion.div 
                className="absolute top-0 w-full bg-cyan-500/10 shadow-[0_0_15px_rgba(112,214,255,0.2)]"
                style={{ height: y }}
            />

            {/* Kite Thumb */}
            <motion.div
                className="absolute left-1/2 -translate-x-1/2 w-8 h-10 pointer-events-none"
                style={{ top: y, rotate }}
            >
                {/* Kite Diamond Body */}
                <div className="relative w-full h-full">
                    <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-[0_0_12px_rgba(112,214,255,0.6)]">
                        <path 
                            d="M50 0 L100 60 L50 120 L0 60 Z" 
                            fill="rgba(2, 6, 23, 0.8)" 
                            stroke="#70d6ff" 
                            strokeWidth="5" 
                        />
                        <path d="M50 0 L50 120 M0 60 L100 60" stroke="#70d6ff" strokeWidth="2.5" opacity="0.6" />
                        <text x="50" y="55" fontSize="28" fontWeight="900" textAnchor="middle" fill="white" style={{ fontFamily: 'Inter, sans-serif' }}>DS</text>
                        <text x="50" y="82" fontSize="16" fontWeight="700" textAnchor="middle" fill="#70d6ff" style={{ fontFamily: 'Inter, sans-serif' }}>66</text>
                    </svg>

                    {/* Kite Tail */}
                    <div className="absolute top-[100%] left-1/2 -translate-x-1/2 w-[2px] h-12 bg-gradient-to-bottom from-[#70d6ff] to-transparent origin-top animate-kite-tail">
                        <div className="absolute -bottom-2 -left-1 w-2 h-2 rounded-full border border-[#70d6ff] bg-[#050b1d] shadow-[0_0_8px_#70d6ff]" />
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
