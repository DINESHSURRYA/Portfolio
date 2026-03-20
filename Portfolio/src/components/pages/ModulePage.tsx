import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { bentoTiles, projectsData, skillsData, timelineData, achievementsData } from '../../data/portfolioData';
import { Github, Mail, Linkedin, Twitter, ExternalLink, Calendar, MapPin, Award } from 'lucide-react';

const accents: Record<string, string> = {
    profile: 'rgba(112, 214, 255, 0.4)',    // Cyan
    projects: 'rgba(168, 85, 247, 0.4)',   // Purple
    skills: 'rgba(244, 63, 94, 0.4)',      // Rose
    experience: 'rgba(34, 197, 94, 0.4)',  // Green
    contact: 'rgba(234, 179, 8, 0.4)',     // Yellow
    achievements: 'rgba(59, 130, 246, 0.4)',// Blue
};

export function ModulePage() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const index = parseInt(id || '1') - 1;
    const tile = bentoTiles[index];
    const accent = accents[tile?.key || 'profile'] || accents.profile;

    if (!tile) return null;

    const renderContent = () => {
        switch (tile.key) {
            case 'projects':
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 pb-10">
                        {Object.values(projectsData).map((project, i) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="group relative bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-purple-500/50 transition-all overflow-hidden"
                            >
                                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                                <p className="text-white/40 text-xs uppercase tracking-widest mb-3 font-bold">{project.tag}</p>
                                <p className="text-white/60 text-sm mb-4 line-clamp-2">{project.desc}</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map(t => <span key={t} className="text-[10px] bg-white/5 px-2 py-0.5 rounded border border-white/10 text-white/80">{t}</span>)}
                                </div>
                                <div className="flex gap-4">
                                    <a href={project.githubUrl} target="_blank" className="text-white/40 hover:text-white transition-colors"><Github size={16} /></a>
                                    {project.liveUrl && <a href={project.liveUrl} target="_blank" className="text-white/40 hover:text-white transition-colors"><ExternalLink size={16} /></a>}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                );
            case 'skills':
                return (
                    <div className="space-y-8 mt-10">
                        {skillsData.map((cat, i) => (
                            <motion.div key={cat.category} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                                <h3 className="text-rose-400 text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <span className="w-8 h-px bg-rose-400/30" /> {cat.category}
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {cat.items.map(skill => (
                                        <div key={skill} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-lg font-medium hover:bg-rose-500/10 hover:border-rose-500/40 transition-all">
                                            {skill}
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                );
            case 'experience':
                return (
                    <div className="space-y-10 mt-10 ml-4 border-l border-white/10 pl-8">
                        {timelineData.map((item, i) => (
                            <motion.div key={i} className="relative mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                                <div className="absolute -left-[45px] top-0 w-8 h-8 rounded-full bg-[#020617] border-2 border-green-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                                    <Calendar size={14} className="text-green-400" />
                                </div>
                                <span className="text-green-400 text-sm font-black tracking-widest uppercase mb-2 block">{item.year}</span>
                                <h3 className="text-2xl font-black mb-1">{item.title}</h3>
                                <p className="text-white/40 font-bold mb-4 flex items-center gap-2 italic"><MapPin size={14} /> {item.company}</p>
                                <p className="text-white/60 leading-relaxed text-lg">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                );
            case 'achievements':
                return (
                    <div className="space-y-6 mt-10">
                        {achievementsData.map((ach, i) => (
                            <motion.div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl flex gap-6 items-center hover:bg-blue-500/5 transition-colors" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}>
                                <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                                    <Award size={32} className="text-blue-400" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className="text-xl font-black">{ach.tag}</h3>
                                        <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">{ach.rank}</span>
                                    </div>
                                    <p className="text-white/60 leading-relaxed">{ach.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                );
            case 'contact':
                return (
                    <div className="mt-12 text-center flex flex-col items-center">
                        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="p-10 rounded-[50px] bg-yellow-500/5 border border-yellow-500/20 shadow-[0_0_100px_rgba(234,179,8,0.05)] max-w-md w-full">
                            <h3 className="text-3xl font-black mb-6">Let's Connect</h3>
                            <div className="space-y-4">
                                <a href="mailto:dineshsurrya66@gmail.com" className="flex items-center justify-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-yellow-500/10 hover:border-yellow-500/40 transition-all text-xl font-bold">
                                    <Mail size={24} /> Email Me
                                </a>
                                <div className="flex gap-4">
                                    <a href="https://github.com/DINESHSURRYA" target="_blank" className="flex-1 flex items-center justify-center gap-2 p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all"><Github /> Github</a>
                                    <a href="#" className="flex-1 flex items-center justify-center gap-2 p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-blue-500/10 transition-all"><Linkedin /> LinkedIn</a>
                                    <a href="#" className="flex-1 flex items-center justify-center gap-2 p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-cyan-500/10 transition-all"><Twitter /> Twitter</a>
                                </div>
                            </div>
                        </motion.div>
                        <p className="mt-10 text-white/30 text-sm max-w-xs leading-loose italic">
                            Currently exploring new horizons in AI and Full-Stack Engineering. Resonance frequency: Stable.
                        </p>
                    </div>
                );
            default: // profile
                return (
                    <div className="mt-10 text-center space-y-8">
                        <p className="text-white/70 leading-relaxed text-xl max-w-2xl mx-auto">{tile.desc}</p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-10">
                            <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                                <div className="text-4xl font-black mb-1 text-cyan-400">20+</div>
                                <div className="text-xs uppercase tracking-widest text-white/40">Projects</div>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                                <div className="text-4xl font-black mb-1 text-cyan-400">985</div>
                                <div className="text-xs uppercase tracking-widest text-white/40">CodeVita Rank</div>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 rounded-3xl col-span-2 md:col-span-1">
                                <div className="text-4xl font-black mb-1 text-cyan-400">4.0</div>
                                <div className="text-xs uppercase tracking-widest text-white/40">Industry Cert</div>
                            </div>
                        </div>
                    </div>
                );
        }
    };

    return (
        <motion.div
            className="min-h-screen w-screen bg-[#020617] flex items-start justify-center p-10 pt-24 relative overflow-x-hidden overflow-y-auto custom-scrollbar"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ type: "spring", damping: 25, stiffness: 120 }}
        >
            <div className="fixed top-10 left-10 z-[100]">
                <button
                    className="group flex items-center gap-3 text-white/40 hover:text-white transition-all uppercase tracking-[3px] text-xs font-black px-6 py-3 border border-white/5 rounded-full bg-white/5 backdrop-blur-md"
                    onClick={() => navigate('/hub')}
                >
                    <span className="group-hover:-translate-x-1 transition-transform">←</span> Return to Hub
                </button>
            </div>

            <motion.div
                className="max-w-[1000px] w-full p-12 rounded-[50px] border border-white/10 bg-white/5 backdrop-blur-[40px] relative z-10 mb-20"
                style={{ boxShadow: `0 0 120px ${accent.replace('0.4', '0.08')}` }}
            >
                <div
                    className="w-24 h-1.5 absolute top-10 left-1/2 -translate-x-1/2 rounded-full overflow-hidden"
                    style={{ background: 'rgba(255,255,255,0.05)' }}
                >
                    <motion.div className="h-full bg-white/40" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, ease: "easeOut" }} style={{ originX: 0, background: accent }} />
                </div>

                <div className="text-center pt-10">
                    <motion.h2 className="text-white/20 tracking-[6px] uppercase font-black text-xs mb-4" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                        {tile.badge}
                    </motion.h2>
                    <motion.h1 className="text-5xl md:text-7xl font-black mb-2 tracking-tighter" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} style={{ textShadow: `0 0 40px ${accent.replace('0.4', '0.2')}` }}>
                        {tile.title}
                    </motion.h1>
                </div>

                {renderContent()}
            </motion.div>

            {/* Background Glow */}
            <div className="fixed -bottom-[30%] -right-[15%] w-[800px] h-[800px] rounded-full blur-[180px] opacity-10 pointer-events-none" style={{ background: accent }} />
            <div className="fixed -top-[20%] -left-[10%] w-[600px] h-[600px] rounded-full blur-[150px] opacity-5 pointer-events-none" style={{ background: accent }} />
        </motion.div>
    );
}
