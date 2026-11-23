import {
    useCallback,
    useEffect,
    useRef,
    type MouseEvent,
    type ReactNode,
} from 'react';

interface Spark {
    x: number;
    y: number;
    angle: number;
    startTime: number;
    color: string;
}

interface ClickSparkProps {
    sparkColor?: string;
    sparkSize?: number;
    sparkRadius?: number;
    sparkCount?: number;
    duration?: number;
    className?: string;
    children: ReactNode;
}

/**
 * React Bits-style ClickSpark component:
 * Emits crisp high-DPI radial canvas sparks whenever the user clicks anywhere
 * inside the wrapped container, running rAF only while sparks are active.
 */
export function ClickSpark({
    sparkColor = '#4ade80',
    sparkSize = 11,
    sparkRadius = 26,
    sparkCount = 10,
    duration = 440,
    className = '',
    children,
}: ClickSparkProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sparksRef = useRef<Spark[]>([]);
    const rafRef = useRef<number>(0);

    const syncCanvasSize = useCallback(() => {
        const container = containerRef.current;
        const canvas = canvasRef.current;
        if (!container || !canvas) return;
        const w = container.offsetWidth;
        const h = container.offsetHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.floor(w * dpr));
        canvas.height = Math.max(1, Math.floor(h * dpr));
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
    }, []);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        syncCanvasSize();
        const observer = new ResizeObserver(syncCanvasSize);
        observer.observe(container);
        return () => {
            observer.disconnect();
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [syncCanvasSize]);

    const startAnimationLoop = useCallback(() => {
        if (rafRef.current) return;

        function tick() {
            const canvas = canvasRef.current;
            if (!canvas) {
                rafRef.current = 0;
                return;
            }
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                rafRef.current = 0;
                return;
            }

            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const now = performance.now();

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

            sparksRef.current = sparksRef.current.filter((spark) => {
                const elapsed = now - spark.startTime;
                if (elapsed >= duration) return false;

                const t = elapsed / duration;
                const eased = 1 - Math.pow(1 - t, 3);
                const dist = eased * sparkRadius;
                const len = sparkSize * (1 - eased);

                const x1 = spark.x + Math.cos(spark.angle) * dist;
                const y1 = spark.y + Math.sin(spark.angle) * dist;
                const x2 = spark.x + Math.cos(spark.angle) * (dist + len);
                const y2 = spark.y + Math.sin(spark.angle) * (dist + len);

                ctx.save();
                ctx.globalAlpha = 1 - t;
                ctx.strokeStyle = spark.color;
                ctx.shadowColor = spark.color;
                ctx.shadowBlur = 8;
                ctx.lineWidth = 2;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();
                ctx.restore();

                return true;
            });

            if (sparksRef.current.length > 0) {
                rafRef.current = requestAnimationFrame(tick);
            } else {
                rafRef.current = 0;
            }
        }

        rafRef.current = requestAnimationFrame(tick);
    }, [duration, sparkRadius, sparkSize]);

    const handleClick = (e: MouseEvent<HTMLDivElement>) => {
        const container = containerRef.current;
        if (!container) return;
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const now = performance.now();
        const baseAngle = Math.random() * Math.PI * 2;
        for (let i = 0; i < sparkCount; i++) {
            sparksRef.current.push({
                x,
                y,
                angle: baseAngle + (i * Math.PI * 2) / sparkCount,
                startTime: now,
                color: sparkColor,
            });
        }

        startAnimationLoop();
    };

    return (
        <div
            ref={containerRef}
            onClick={handleClick}
            className={`relative w-full ${className}`}
        >
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-40"
            />
            {children}
        </div>
    );
}
