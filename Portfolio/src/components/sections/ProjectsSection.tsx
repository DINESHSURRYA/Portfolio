import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section } from '../ui/Section';
import { ProjectCard, type Project } from '../ui/ProjectCard';
import { projectsData } from '../../data/portfolioData';

// Extract unique technologies for standardizing categories
const projectList = Object.values(projectsData);
const allCategories = ['All', ...Array.from(new Set(projectList.flatMap(p => p.tech)))].slice(0, 6);

export function ProjectsSection() {
    const [filter, setFilter] = useState('All');

    const filteredProjects = useMemo(() => {
        if (filter === 'All') return projectList;
        return projectList.filter((project) => project.tech.includes(filter));
    }, [filter]);

    return (
        <Section id="projects" className="bg-gray-50/50 dark:bg-slate-900/50">
            <div className="flex flex-col items-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
                    Featured Projects
                </h2>
                <div className="h-1 w-20 bg-indigo-600 dark:bg-indigo-500 rounded-full"></div>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
                {allCategories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setFilter(category)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === category
                            ? 'bg-indigo-600 text-white shadow-md'
                            : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-gray-700'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Projects Grid */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            layout
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ProjectCard project={project as unknown as Project} index={index} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </Section>
    );
}
