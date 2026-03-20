import { forwardRef, useImperativeHandle, useRef } from 'react';

export interface CelebrationCanvasHandle {
    trigger: () => void;
}

export const CelebrationCanvas = forwardRef<CelebrationCanvasHandle>((_, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useImperativeHandle(ref, () => ({
        trigger: () => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const ctx = canvas.getContext('2d')!;
            const colors = ['#70d6ff', '#ffffff', '#ffd700', '#b8c1ec'];

            class Particle {
                x = 0;
                y = 0;
                size = 0;
                speedY = 0;
                speedX = 0;
                color = colors[0];
                opacity = 0;

                constructor() {
                    this.reset();
                }

                reset() {
                    const canvas = canvasRef.current;
                    if (!canvas) return;
                    this.x = Math.random() * canvas.width;
                    this.y = canvas.height + 10;
                    this.size = Math.random() * 3 + 1;
                    this.speedY = Math.random() * -3 - 1;
                    this.speedX = Math.random() * 2 - 1;
                    this.color = colors[Math.floor(Math.random() * colors.length)];
                    this.opacity = Math.random() * 0.5 + 0.3;
                }
                update() {
                    this.y += this.speedY;
                    this.x += this.speedX;
                    this.opacity -= 0.005;
                    if (this.opacity <= 0) this.reset();
                }
                draw() {
                    if (!ctx) return;
                    ctx.globalAlpha = this.opacity;
                    ctx.fillStyle = this.color;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            const particles: Particle[] = [];
            for (let i = 0; i < 50; i++) particles.push(new Particle());
            const start = Date.now();

            function render() {
                const canvas = canvasRef.current;
                if (!canvas || !ctx) return;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.globalAlpha = 1;
                particles.forEach(p => { p.update(); p.draw(); });
                if (Date.now() - start < 3000) requestAnimationFrame(render);
                else ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
            render();
        },
    }));

    return <canvas ref={canvasRef} className="celebration-canvas" id="celebrationCanvas" />;
});

CelebrationCanvas.displayName = 'CelebrationCanvas';
