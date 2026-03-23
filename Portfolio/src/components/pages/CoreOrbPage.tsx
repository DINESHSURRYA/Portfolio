import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export function CoreOrbPage() {
    const navigate = useNavigate();

    return (
        <motion.div
            className="h-screen w-screen flex items-center justify-center bg-[#050b1d] overflow-hidden relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 1 }}
        >
            {/* Background Logo removed as per user request */}

            <div className="main-orb-wrapper cursor-pointer relative z-10" onClick={() => navigate('/binary')}>
                {/* Outer Ring removed for a cleaner look */}
                
                <motion.div
                    className="pearl-orb"
                    whileHover={{ scale: 1.05, boxShadow: '0 0 100px rgba(112, 214, 255, 0.4)' }}
                    animate={{
                        boxShadow: ['0 0 60px rgba(26, 42, 85, 0.6)', '0 0 100px rgba(112, 214, 255, 0.4)', '0 0 60px rgba(26, 42, 85, 0.6)'],
                        rotate: 360
                    }}
                    transition={{
                        boxShadow: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                        rotate: { duration: 25, repeat: Infinity, ease: "linear" }
                    }}
                >
                    <div className="image-container">
                        <motion.img
                            src="/assets/stipple_koi_fish.png"
                            className="rotating-image koi-fish pointer-events-none"
                            alt="Koi"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        />
                    </div>
                </motion.div>
                <span className="orb-hint mt-4 block text-center">click to begin ✦</span>
                
                <button 
                    onClick={(e) => { e.stopPropagation(); navigate('/kite'); }}
                    className="mt-8 px-6 py-2 border border-white/10 rounded-full text-white/40 hover:text-cyan-400 hover:border-cyan-400/50 transition-all text-[10px] tracking-widest uppercase"
                >
                    Launch Flight Mode
                </button>
            </div>
        </motion.div>
    );
}
