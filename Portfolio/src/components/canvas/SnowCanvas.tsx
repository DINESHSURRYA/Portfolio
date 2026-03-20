import { useEffect, useRef } from 'react';

export function SnowCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d')!;
        let particles: SnowParticle[] = [];
        let settledParticles: { x: number; y: number; size: number; opacity: number }[] = [];
        const maxSettled = 600;
        let animId: number;

        class SnowParticle {
            x = 0; y = 0; size = 0; speedX = 0; speedY = 0; opacity = 0;
            constructor() {
                this.init();
                const canvas = canvasRef.current;
                if (canvas) this.y = Math.random() * canvas.height;
            }
            init() {
                const canvas = canvasRef.current;
                if (!canvas) return;
                this.x = Math.random() * canvas.width * 1.2;
                this.y = Math.random() * -canvas.height;
                this.size = Math.random() * 1.5 + 0.3;
                this.speedX = -0.2 - Math.random() * 0.5;
                this.speedY = 0.8 + Math.random() * 1.2;
                this.opacity = Math.random() * 0.5 + 0.2;
            }
            update() {
                const canvas = canvasRef.current;
                if (!canvas) return;
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.y >= canvas.height - 2) {
                    if (settledParticles.length < maxSettled) {
                        settledParticles.push({ x: this.x, y: canvas.height - Math.random() * 4, size: this.size, opacity: this.opacity * 0.6 });
                    }
                    this.init();
                }
                if (this.x < -20) this.x = canvas.width + 20;
            }
            draw() {
                ctx.fillStyle = `rgba(255,255,255,${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function init() {
            const canvas = canvasRef.current;
            if (!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            settledParticles = [];
            particles = [];
            const count = Math.min(window.innerWidth / 8, 150);
            for (let i = 0; i < count; i++) particles.push(new SnowParticle());
        }

        function draw() {
            const canvas = canvasRef.current;
            if (!canvas || !ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            settledParticles.forEach(p => {
                ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            });
            const grad = ctx.createLinearGradient(0, canvas.height - 100, 0, canvas.height);
            grad.addColorStop(0, 'rgba(112,214,255,0)');
            grad.addColorStop(1, 'rgba(112,214,255,0.05)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, canvas.height - 100, canvas.width, 100);
            animId = requestAnimationFrame(draw);
        }

        init();
        draw();
        window.addEventListener('resize', init);
        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', init);
        };
    }, []);

    return <canvas ref={canvasRef} className="bg-canvas" id="bgCanvas" />;
}
