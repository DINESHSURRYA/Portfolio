import { useEffect, useRef } from 'react';

interface StarMote {
    x: number;
    y: number;
    vx: number;
    vy: number;
    depth: number;
    radius: number;
    rgb: string;
    phase: number;
    twinkleSpeed: number;
    flowOffset: number;
    isFlare: boolean;
}

interface CosmicRipple {
    x: number;
    y: number;
    radius: number;
    maxRadius: number;
    alpha: number;
    hue: 'cyan' | 'purple';
}

interface ShootingComet {
    x: number;
    y: number;
    vx: number;
    vy: number;
    length: number;
    life: number;
    maxLife: number;
    rgb: string;
}

const STAR_PALETTE = [
    '112, 214, 255', // Ice Cyan
    '112, 214, 255',
    '112, 214, 255',
    '240, 249, 255', // Pure Starlight
    '240, 249, 255',
    '192, 132, 252', // Amethyst Violet
    '244, 114, 182', // Nebula Rose
];

function createStarMote(width: number, height: number): StarMote {
    const depth = 0.3 + Math.random() * 0.7;
    const angle = -Math.PI * 0.65 + (Math.random() - 0.5) * 1.4;
    const baseSpeed = (0.12 + Math.random() * 0.28) * depth;

    return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * baseSpeed,
        vy: Math.sin(angle) * baseSpeed,
        depth,
        radius: 0.55 + depth * 1.65,
        rgb: STAR_PALETTE[Math.floor(Math.random() * STAR_PALETTE.length)],
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.012 + Math.random() * 0.024,
        flowOffset: Math.random() * 100,
        isFlare: depth > 0.72 && Math.random() < 0.28,
    };
}

function createShootingComet(width: number, height: number): ShootingComet {
    const fromLeft = Math.random() > 0.35;
    const startX = fromLeft ? width * (0.08 + Math.random() * 0.45) : width * (0.55 + Math.random() * 0.38);
    const startY = height * (0.04 + Math.random() * 0.32);
    const speed = 7.5 + Math.random() * 5.5;
    const angle = fromLeft ? 0.32 + Math.random() * 0.24 : Math.PI - (0.32 + Math.random() * 0.24);

    return {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 75 + Math.random() * 80,
        life: 0,
        maxLife: 46 + Math.random() * 28,
        rgb: Math.random() > 0.35 ? '112, 214, 255' : '192, 132, 252',
    };
}

function drawFourPointFlare(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number,
    rgb: string,
    alpha: number
) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
    ctx.beginPath();
    const outer = size * 3.4;
    const inner = size * 0.42;
    for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outer : inner;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

