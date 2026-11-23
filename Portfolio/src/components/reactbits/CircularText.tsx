import { useEffect } from 'react';
import { motion, useAnimation, useMotionValue } from 'framer-motion';

interface CircularTextProps {
    text: string;
    spinDuration?: number;
    onHover?: 'speedUp' | 'slowDown' | 'pause' | 'goBonkers';
    className?: string;
}

export function CircularText({
    text,
    spinDuration = 20,
    onHover = 'speedUp',
    className = '',
}: CircularTextProps) {
    const letters = Array.from(text);
    const controls = useAnimation();
    const rotation = useMotionValue(0);

    useEffect(() => {
        const start = rotation.get();
        controls.start({
            rotate: start + 360,
            scale: 1,
            transition: {
                rotate: {
                    from: start,
                    ease: 'linear',
                    duration: spinDuration,
                    repeat: Infinity,
                },
                scale: { type: 'spring', damping: 20, stiffness: 300 },
            },
        });
    }, [spinDuration, text, controls, rotation]);

    const handleHoverStart = () => {
        const start = rotation.get();
        if (!onHover) return;

        let duration = spinDuration;
        let scaleVal = 1;

        switch (onHover) {
            case 'slowDown':
                duration = spinDuration * 2;
                break;
            case 'speedUp':
                duration = spinDuration / 4;
                break;
            case 'pause':
                controls.stop();
                return;
            case 'goBonkers':
                duration = spinDuration / 10;
                scaleVal = 0.9;
                break;
        }

        controls.start({
            rotate: start + 360,
            scale: scaleVal,
            transition: {
                rotate: {
                    from: start,
                    ease: 'linear',
                    duration,
                    repeat: Infinity,
                },
                scale: { type: 'spring', damping: 20, stiffness: 300 },
            },
        });
    };

    const handleHoverEnd = () => {
        const start = rotation.get();
        controls.start({
            rotate: start + 360,
            scale: 1,
            transition: {
                rotate: {
                    from: start,
                    ease: 'linear',
                    duration: spinDuration,
                    repeat: Infinity,
                },
                scale: { type: 'spring', damping: 20, stiffness: 300 },
            },
        });
    };

    return (
        <motion.div
            className={`relative rounded-full font-black text-center select-none ${className}`}
            style={{ rotate: rotation }}
            initial={{ rotate: 0 }}
            animate={controls}
            onMouseEnter={handleHoverStart}
            onMouseLeave={handleHoverEnd}
        >
            {letters.map((letter, i) => {
                const rotationDeg = (360 / letters.length) * i;
                return (
                    <span
                        key={i}
                        className="absolute inset-0 inline-block transition-all duration-500"
                        style={{
                            transform: `rotate(${rotationDeg}deg)`,
                            transformOrigin: 'center center',
                        }}
                    >
                        {letter}
                    </span>
                );
            })}
        </motion.div>
    );
}
