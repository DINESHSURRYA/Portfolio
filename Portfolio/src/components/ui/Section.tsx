import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/utils';
import type { ReactNode } from 'react';

interface SectionProps extends HTMLMotionProps<'section'> {
    children: ReactNode;
    className?: string;
    id?: string;
}

export function Section({ children, className, id, ...props }: SectionProps) {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={cn('w-full py-16 md:py-24', className)}
            {...props}
        >
            <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                {children}
            </div>
        </motion.section>
    );
}
