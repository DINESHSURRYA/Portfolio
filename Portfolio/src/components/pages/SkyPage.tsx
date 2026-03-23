import { motion } from 'framer-motion';

export function SkyPage() {
    return (
        <div className="relative min-h-[600vh] w-full bg-[#050b1d] overflow-x-hidden selection:bg-cyan-500/30">
            {/* Global Background Gradient Layer */}
            <div className="fixed inset-0 bg-gradient-to-b from-slate-900 via-[#0a122a] to-[#050b1d] z-0 pointer-events-none" />
            
            {/* Soft Ambient Clouds */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden mix-blend-screen opacity-20">
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-sky-500/10 blur-[120px] rounded-full"
                        style={{
                            width: `${400 + Math.random() * 600}px`,
                            height: `${200 + Math.random() * 400}px`,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            x: [0, 80, 0],
                            y: [0, 50, 0],
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            duration: 30 + i * 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </div>

            {/* Foreground Content */}
            <div className="relative z-10 w-full flex flex-col items-center">
                
                {/* Hero Section */}
                <section className="h-screen flex flex-col items-center justify-center text-center px-10 relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                    >
                        <h1 className="text-[clamp(2.5rem,10vw,8rem)] font-black text-white/90 leading-none tracking-tight">
                            AERODYNAMIC<br/><span className="text-cyan-400">NAVIGATION</span>
                        </h1>
                        <p className="max-w-xl mx-auto mt-10 text-white/40 text-sm md:text-base leading-relaxed tracking-wider font-light">
                            Elevating the scrolling experience through a responsive 3D entity. 
                            Watch the kite ascend as you explore the narrative.
                        </p>
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.3 }}
                        transition={{ delay: 1.5, duration: 1 }}
                        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    >
                        <span className="text-[8px] uppercase tracking-[0.5em] text-cyan-200">scroll to lift</span>
                        <div className="w-[1px] h-10 bg-gradient-to-b from-cyan-500/50 to-transparent" />
                    </motion.div>
                </section>

                {/* Feature Cards Grid Section */}
                <section className="min-h-screen py-40 flex items-center justify-center px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl w-full">
                        
                        {/* Card 1 */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="group p-12 bg-white/[0.02] border border-white/5 rounded-[40px] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500 backdrop-blur-3xl"
                        >
                            <div className="w-12 h-12 bg-cyan-500/10 rounded-2xl mb-8 flex items-center justify-center">
                                <span className="text-cyan-400 font-bold">01</span>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-6">Subtle Precision</h3>
                            <p className="text-white/40 leading-relaxed font-light">
                                Engineered to complement the content rather than overshadow it. The kite remains within a dedicated vertical strip, ensuring zero interruption with primary UI elements.
                            </p>
                        </motion.div>

                        {/* Card 2 */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="group p-12 bg-white/[0.02] border border-white/5 rounded-[40px] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500 backdrop-blur-3xl"
                        >
                            <div className="w-12 h-12 bg-purple-500/10 rounded-2xl mb-8 flex items-center justify-center">
                                <span className="text-purple-400 font-bold">02</span>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-6">Emissive Lighting</h3>
                            <p className="text-white/40 leading-relaxed font-light">
                                Soft neon glows shift according to the kite's altitude. The materials are refined with high-quality metalness and roughness for a premium, non-distracting feel.
                            </p>
                        </motion.div>

                        {/* Card 3 */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="group p-12 bg-white/[0.02] border border-white/5 rounded-[40px] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500 backdrop-blur-3xl"
                        >
                            <div className="w-12 h-12 bg-pink-500/10 rounded-2xl mb-8 flex items-center justify-center">
                                <span className="text-pink-400 font-bold">03</span>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-6">Natural Physics</h3>
                            <p className="text-white/40 leading-relaxed font-light">
                                A procedural tail algorithm delivers authentic follow-through motion, mimicking wind resistance and gravity as the user maneuvers down the viewport.
                            </p>
                        </motion.div>

                        {/* Card 4 */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="group p-12 bg-white/[0.02] border border-white/5 rounded-[40px] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500 backdrop-blur-3xl"
                        >
                            <div className="w-12 h-12 bg-yellow-500/10 rounded-2xl mb-8 flex items-center justify-center">
                                <span className="text-yellow-400 font-bold">04</span>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-6">Tactile Hover</h3>
                            <p className="text-white/40 leading-relaxed font-light">
                                Hovering over the interaction zone provides minimal tactile feedback, slightly increasing the kite's emission and scale for an organic connection with the user.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Narrative Interstitial */}
                <section className="h-[150vh] flex flex-col items-center justify-center text-center px-10">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="max-w-2xl"
                    >
                        <h2 className="text-white/10 text-[10rem] font-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap select-none overflow-hidden pointer-events-none">
                            FLIGHT PATH
                        </h2>
                        <h3 className="text-5xl font-bold text-white/90 relative z-10">THE ZENITH OF UI</h3>
                        <p className="mt-8 text-white/40 font-light leading-loose text-lg relative z-10">
                            When tech meets art, interaction becomes exploration. The kite is no longer just a scrollbar—it's a companion in your journey across the digital sky.
                        </p>
                    </motion.div>
                </section>

                {/* Final Section */}
                <section className="h-screen flex flex-col items-center justify-center text-center px-10 border-t border-white/5 mx-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="relative p-20 rounded-[80px] overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-cyan-500/5 blur-[100px]" />
                        <h2 className="text-4xl font-black text-white uppercase tracking-tighter">Ascension Complete</h2>
                        <p className="mt-8 text-white/30 tracking-[0.3em] uppercase text-xs">Reach the origin</p>
                        
                        <button 
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="mt-14 px-12 py-5 bg-white text-black font-bold rounded-full hover:bg-cyan-400 hover:text-white transition-all duration-300 transform active:scale-95"
                        >
                            RESET FLIGHT
                        </button>
                    </motion.div>
                </section>

                {/* Footer Labels */}
                <footer className="w-full py-10 px-20 border-t border-white/5 flex justify-between items-center opacity-30 text-[10px] uppercase tracking-[0.5em] font-mono">
                    <span>3D SCROLL SYSTEM v2.1</span>
                    <span>© DESIGNED BY ANTIGRAVITY</span>
                </footer>
            </div>
        </div>
    );
}
