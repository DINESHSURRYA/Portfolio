import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export function DualOrbPage() {
    const navigate = useNavigate();
    const [selectedOrb, setSelectedOrb] = useState<'left' | 'right' | null>(null);

    const handleOrbClick = (orb: 'left' | 'right') => {
        setSelectedOrb(orb);
        setTimeout(() => {
            navigate(`/dialog/${orb}`);
        }, 1000);
    };

    return (
        <motion.div
            className="h-screen w-screen relative bg-[#020617] overflow-hidden"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.8 }}
        >
            {/* Left Orb */}
            <motion.div
                className={`absolute left-[15%] top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 cursor-pointer z-20`}
                animate={selectedOrb === 'left' ? { left: '50%', scale: 1.5, x: '-50%' } : (selectedOrb === 'right' ? { opacity: 0.3 } : {})}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                onClick={() => handleOrbClick('left')}
            >
                <div className="orb-ring scale-[0.7]" />
                <motion.div
                    className="split-orb"
                    whileHover={{ scale: 1.05 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    style={{ borderColor: 'rgba(59, 130, 246, 0.4)', boxShadow: '0 0 50px rgba(59, 130, 246, 0.3)' }}
                >
                    <div className="image-container">
                        <motion.img
                            src="/assets/stipple_koi_fish.png"
                            className="rotating-image koi-fish"
                            alt="Left"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        />
                    </div>
                </motion.div>
                <span className="orb-label opacity-0 hover:opacity-100 transition-opacity">who is DS?</span>
            </motion.div>

            {/* Right Orb */}
            <motion.div
                className={`absolute right-[15%] top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 cursor-pointer z-20`}
                animate={selectedOrb === 'right' ? { right: '50%', scale: 1.5, x: '50%' } : (selectedOrb === 'left' ? { opacity: 0.3 } : {})}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                onClick={() => handleOrbClick('right')}
            >
                <div className="orb-ring scale-[0.7]" />
                <motion.div
                    className="split-orb"
                    whileHover={{ scale: 1.05 }}
                    animate={{ rotate: -360 }}
                    transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                    style={{ borderColor: 'rgba(168, 85, 247, 0.4)', boxShadow: '0 0 50px rgba(168, 85, 247, 0.3)' }}
                >
                    <div className="image-container">
                        <motion.img
                            src="/assets/stipple_koi_fish.png"
                            className="rotating-image koi-fish"
                            alt="Right"
                            animate={{ rotate: -360 }}
                            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                        />
                    </div>
                </motion.div>
                <span className="orb-label opacity-0 hover:opacity-100 transition-opacity">he is DS!!!</span>
            </motion.div>

            <div className="center-logo visible">
                <div className="logo-text">DS_66</div>
            </div>
        </motion.div>
    );
}
