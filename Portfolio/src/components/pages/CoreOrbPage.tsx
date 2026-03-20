import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export function CoreOrbPage() {
    const navigate = useNavigate();

    return (
        <motion.div
            className="h-screen w-screen flex items-center justify-center bg-[#020617] overflow-hidden relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 1 }}
        >
            {/* Background Logo */}
            <div className="center-logo visible pointer-events-none select-none z-0">
                <div className="logo-text opacity-10">DS_66</div>
            </div>

            <div className="main-orb-wrapper cursor-pointer relative z-10" onClick={() => navigate('/binary')}>
                {/* Outer Ring */}
                <div className="orb-ring" />
                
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
            </div>
        </motion.div>
    );
}
