import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';

export function DialogSystem() {
    const navigate = useNavigate();
    const { orbType } = useParams<{ orbType: string }>();

    return (
        <motion.div
            className="h-screen w-screen flex items-center justify-center bg-[#020617] relative overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            {/* Background Orbs (Blurred) */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full blur-[100px] opacity-20 ${orbType === 'left' ? 'bg-cyan-500' : 'bg-purple-500'}`} />

            <motion.div
                className="intro-card max-w-[500px] text-center"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            >
                <div className="persona-badge mb-6">Discovery Node</div>
                <h1 className="text-3xl font-black mb-4">Initialize Sequence?</h1>
                <p className="text-white/60 mb-8">
                    You have selected the {orbType === 'left' ? 'Cyan' : 'Purple'} core.
                    Choose your next trajectory into the DS_66 knowledge vaults.
                </p>
                <div className="flex flex-col gap-4">
                    <button
                        className="explore-btn w-full py-4"
                        onClick={() => navigate('/hub')}
                    >
                        Explore Hub
                    </button>
                    <button
                        className="text-white/40 hover:text-white/80 transition-colors uppercase tracking-[2px] text-xs font-bold"
                        onClick={() => navigate('/')}
                    >
                        Back to Core
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}
