import { motion } from 'framer-motion';
import { achievementsData } from '../../data/portfolioData';

export function AchievementsSection() {
    return (
        <div className="intro-card" style={{ maxWidth: '100%', textAlign: 'center' }}>
            <div className="persona-badge">Performance</div>
            <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                Achievements
            </motion.h1>
            <motion.p
                style={{ marginTop: 20 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
            >
                Consistency and excellence in technical competitive platforms and certifications.
            </motion.p>
            <div className="dual-box-container" style={{ marginTop: 30, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                {achievementsData.map((a, index) => (
                    <motion.div
                        key={a.tag}
                        className="content-box"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <div className="box-tag">{a.tag}</div>
                        <h3 style={{ color: '#70d6ff', fontSize: '1.5rem', marginBottom: 10 }}>{a.rank}</h3>
                        <p>{a.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
