import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { bentoTiles } from '../../data/portfolioData';

const accents: Record<string, string> = {
    profile: 'rgba(112, 214, 255, 0.4)',    // Cyan
    projects: 'rgba(168, 85, 247, 0.4)',   // Purple
    skills: 'rgba(244, 63, 94, 0.4)',      // Rose
    experience: 'rgba(34, 197, 94, 0.4)',  // Green
    contact: 'rgba(234, 179, 8, 0.4)',     // Yellow
    achievements: 'rgba(59, 130, 246, 0.4)',// Blue
};

export function ExploreHub() {
    const navigate = useNavigate();

    return (
        <motion.div
            className="min-h-screen w-screen bg-[#020617] p-10 flex flex-col items-center justify-center relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8 }}
        >
            <div className="absolute top-10 right-10 z-[100]">
                <button
                    className="text-white/40 hover:text-white transition-all uppercase tracking-[4px] text-xs font-black px-6 py-3 border border-white/5 rounded-full bg-white/5 backdrop-blur-md"
                    onClick={() => navigate('/')}
                >
                    Back to Core
                </button>
            </div>

            <div className="bento-grid gap-6 max-w-[1200px] w-full">
                {bentoTiles.map((tile, index) => {
                    const accent = accents[tile.key] || accents.profile;
                    return (
                        <motion.div
                            key={tile.key}
                            className={`bento-tile ${tile.cssClass} group cursor-pointer overflow-hidden p-8`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ 
                                y: -10, 
                                borderColor: accent, 
                                boxShadow: `0 0 50px ${accent.replace('0.4', '0.1')}`
                            }}
                            onClick={() => navigate(`/module/${index + 1}`)}
                        >
                            <div className="box-tag mb-4 transition-colors duration-300" style={{ color: accent.replace('0.4', '0.8') }}>
                                {tile.badge}
                            </div>
                            <h3 className="tile-title text-3xl mb-4 font-black tracking-tighter transition-transform duration-300 group-hover:translate-x-1">
                                {tile.title}
                            </h3>
                            <p className="tile-desc text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors">
                                {tile.desc}
                            </p>
                            
                            {/* Hover Decorative Element */}
                            <div 
                                className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity" 
                                style={{ background: accent }}
                            />
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
}
