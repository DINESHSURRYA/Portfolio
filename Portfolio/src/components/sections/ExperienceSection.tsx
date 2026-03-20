import { motion } from 'framer-motion';
import { timelineData } from '../../data/portfolioData';

export function ExperienceSection() {
    return (
        <div className="intro-card" style={{ maxWidth: '100%' }}>
            <div className="persona-badge">Timeline</div>
            <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                The Journey
            </motion.h1>
            <div className="timeline">
                {timelineData.map((item, index) => (
                    <motion.div
                        key={item.year + item.title}
                        className="timeline-item"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <div className="time-mark">{item.year}</div>
                        <div className="time-content">
                            <h3 className="text-xl font-bold">{item.title}</h3>
                            <p className="font-medium text-gray-400">{item.company}</p>
                            <p className="mt-2 text-sm leading-relaxed opacity-80">{item.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
