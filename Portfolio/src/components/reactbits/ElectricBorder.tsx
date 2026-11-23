import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

interface ElectricBorderProps {
    children: ReactNode;
    color?: string;
    active?: boolean;
    speed?: number;
    chaos?: number;
    thickness?: number;
    borderRadius?: number;
    className?: string;
    style?: CSSProperties;
}

/**
 * React Bits-style ElectricBorder component:
 * Draws live crackling plasma lightning arcs cleanly around the OUTER perimeter
 * of a rounded container using a high-DPI HTML5 canvas powered by multi-octave value noise.
 *
 * Uses untransformed CSS layout dimensions (`offsetWidth` / `offsetHeight`) so 3D page-turn
 * rotations (`rotateY`) and entrance scales (`rotateX` / `scale`) NEVER cause partial 3/4
 * sizing, and renders behind the card content (`z-0`) along the outer rim so lightning arcs
 * never paint over card titles, images, or badges.
 */
export function ElectricBorder({
    children,
    color = '#34d399',
    active = false,
    speed = 1.15,
    chaos = 0.14,
    thickness = 2,
    borderRadius = 24,
    className = '',
    style,
}: ElectricBorderProps) {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        const canvas = canvasRef.current;
        if (!wrapper || !canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const hash = (n: number) => {
            const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
            return x - Math.floor(x);
        };

        const valueNoise = (x: number, y: number) => {
            const ix = Math.floor(x);
            const iy = Math.floor(y);
            const fx = x - ix;
            const fy = y - iy;
            const ux = fx * fx * (3 - 2 * fx);
            const uy = fy * fy * (3 - 2 * fy);

            const a = hash(ix + iy * 57);
            const b = hash(ix + 1 + iy * 57);
            const c = hash(ix + (iy + 1) * 57);
            const d = hash(ix + 1 + (iy + 1) * 57);

            return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
        };

        const octavedNoise = (pos: number, time: number, seedOffset: number) => {
            let amp = 1;
            let freq = 9;
            let sum = 0;
            let norm = 0;
            for (let o = 0; o < 4; o++) {
                const n = valueNoise(pos * freq + seedOffset, time * (1.8 + o * 0.45)) * 2 - 1;
                sum += n * amp;
                norm += amp;
                amp *= 0.52;
                freq *= 1.85;
            }
            return sum / norm;
        };

        const PAD = 20;
        let boxW = 0;
        let boxH = 0;
        let width = 0;
        let height = 0;
        let dpr = 1;

        // Measure untransformed CSS layout dimensions so 3D transforms never foreshorten the border
        const syncSize = () => {
            const nextW = wrapper.offsetWidth;
            const nextH = wrapper.offsetHeight;
            const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
            if (nextW === boxW && nextH === boxH && nextDpr === dpr) return;

            boxW = nextW;
            boxH = nextH;
            dpr = nextDpr;
            width = boxW + PAD * 2;
            height = boxH + PAD * 2;
            canvas.width = Math.max(1, Math.floor(width * dpr));
            canvas.height = Math.max(1, Math.floor(height * dpr));
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
        };

        syncSize();

        const resizeObserver = new ResizeObserver(syncSize);
        resizeObserver.observe(wrapper);

        if (!active || prefersReduced) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            return () => resizeObserver.disconnect();
        }

        // Sample a point and outward unit normal along a rounded rectangle perimeter (t in [0, 1))
        const sampleRoundedRect = (
            t: number,
            left: number,
            top: number,
            w: number,
            h: number,
            r: number
        ) => {
            const cr = Math.min(r, w / 2, h / 2);
            const straightW = Math.max(0, w - 2 * cr);
            const straightH = Math.max(0, h - 2 * cr);
            const cornerLen = (Math.PI / 2) * cr;
            const total = 2 * straightW + 2 * straightH + 4 * cornerLen;
            let dist = ((t % 1) + 1) % 1 * total;

            if (dist < straightW) {
                return { x: left + cr + dist, y: top, nx: 0, ny: -1 };
            }
            dist -= straightW;

            if (dist < cornerLen) {
                const a = -Math.PI / 2 + (dist / cornerLen) * (Math.PI / 2);
                return {
                    x: left + w - cr + Math.cos(a) * cr,
                    y: top + cr + Math.sin(a) * cr,
                    nx: Math.cos(a),
                    ny: Math.sin(a),
                };
            }
            dist -= cornerLen;

            if (dist < straightH) {
                return { x: left + w, y: top + cr + dist, nx: 1, ny: 0 };
            }
            dist -= straightH;

            if (dist < cornerLen) {
                const a = (dist / cornerLen) * (Math.PI / 2);
                return {
                    x: left + w - cr + Math.cos(a) * cr,
                    y: top + h - cr + Math.sin(a) * cr,
                    nx: Math.cos(a),
                    ny: Math.sin(a),
                };
            }
            dist -= cornerLen;

            if (dist < straightW) {
                return { x: left + w - cr - dist, y: top + h, nx: 0, ny: 1 };
            }
            dist -= straightW;

            if (dist < cornerLen) {
                const a = Math.PI / 2 + (dist / cornerLen) * (Math.PI / 2);
                return {
                    x: left + cr + Math.cos(a) * cr,
                    y: top + h - cr + Math.sin(a) * cr,
                    nx: Math.cos(a),
                    ny: Math.sin(a),
                };
            }
            dist -= cornerLen;

            if (dist < straightH) {
                return { x: left, y: top + h - cr - dist, nx: -1, ny: 0 };
            }
            dist -= straightH;

            const a = Math.PI + (dist / Math.max(cornerLen, 0.001)) * (Math.PI / 2);
            return {
                x: left + cr + Math.cos(a) * cr,
                y: top + cr + Math.sin(a) * cr,
                nx: Math.cos(a),
                ny: Math.sin(a),
            };
        };

        let rafId = 0;
        let lastFrame = 0;

        const drawFrame = (now: number) => {
            rafId = requestAnimationFrame(drawFrame);

            // Cap electric plasma simulation at ~38fps for authentic crackling cadence & low GPU cost
            if (now - lastFrame < 26) return;
            lastFrame = now;

            // Keep in exact sync if images/fonts or responsive grids shift dimensions lazily
            syncSize();
            if (boxW <= 4 || boxH <= 4) return;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, width, height);

            const time = now * 0.001 * speed;
            const perimeter = 2 * (boxW + boxH);
            const steps = Math.min(240, Math.max(108, Math.floor(perimeter / 7)));
            const maxDisp = Math.max(3.5, Math.min(7.5, chaos * 48));

            // Offset perimeter slightly outward (+1.5px) so crackling arcs hug the exact outer border
            const rimExpand = 1.5;
            const rimLeft = PAD - rimExpand;
            const rimTop = PAD - rimExpand;
            const rimW = boxW + rimExpand * 2;
            const rimH = boxH + rimExpand * 2;
            const rimRadius = borderRadius + rimExpand;

            const renderArc = (
                lineWidth: number,
                strokeColor: string,
                blur: number,
                dispScale: number,
                seed: number,
                alpha: number
            ) => {
                ctx.save();
                ctx.beginPath();
                for (let i = 0; i <= steps; i++) {
                    const t = i / steps;
                    const pt = sampleRoundedRect(t, rimLeft, rimTop, rimW, rimH, rimRadius);
                    const angle = t * Math.PI * 2;
                    const sampleCoord = Math.cos(angle) * 1.45 + Math.sin(angle) * 1.45 + t * 2.5;
                    const n = octavedNoise(sampleCoord, time, seed);
                    // Bias plasma crackle outward so arcs flare around the outside edge, never over content
                    const disp = (n * 0.6 + 0.42) * maxDisp * dispScale;
                    const px = pt.x + pt.nx * disp;
                    const py = pt.y + pt.ny * disp;
                    if (i === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.closePath();
                ctx.globalAlpha = alpha;
                ctx.strokeStyle = strokeColor;
                ctx.lineWidth = lineWidth;
                ctx.lineJoin = 'round';
                ctx.lineCap = 'round';
                ctx.shadowColor = color;
                ctx.shadowBlur = blur;
                ctx.stroke();
                ctx.restore();
            };

            // Layer 1: Wide glowing outer plasma aura
            renderArc(thickness + 2.6, color, 16, 1.0, 1.3, 0.46);
            // Layer 2: Primary crackling neon bolt
            renderArc(thickness, color, 9, 1.0, 1.3, 0.94);
            // Layer 3: White-hot inner electric filament
            renderArc(Math.max(0.9, thickness * 0.5), '#ffffff', 4, 0.72, 4.7, 0.75);
        };

        rafId = requestAnimationFrame(drawFrame);

        return () => {
            cancelAnimationFrame(rafId);
            resizeObserver.disconnect();
        };
    }, [active, color, speed, chaos, thickness, borderRadius]);

    return (
        <div
            ref={wrapperRef}
            className={`relative ${className}`}
            style={{
                borderRadius: `${borderRadius}px`,
                ...style,
            }}
        >
            {/* Outer ambient electric aura glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[3px] z-0 transition-opacity duration-500"
                style={{
                    borderRadius: `${borderRadius + 3}px`,
                    opacity: active ? 0.55 : 0,
                    background: `radial-gradient(ellipse at 50% 0%, ${color}50, transparent 72%)`,
                    filter: 'blur(14px)',
                }}
            />

            {/* Outer Electric Plasma Canvas (z-0 behind card content so it never overrides images or text) */}
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="pointer-events-none absolute z-0 transition-opacity duration-400"
                style={{
                    top: '-20px',
                    left: '-20px',
                    opacity: active ? 1 : 0,
                }}
            />

            {/* Card Content */}
            <div className="relative z-10 h-full w-full" style={{ borderRadius: `${borderRadius}px` }}>
                {children}
            </div>
        </div>
    );
}
