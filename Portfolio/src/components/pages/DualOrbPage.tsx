import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';

type OrbPhase = 'idle' | 'path' | 'ignite' | 'expand' | 'reveal';
type OrbSide = 'left' | 'right';

interface OrbData {
    id: OrbSide;
    label: string;
    subLabel: string;
    description: string;
    color: string;
    activeColor: string;
    image: string;
    path: string;
}

const ORB_CONFIG: Record<OrbSide, OrbData & { hoverMessages: string[] }> = {
    left: {
        id: 'left',
        label: "Visual Essence",
        subLabel: "Creative Identity",
        description: "The artistic core where design meets motion. Exploring the fluid boundaries of digital aesthetics and visual storytelling.",
        color: "rgba(59, 130, 246, 0.4)",
        activeColor: "rgba(112, 214, 255, 1)",
        image: "/assets/stipple_koi_fish.png",
        path: "/module/creative",
        hoverMessages: [
            "Who is DS?",
            "Curious to uncover DS?",
            "Step in... discover the unknown.",
            "More behind the name DS."
        ]
    },
    right: {
        id: 'right',
        label: "System Logic",
        subLabel: "Architectural Core",
        description: "The structural foundation of logic and efficiency. Crafting robust systems that drive complex interactions with seamless precision.",
        color: "rgba(168, 85, 247, 0.4)",
        activeColor: "rgba(244, 114, 182, 1)",
        image: "/assets/stipple_koi_fish.png",
        path: "/module/logic",
        hoverMessages: [
            "He is DS.",
            "This is DS.",
            "The identity. The creator. DS.",
            "You’re looking at DS."
        ]
    }
};

