import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import { skillsData, timelineData } from '../../data/portfolioData';

export function AboutSection() {
    return (
        <Section id="about" className="bg-white dark:bg-slate-950">
            <div className="flex flex-col items-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
                    About Me
                </h2>
                <div className="h-1 w-20 bg-indigo-600 dark:bg-indigo-500 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Left Column - Bio & Skills */}
                <div className="space-y-10">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Who I am</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed space-y-4">
                            I am a passionate Full-Stack Developer with a keen eye for design and a drive for creating intuitive, high-performance web applications. I bridge the gap between complex engineering and elegant user interfaces.
                            <br /><br />
                            When I'm not coding, I'm usually exploring new frontend technologies, optimizing web performance, or contributing to open-source projects.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Skills & Technologies</h3>
                        <div className="space-y-6">
                            {skillsData.map((skillGroup, index) => (
                                <motion.div
                                    key={skillGroup.category}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                >
                                    <h4 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
                                        {skillGroup.category}
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {skillGroup.items.map((skill) => (
                                            <span
                                                key={skill}
                                                className="px-3 py-1.5 bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 rounded-md text-sm font-medium border border-gray-200 dark:border-gray-700"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column - Timeline */}
                <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Experience</h3>
                    <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3 md:ml-4 space-y-10">
                        {timelineData.map((item, index) => (
                            <motion.div
                                key={item.year + item.company}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative pl-8 md:pl-10"
                            >
                                {/* Timeline dot */}
                                <div className="absolute left-[-5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-indigo-600 bg-white dark:bg-slate-900" />

                                <span className="text-sm font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">
                                    {item.year}
                                </span>
                                <h4 className="text-xl font-bold text-gray-900 dark:text-white mt-1">
                                    {item.title}
                                </h4>
                                <p className="text-md font-medium text-gray-500 dark:text-gray-400 mb-3">
                                    {item.company}
                                </p>
                                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
}
