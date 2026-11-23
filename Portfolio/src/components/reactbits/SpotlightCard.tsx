import {
    useRef,
    useState,
    type CSSProperties,
    type MouseEvent,
    type ReactNode,
} from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface SpotlightCardProps {
    children: ReactNode;
    spotlightColor?: string;
    accentColor?: string;
    active?: boolean;
    tiltAmplitude?: number;
    className?: string;
    style?: CSSProperties;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    onClick?: () => void;
}

/**
 * React Bits-style SpotlightCard + TiltedCard + GlareHover composite:
 * - Smooth spring 3D perspective tilt tracking the pointer
 * - Luminous radial spotlight illuminating the card surface + dot matrix
 * - Diagonal prismatic GlareHover sheen sweep layered behind foreground content
 */
export function SpotlightCard({
    children,
    spotlightColor = 'rgba(74, 222, 128, 0.24)',
    accentColor = '#4ade80',
    active = false,
    tiltAmplitude = 6.5,
    className = '',
    style,
    onMouseEnter,
    onMouseLeave,
    onClick,
}: SpotlightCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);

    const rotateX = useSpring(
        useTransform(rawY, [-0.5, 0.5], [tiltAmplitude, -tiltAmplitude]),
        { stiffness: 240, damping: 24 }
    );
    const rotateY = useSpring(
        useTransform(rawX, [-0.5, 0.5], [-tiltAmplitude, tiltAmplitude]),
        { stiffness: 240, damping: 24 }
    );

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const el = cardRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty('--spot-x', `${x}px`);
        el.style.setProperty('--spot-y', `${y}px`);
        rawX.set(x / rect.width - 0.5);
        rawY.set(y / rect.height - 0.5);
    };

    const handleEnter = () => {
        setIsHovered(true);
        onMouseEnter?.();
    };

    const handleLeave = () => {
        setIsHovered(false);
        rawX.set(0);
        rawY.set(0);
        onMouseLeave?.();
    };

    return (
        <div style={{ perspective: '1050px' }} className="w-full h-full">
            <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={handleEnter}
                onMouseLeave={handleLeave}
                onClick={onClick}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                    '--spot-color': spotlightColor,
                    '--spot-accent': accentColor,
                    ...style,
                } as CSSProperties}
                className={`journey-spotlight-card relative overflow-hidden rounded-[24px] h-full flex flex-col ${
                    active ? 'journey-spotlight-card--active' : ''
                } ${isHovered ? 'journey-spotlight-card--hovered' : ''} ${className}`}
            >
                {/* Mouse-following React Bits radial spotlight */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-400"
                    style={{
                        opacity: isHovered ? 1 : active ? 0.52 : 0,
                        background: isHovered
                            ? `radial-gradient(380px circle at var(--spot-x, 50%) var(--spot-y, 35%), ${spotlightColor}, transparent 68%)`
                            : `radial-gradient(460px circle at 22% 18%, ${spotlightColor}, transparent 70%)`,
                    }}
                />

                {/* Subtle illuminated cyber dot matrix revealed under spotlight / active focus */}
                <div
                    aria-hidden="true"
                    className="journey-dot-matrix pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
                    style={{
                        opacity: isHovered ? 0.55 : active ? 0.28 : 0.04,
                    }}
                />

                {/* React Bits GlareHover diagonal glass sheen sweep (layered cleanly behind content) */}
                <div
                    aria-hidden="true"
                    className={`journey-glare-sweep pointer-events-none absolute inset-0 z-[2] ${
                        isHovered || active ? 'journey-glare-sweep--play' : ''
                    }`}
                />

                {/* Subtle Holographic Vertical Scanline (visible while active/focused) */}
                {active && (
                    <div
                        aria-hidden="true"
                        className="journey-card-scanline pointer-events-none absolute inset-x-0 top-0 h-20 z-[1]"
                        style={{
                            background: `linear-gradient(180deg, transparent 0%, ${accentColor}1c 50%, transparent 100%)`,
                        }}
                    />
                )}

                {/* Luminous top glass rim reflection */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[1px] z-[3] transition-all duration-500"
                    style={{
                        width: active || isHovered ? '82%' : '36%',
                        background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
                        opacity: active || isHovered ? 0.9 : 0.3,
                    }}
                />

                {/* Foreground Content */}
                <div className="relative z-10 flex-1 flex flex-col h-full">{children}</div>
            </motion.div>
        </div>
    );
}
