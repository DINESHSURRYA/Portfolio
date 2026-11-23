import { forwardRef, useImperativeHandle, useRef } from 'react';

export interface CelebrationCanvasHandle {
    trigger: () => void;
}

const CELEBRATION_COLORS = ['#70d6ff', '#ffffff', '#ffd700', '#b8c1ec'];

class CelebrationParticle {
    x = 0;
    y = 0;
    size = 0;
    speedY = 0;
    speedX = 0;
    color = CELEBRATION_COLORS[0];
    opacity = 0;

    constructor(width: number, height: number) {
        this.reset(width, height);
    }

    reset(width: number, height: number) {
        this.x = Math.random() * width;
        this.y = height + 10;
        this.size = Math.random() * 3 + 1;
        this.speedY = Math.random() * -3 - 1;
        this.speedX = Math.random() * 2 - 1;
        this.color = CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)];
        this.opacity = Math.random() * 0.5 + 0.3;
    }

    update(width: number, height: number) {
        this.y += this.speedY;
        this.x += this.speedX;
        this.opacity -= 0.005;
        if (this.opacity <= 0) this.reset(width, height);
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

export const CelebrationCanvas = forwardRef<CelebrationCanvasHandle>((_, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useImperativeHandle(ref, () => ({
        trigger: () => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            const particles: CelebrationParticle[] = Array.from(
                { length: 50 },
                () => new CelebrationParticle(canvas.width, canvas.height)
            );
            const start = Date.now();

            function render() {
                const c = canvasRef.current;
                if (!c || !ctx) return;
                ctx.clearRect(0, 0, c.width, c.height);
                ctx.globalAlpha = 1;
                particles.forEach((p) => {
                    p.update(c.width, c.height);
                    p.draw(ctx);
                });
                if (Date.now() - start < 3000) requestAnimationFrame(render);
                else ctx.clearRect(0, 0, c.width, c.height);
            }
            render();
        },
    }));

    return <canvas ref={canvasRef} className="celebration-canvas" id="celebrationCanvas" />;
});

CelebrationCanvas.displayName = 'CelebrationCanvas';