export function DualOrbPage() {
    const navigate = useNavigate();
    const [phase, setPhase] = useState<OrbPhase>('idle');
    const [selectedOrb, setSelectedOrb] = useState<OrbSide | null>(null);
    const [hoveredOrb, setHoveredOrb] = useState<OrbSide | null>(null);
    const [msgIndex, setMsgIndex] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (hoveredOrb) {
            const interval = setInterval(() => {
                setMsgIndex((prev) => (prev + 1) % ORB_CONFIG[hoveredOrb].hoverMessages.length);
            }, 2500);
            return () => clearInterval(interval);
        } else {
            setMsgIndex(0);
        }
    }, [hoveredOrb]);

    const handleOrbClick = (side: OrbSide) => {
        if (phase !== 'idle') return;
        setSelectedOrb(side);
        setPhase('path');
    };

    useEffect(() => {
        if (phase === 'path') {
            const timer = setTimeout(() => setPhase('ignite'), 1200);
            return () => clearTimeout(timer);
        }
        if (phase === 'ignite') {
            const timer = setTimeout(() => setPhase('expand'), 1800);
            return () => clearTimeout(timer);
        }
        if (phase === 'expand') {
            const timer = setTimeout(() => setPhase('reveal'), 800);
            return () => clearTimeout(timer);
        }
    }, [phase]);

    const getOrbVariants = (side: OrbSide): any => {
        const isSelected = selectedOrb === side;
        const isOtherSelected = selectedOrb !== null && selectedOrb !== side;

        return {
            idle: {
                x: side === 'left' ? '-25vw' : '25vw',
                y: [0, -20, 0],
                opacity: 1,
                scale: 1,
                rotate: side === 'left' ? 360 : -360,
                transition: {
                    rotate: { duration: 30, repeat: Infinity, ease: "linear" },
                    y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }
            },
            path: isSelected ? {
                x: 0,
                y: [0, -150, 0],
                scale: 1.2,
                transition: {
                    x: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
                    y: { duration: 1.2, ease: "easeInOut" },
                    scale: { duration: 1.2 }
                }
            } : (isOtherSelected ? { opacity: 0, scale: 0.8, transition: { duration: 0.8 } } : { opacity: 1 }),
            ignite: isSelected ? {
                scale: 1.1,
                rotate: 720,
                transition: {
                    rotate: { duration: 2, ease: [0.16, 1, 0.3, 1] },
                    scale: { duration: 1.8, ease: "easeInOut" }
                }
            } : {},
            expand: isSelected ? {
                scale: 2.5,
                opacity: 1,
                transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] }
            } : {},
            reveal: isSelected ? {
                scale: 2.2,
                y: -150,
                transition: { duration: 1, ease: "easeInOut" }
            } : {}
        };
    };

    return (
        <motion.div
            ref={containerRef}
            className="fixed inset-0 w-screen h-screen bg-[#020617] overflow-hidden flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            {/* Cinematic Background - Energy Field */}
            <div className="absolute inset-0 z-0">
                <div className={`absolute inset-0 bg-radial-gradient from-blue-500/5 to-transparent transition-opacity duration-1000 ${phase !== 'idle' ? 'opacity-20' : 'opacity-0'}`} />
                <motion.div 
                    className="absolute inset-0 opacity-20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                    style={{ background: 'radial-gradient(circle at center, rgba(112, 214, 255, 0.05) 0%, transparent 70%)' }}
                />
                
                {/* Parallax Particles (Simplified CSS particles) */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-white/20 rounded-full"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                            }}
                            animate={{
                                y: [-20, 20],
                                opacity: [0.2, 0.5, 0.2],
                                scale: [1, 1.5, 1]
                            }}
                            transition={{
                                duration: 3 + Math.random() * 5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Path Trails (visible only during path phase) */}
            <AnimatePresence>
                {phase === 'path' && (
                    <motion.div
                        className="absolute inset-0 z-10 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <svg className="w-full h-full">
                            <motion.path
                                d={`M ${selectedOrb === 'left' ? '25%' : '75%'}, 50% Q 50%, 20% 50%, 50%`}
                                fill="none"
                                stroke={ORB_CONFIG[selectedOrb!].activeColor}
                                strokeWidth="2"
                                strokeDasharray="10 20"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 0.3 }}
                                transition={{ duration: 1.2, ease: "easeInOut" }}
                            />
                        </svg>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Orbiting Interface Elements */}
            <AnimatePresence>
                {phase === 'ignite' && (
                    <motion.div
                        className="absolute z-15 pointer-events-none"
                        initial={{ scale: 0.8, opacity: 0, rotate: 0 }}
                        animate={{ scale: 1.5, opacity: 0.6, rotate: 360 }}
                        exit={{ scale: 2.5, opacity: 0 }}
                        transition={{ duration: 2, ease: "easeOut" }}
                    >
                        <div className="w-[400px] h-[400px] border border-cyan-500/20 rounded-full border-dashed" />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Shockwave Burst */}
            <AnimatePresence>
                {phase === 'expand' && (
                    <motion.div
                        className="absolute z-30 pointer-events-none w-[100px] h-[100px] bg-white rounded-full"
                        initial={{ scale: 0, opacity: 0.8 }}
                        animate={{ scale: 20, opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                )}
            </AnimatePresence>

            {/* ORBS */}
            {(['left', 'right'] as OrbSide[]).map((side) => (
                <motion.div
                    key={side}
                    className="absolute z-20 cursor-none flex flex-col items-center group"
                    initial="idle"
                    animate={phase}
                    variants={getOrbVariants(side)}
                    onClick={() => handleOrbClick(side)}
                    onMouseEnter={() => setHoveredOrb(side)}
                    onMouseLeave={() => setHoveredOrb(null)}
                >
                    {/* Holographic Hover Text */}
                    <AnimatePresence>
                        {hoveredOrb === side && phase === 'idle' && (
                            <motion.div
                                className="absolute -top-32 w-[300px] text-center pointer-events-none"
                                initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
                                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
                                transition={{ duration: 0.3 }}
                            >
                                <motion.div 
                                    className="relative"
                                    animate={{ x: [-1, 1, -1] }}
                                    transition={{ repeat: Infinity, duration: 0.1 }}
                                >
                                    <span className={`text-2xl font-black tracking-tighter uppercase italic ${side === 'left' ? 'text-cyan-400 drop-shadow-[0_0_10px_#22d3ee]' : 'text-purple-400 drop-shadow-[0_0_10px_#c084fc]'} holographic-flicker`}>
                                        {ORB_CONFIG[side].hoverMessages[msgIndex]}
                                    </span>
                                    
                                    {/* Sub-label trail */}
                                    <motion.div 
                                        className="h-[1px] bg-white/20 mt-2 mx-auto"
                                        initial={{ width: 0 }}
                                        animate={{ width: '60%' }}
                                    />
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Orb Glow & Ring */}
                    <motion.div 
                        className="absolute inset-[-40px] rounded-full border border-white/5"
                        animate={phase === 'ignite' ? { scale: [1, 1.2, 1], borderColor: ORB_CONFIG[side].activeColor, opacity: [0.1, 0.4, 0.1] } : {}}
                        transition={{ repeat: Infinity, duration: 2 }}
                    />

                    {/* Main Orb Body */}
                    <motion.div
                        className="split-orb relative overflow-hidden"
                        style={{
                            borderColor: phase === 'ignite' && selectedOrb === side ? ORB_CONFIG[side].activeColor : ORB_CONFIG[side].color,
                            boxShadow: phase === 'ignite' && selectedOrb === side 
                                ? `0 0 100px ${ORB_CONFIG[side].activeColor}` 
                                : `0 0 50px ${ORB_CONFIG[side].color}`
                        }}
                        whileHover={phase === 'idle' ? { scale: 1.1, boxShadow: `0 0 60px ${ORB_CONFIG[side].activeColor}` } : {}}
                    >
                        {/* Energy Distortion Overlay */}
                        <motion.div 
                            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none"
                            animate={{ x: ['-100%', '100%'] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        />

                        {/* Core Image Container */}
                        <div className="image-container p-4">
                            <motion.img
                                src={ORB_CONFIG[side].image}
                                className="koi-fish w-full h-full object-contain"
                                animate={{ rotate: side === 'left' ? -360 : 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                style={{
                                    filter: phase === 'ignite' && selectedOrb === side 
                                        ? `drop-shadow(0 0 20px ${ORB_CONFIG[side].activeColor}) brightness(1.5)` 
                                        : `drop-shadow(0 0 10px ${ORB_CONFIG[side].activeColor})`
                                }}
                            />
                        </div>

                        {/* Internal Energy Pulse */}
                        <AnimatePresence>
                            {phase === 'ignite' && selectedOrb === side && (
                                <motion.div
                                    className="absolute inset-0 bg-white"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: [0, 0.2, 0] }}
                                    transition={{ repeat: Infinity, duration: 0.5 }}
                                />
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Label - visible during idle */}
                    {phase === 'idle' && (
                        <motion.div 
                            className="mt-6 text-center"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <h3 className="text-white/80 font-bold tracking-[0.2em] uppercase text-xs">
                                {ORB_CONFIG[side].label}
                            </h3>
                            <div className="h-[1px] w-8 bg-white/20 mx-auto mt-2 scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                        </motion.div>
                    )}
                </motion.div>
            ))}

            {/* AI Persona Guidance Layer */}
            <AnimatePresence>
                {hoveredOrb && phase === 'idle' && (
                    <motion.div
                        className="absolute bottom-12 z-30 flex flex-col items-center gap-2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                    >
                        <div className="flex items-center gap-3">
                            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-white/20" />
                            <span className="text-[10px] uppercase tracking-[6px] text-white/40 font-bold">
                                {hoveredOrb === 'left' ? "Discovery Sequence Available" : "Identity Core Detected"}
                            </span>
                            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-white/20" />
                        </div>
                        <p className="text-white/20 text-[9px] uppercase tracking-[4px]">
                            {hoveredOrb === 'left' ? "Explore the unknown..." : "Reveal the creator."}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Reveal Dialog UI */}
            <AnimatePresence>
                {phase === 'reveal' && selectedOrb && (
                    <motion.div
                        className="absolute bottom-[15vh] z-40 w-full max-w-xl px-6"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-[1px] flex-1 bg-white/10" />
                                <span className="text-[10px] uppercase tracking-[4px] text-cyan-400 font-bold">
                                    System Active
                                </span>
                                <div className="h-[1px] flex-1 bg-white/10" />
                            </div>
                            
                            <h2 className="text-4xl font-black mb-2 text-white">
                                {ORB_CONFIG[selectedOrb].label}
                            </h2>
                            <p className="text-cyan-400/80 text-sm font-bold tracking-widest uppercase mb-6">
                                {ORB_CONFIG[selectedOrb].subLabel}
                            </p>
                            
                            <p className="text-white/60 leading-relaxed mb-8">
                                {ORB_CONFIG[selectedOrb].description}
                            </p>

                            <div className="flex flex-col gap-3">
                                <motion.button
                                    className="w-full py-4 rounded-xl font-bold bg-white text-black transition-transform active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                                    whileHover={{ scale: 1.02 }}
                                    onClick={() => navigate('/hub')}
                                >
                                    Explore Hub
                                </motion.button>
                                
                                <motion.button
                                    className="w-full py-3 rounded-xl font-bold bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 transition-all active:scale-95 text-xs uppercase tracking-widest"
                                    whileHover={{ scale: 1.01 }}
                                    onClick={() => {
                                        setPhase('idle');
                                        setSelectedOrb(null);
                                    }}
                                >
                                    Back to Dual Orb Page
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Background Grain/Noise Effect */}
            <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </motion.div>
    );
}
