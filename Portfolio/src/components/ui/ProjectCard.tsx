import { Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export interface Project {
    id: string;
    title: string;
    description: string;
    image: string;
    tech: string[];
    githubUrl: string;
    liveUrl: string;
}

export const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-900 shadow-sm transition-all hover:shadow-lg dark:hover:shadow-indigo-500/10"
        >
            <div className="aspect-video w-full overflow-hidden bg-gray-100 dark:bg-slate-800 relative">
                <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay hover effect */}
                <div className="absolute inset-0 bg-indigo-900/0 transition-colors duration-300 group-hover:bg-indigo-900/20" />
            </div>

            <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-2">
                    {project.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 flex-1">
                    {project.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                        <span
                            key={tech}
                            className="inline-flex items-center rounded-md bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Action Links */}
                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                        <Github size={16} /> Code
                    </a>
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                            <ExternalLink size={16} /> Live Demo
                        </a>
                    )}
                </div>
            </div>
        </motion.div>
    );
};
