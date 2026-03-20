import { motion } from 'framer-motion';
import { skillsData } from '../../data/portfolioData';

export function SkillsSection() {
    return (
        <div className="intro-card" style={{ maxWidth: '100%' }}>
            <div className="persona-badge">Arsenal</div>
            <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                Technical Skills
            </motion.h1>
            <div className="skills-grid">
                {skillsData.map((skillGroup, index) => (
                    <motion.div
                        key={skillGroup.category}
                        className="content-box"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <div className="box-tag">{skillGroup.category}</div>
                        <p>{skillGroup.items.join(', ')}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
