import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { Section } from '../ui/Section';
import { ArrowRight, Download } from 'lucide-react';

export function HeroSection() {
    return (
        <Section id="home" className="min-h-screen flex items-center justify-center pt-24">
            <div className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="inline-flex items-center rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 text-sm text-indigo-800 dark:text-indigo-300 mb-4"
                >
                    <span className="flex h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400 mr-2 animate-pulse"></span>
                    Available for new opportunities
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white"
                >
                    Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Dinesh Surrya</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed"
                >
                    I build modern, scalable, and interactive digital experiences.
                    Specializing in React, complex UI architectures, and full-stack development.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4 mt-8"
                >
                    <Button size="lg" className="w-full sm:w-auto" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                        View My Work <ArrowRight size={18} />
                    </Button>
                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                        Download Resume <Download size={18} />
                    </Button>
                </motion.div>
            </div>
        </Section>
    );
}