function drawAuroraWave(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    time: number,
    parallaxX: number,
    opts: {
        baseYRatio: number;
        amp1: number;
        amp2: number;
        freq1: number;
        freq2: number;
        speed: number;
        phaseOffset: number;
        fillRgb: string;
        crestRgb: string;
        fillAlpha: number;
        crestAlpha: number;
    }
) {
    const baseY = height * opts.baseYRatio;
    const step = Math.max(24, Math.floor(width / 42));

    ctx.beginPath();
    let firstX = -step;
    let firstY = baseY;

    for (let x = -step; x <= width + step; x += step) {
        const nx = (x + parallaxX) * opts.freq1;
        const nx2 = (x - parallaxX * 0.6) * opts.freq2;
        const y =
            baseY +
            Math.sin(nx + time * opts.speed + opts.phaseOffset) * opts.amp1 +
            Math.cos(nx2 - time * opts.speed * 0.7 + opts.phaseOffset * 1.4) * opts.amp2;

        if (x === -step) {
            firstX = x;
            firstY = y;
            ctx.moveTo(firstX, firstY);
        } else {
            ctx.lineTo(x, y);
        }
    }

    // Subtle glowing silk crest along the top edge of the aurora ribbon
    ctx.strokeStyle = `rgba(${opts.crestRgb}, ${opts.crestAlpha})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Soft vertical translucent aurora curtain down to the bottom edge
    ctx.lineTo(width + step, height + 10);
    ctx.lineTo(-step, height + 10);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, baseY - opts.amp1 - opts.amp2, 0, height);
    grad.addColorStop(0, `rgba(${opts.fillRgb}, ${opts.fillAlpha})`);
    grad.addColorStop(0.55, `rgba(${opts.fillRgb}, ${opts.fillAlpha * 0.42})`);
    grad.addColorStop(1, `rgba(${opts.fillRgb}, 0.01)`);
    ctx.fillStyle = grad;
    ctx.fill();
}

/**
 * Global ambient celestial backdrop:
 * Bioluminescent floating stardust, cursor-reactive quantum constellations,
 * cosmic pond click ripples, occasional shooting comets, and living aurora horizon ribbons.
 */
export function SnowCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        let motes: StarMote[] = [];
        let ripples: CosmicRipple[] = [];
        let comets: ShootingComet[] = [];
        let animId = 0;
        let time = 0;
        let nextCometFrames = 150 + Math.floor(Math.random() * 180);

        const pointer = {
            x: width * 0.5,
            y: height * 0.5,
            active: false,
            smoothParallax: 0,
        };

        const initScene = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const targetCount = Math.max(48, Math.min(Math.floor(width / 15), 112));
            motes = Array.from({ length: targetCount }, () => createStarMote(width, height));
            ripples = [];
            comets = [];
        };

        const onMouseMove = (e: MouseEvent) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            pointer.active = true;
        };

        const onMouseLeave = () => {
            pointer.active = false;
        };

        const onMouseDown = (e: MouseEvent) => {
            if (reducedMotion) return;
            if (ripples.length >= 6) ripples.shift();
            ripples.push({
                x: e.clientX,
                y: e.clientY,
                radius: 6,
                maxRadius: Math.min(250, Math.max(150, width * 0.16)),
                alpha: 0.42,
                hue: Math.random() > 0.4 ? 'cyan' : 'purple',
            });
        };

        const renderFrame = () => {
            ctx.clearRect(0, 0, width, height);
            time += reducedMotion ? 0 : 0.012;

            // Smooth horizontal parallax driven gently by pointer X
            const targetParallax = pointer.active
                ? ((pointer.x / Math.max(width, 1)) - 0.5) * 90
                : Math.sin(time * 0.35) * 30;
            pointer.smoothParallax += (targetParallax - pointer.smoothParallax) * 0.03;

            // 1. Living Horizon Aurora Silk Ribbons (replaces static bottom snow buildup)
            drawAuroraWave(ctx, width, height, time, pointer.smoothParallax, {
                baseYRatio: 0.885,
                amp1: 24,
                amp2: 12,
                freq1: 0.0032,
                freq2: 0.0068,
                speed: 0.9,
                phaseOffset: 0,
                fillRgb: '56, 189, 248',
                crestRgb: '125, 211, 252',
                fillAlpha: 0.065,
                crestAlpha: 0.14,
            });
            drawAuroraWave(ctx, width, height, time, -pointer.smoothParallax * 0.8, {
                baseYRatio: 0.915,
                amp1: 20,
                amp2: 11,
                freq1: 0.0026,
                freq2: 0.0055,
                speed: 0.72,
                phaseOffset: 2.1,
                fillRgb: '168, 85, 247',
                crestRgb: '216, 180, 254',
                fillAlpha: 0.055,
                crestAlpha: 0.12,
            });

            // 2. Update & Collect Foreground Constellation Stars
            const linkCandidates: StarMote[] = [];
            const pointerRadius = 175;
            const pointerRadiusSq = pointerRadius * pointerRadius;

            for (let i = 0; i < motes.length; i++) {
                const m = motes[i];
                if (!reducedMotion) {
                    m.phase += m.twinkleSpeed;

                    // Gentle organic sinusoidal cosmic current
                    const swirlX = Math.sin(time * 0.9 + m.flowOffset) * 0.004 * m.depth;
                    const swirlY = Math.cos(time * 0.75 + m.flowOffset * 1.3) * 0.004 * m.depth;
                    m.vx += swirlX;
                    m.vy += swirlY;

                    // Subtle orbital swirl near the cursor
                    if (pointer.active && m.depth > 0.45) {
                        const dx = pointer.x - m.x;
                        const dy = pointer.y - m.y;
                        const distSq = dx * dx + dy * dy;
                        if (distSq > 900 && distSq < pointerRadiusSq) {
                            const dist = Math.sqrt(distSq);
                            const force = (1 - dist / pointerRadius) * 0.022 * m.depth;
                            // Tangential orbital current + whisper of gentle pull
                            m.vx += (-dy / dist) * force * 1.15 + (dx / dist) * force * 0.22;
                            m.vy += (dx / dist) * force * 1.15 + (dy / dist) * force * 0.22;
                        }
                    }

                    // Gentle outward wave push when a click ripple passes through
                    for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
                        const r = ripples[rIdx];
                        const dx = m.x - r.x;
                        const dy = m.y - r.y;
                        const dist = Math.hypot(dx, dy);
                        if (Math.abs(dist - r.radius) < 22 && dist > 1) {
                            const push = 0.08 * r.alpha * m.depth;
                            m.vx += (dx / dist) * push;
                            m.vy += (dy / dist) * push;
                        }
                    }

                    // Soft velocity damping to keep motion silky & serene
                    const maxVel = 0.95 * m.depth;
                    const speed = Math.hypot(m.vx, m.vy);
                    if (speed > maxVel) {
                        m.vx = (m.vx / speed) * maxVel;
                        m.vy = (m.vy / speed) * maxVel;
                    }
                    m.vx *= 0.994;
                    m.vy *= 0.994;

                    // Keep a soft upward-diagonal buoyant drift so stardust never stalls
                    if (speed < 0.12 * m.depth) {
                        m.vx += Math.cos(m.flowOffset) * 0.012;
                        m.vy -= 0.014 * m.depth;
                    }

                    m.x += m.vx;
                    m.y += m.vy;

                    // Seamless cosmic wrap-around on all edges (no bottom storage)
                    const pad = 24;
                    if (m.x < -pad) m.x = width + pad;
                    else if (m.x > width + pad) m.x = -pad;
                    if (m.y < -pad) m.y = height + pad;
                    else if (m.y > height + pad) m.y = -pad;
                }

                if (m.depth > 0.62) {
                    linkCandidates.push(m);
                }
            }

            // 3. Draw Delicate Constellation Filaments Between Nearby Foreground Stars
            const maxLinkDist = 112;
            const maxLinkDistSq = maxLinkDist * maxLinkDist;
            ctx.lineWidth = 0.7;
            for (let i = 0; i < linkCandidates.length; i++) {
                const a = linkCandidates[i];
                for (let j = i + 1; j < linkCandidates.length; j++) {
                    const b = linkCandidates[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < maxLinkDistSq) {
                        const alpha = (1 - Math.sqrt(distSq) / maxLinkDist) * 0.13;
                        ctx.strokeStyle = `rgba(112, 214, 255, ${alpha})`;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }

            // 4. Cursor Constellation Resonance Threads
            if (pointer.active) {
                for (let i = 0; i < linkCandidates.length; i++) {
                    const m = linkCandidates[i];
                    const dx = pointer.x - m.x;
                    const dy = pointer.y - m.y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < pointerRadiusSq) {
                        const ratio = 1 - Math.sqrt(distSq) / pointerRadius;
                        const grad = ctx.createLinearGradient(pointer.x, pointer.y, m.x, m.y);
                        grad.addColorStop(0, `rgba(112, 214, 255, ${ratio * 0.34})`);
                        grad.addColorStop(1, `rgba(192, 132, 252, ${ratio * 0.14})`);
                        ctx.strokeStyle = grad;
                        ctx.lineWidth = 0.85;
                        ctx.beginPath();
                        ctx.moveTo(pointer.x, pointer.y);
                        ctx.lineTo(m.x, m.y);
                        ctx.stroke();
                    }
                }
            }

            // 5. Render Bioluminescent Stardust Motes & 4-Point Diamond Glints
            for (let i = 0; i < motes.length; i++) {
                const m = motes[i];
                const twinkle = 0.55 + 0.45 * Math.sin(m.phase);
                let boost = 0;
                if (pointer.active) {
                    const dist = Math.hypot(pointer.x - m.x, pointer.y - m.y);
                    if (dist < pointerRadius) {
                        boost = (1 - dist / pointerRadius) * 0.45;
                    }
                }

                const alpha = Math.min(0.95, (0.22 + m.depth * 0.46) * twinkle + boost);
                const r = m.radius * (0.88 + twinkle * 0.24 + boost * 0.35);

                // Soft glowing aura for foreground motes
                if (m.depth > 0.6 || boost > 0.1) {
                    const glowR = r * 4.2;
                    const halo = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, glowR);
                    halo.addColorStop(0, `rgba(${m.rgb}, ${alpha * 0.42})`);
                    halo.addColorStop(1, `rgba(${m.rgb}, 0)`);
                    ctx.fillStyle = halo;
                    ctx.beginPath();
                    ctx.arc(m.x, m.y, glowR, 0, Math.PI * 2);
                    ctx.fill();
                }

                if (m.isFlare && twinkle > 0.72) {
                    drawFourPointFlare(ctx, m.x, m.y, r, m.rgb, alpha * 0.9);
                } else {
                    ctx.fillStyle = `rgba(${m.rgb}, ${alpha})`;
                    ctx.beginPath();
                    ctx.arc(m.x, m.y, r, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            // 6. Expanding Cosmic Pond Click Ripples
            for (let i = ripples.length - 1; i >= 0; i--) {
                const r = ripples[i];
                r.radius += 3.6;
                r.alpha = Math.max(0, 0.42 * (1 - r.radius / r.maxRadius));

                if (r.radius >= r.maxRadius || r.alpha <= 0.005) {
                    ripples.splice(i, 1);
                    continue;
                }

                const primaryRgb = r.hue === 'cyan' ? '112, 214, 255' : '192, 132, 252';
                const echoRgb = r.hue === 'cyan' ? '192, 132, 252' : '244, 114, 182';

                ctx.strokeStyle = `rgba(${primaryRgb}, ${r.alpha})`;
                ctx.lineWidth = 1.3;
                ctx.beginPath();
                ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
                ctx.stroke();

                if (r.radius > 22) {
                    ctx.strokeStyle = `rgba(${echoRgb}, ${r.alpha * 0.5})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.arc(r.x, r.y, r.radius * 0.72, 0, Math.PI * 2);
                    ctx.stroke();
                }
            }

            // 7. Occasional Shooting Comets Across the Upper Cosmos
            if (!reducedMotion) {
                nextCometFrames -= 1;
                if (nextCometFrames <= 0 && comets.length < 2) {
                    comets.push(createShootingComet(width, height));
                    nextCometFrames = 220 + Math.floor(Math.random() * 280);
                }

                for (let i = comets.length - 1; i >= 0; i--) {
                    const c = comets[i];
                    c.x += c.vx;
                    c.y += c.vy;
                    c.life += 1;

                    if (c.life >= c.maxLife) {
                        comets.splice(i, 1);
                        continue;
                    }

                    const progress = c.life / c.maxLife;
                    const fade = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;
                    const speed = Math.hypot(c.vx, c.vy) || 1;
                    const tailX = c.x - (c.vx / speed) * c.length;
                    const tailY = c.y - (c.vy / speed) * c.length;

                    const tailGrad = ctx.createLinearGradient(c.x, c.y, tailX, tailY);
                    tailGrad.addColorStop(0, `rgba(255, 255, 255, ${fade * 0.92})`);
                    tailGrad.addColorStop(0.25, `rgba(${c.rgb}, ${fade * 0.65})`);
                    tailGrad.addColorStop(1, `rgba(${c.rgb}, 0)`);

                    ctx.strokeStyle = tailGrad;
                    ctx.lineWidth = 1.6;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    ctx.moveTo(c.x, c.y);
                    ctx.lineTo(tailX, tailY);
                    ctx.stroke();

                    // Luminous comet head glint
                    ctx.fillStyle = `rgba(255, 255, 255, ${fade * 0.95})`;
                    ctx.beginPath();
                    ctx.arc(c.x, c.y, 1.8, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            if (!reducedMotion) {
                animId = requestAnimationFrame(renderFrame);
            }
        };

        initScene();
        renderFrame();

        window.addEventListener('resize', initScene);
        window.addEventListener('mousemove', onMouseMove, { passive: true });
        window.addEventListener('mouseleave', onMouseLeave);
        window.addEventListener('mousedown', onMouseDown, { passive: true });

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', initScene);
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseleave', onMouseLeave);
            window.removeEventListener('mousedown', onMouseDown);
        };
    }, []);

    return <canvas ref={canvasRef} className="bg-canvas" id="bgCanvas" />;
}
