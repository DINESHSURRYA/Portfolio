interface ShinyTextProps {
    text: string;
    disabled?: boolean;
    speed?: number;
    className?: string;
}

export function ShinyText({
    text,
    disabled = false,
    speed = 4,
    className = '',
}: ShinyTextProps) {
    return (
        <span
            className={`inline-block bg-clip-text text-transparent ${disabled ? '' : 'animate-shiny-text'} ${className}`}
            style={{
                backgroundImage:
                    'linear-gradient(120deg, rgba(165, 229, 255, 0.45) 40%, rgba(255, 255, 255, 0.95) 50%, rgba(165, 229, 255, 0.45) 60%)',
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                animationDuration: `${speed}s`,
            }}
        >
            {text}
        </span>
    );
}
