import { useEffect, useRef, useCallback } from 'react';

export function useCursor() {
    const cursorRef = useRef<HTMLDivElement | null>(null);
    const lastXRef = useRef(0);
    const lastYRef = useRef(0);
    const cursorRotRef = useRef(0);

    const createSparkle = useCallback(() => {
        const cursor = cursorRef.current;
        if (!cursor || !window.matchMedia('(pointer: fine)').matches) return;
        const dsTextEl = cursor.querySelector('.ds-text') as HTMLElement;
        if (!dsTextEl) return;
        const rect = dsTextEl.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        const sparkle = document.createElement('div');
        sparkle.className = 'ds-trail';
        sparkle.innerText = 'DS';

        const ox = (Math.random() - 0.5) * 10;
        const oy = (Math.random() - 0.5) * 10;
        sparkle.style.left = (x + ox) + 'px';
        sparkle.style.top = (y + oy) + 'px';

        const colors = ['#ff4d6d', '#ffd700', '#ffffff'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        sparkle.style.color = color;
        sparkle.style.textShadow = `0 0 8px ${color}`;
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 700);
    }, []);

    const refreshHoverTargets = useCallback(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;
        const targets = document.querySelectorAll(
            '.pearl-orb, .split-orb, .bento-tile, .explore-btn, .close-hub, .capsule-close, .audio-toggle, .arsenal-card, .contact-btn'
        );
        targets.forEach((t) => {
            t.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                cursor.style.transform = `rotate(${cursorRotRef.current}deg) scale(1.2)`;
            });
            t.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                cursor.style.transform = `rotate(${cursorRotRef.current}deg) scale(1.0)`;
            });
            t.addEventListener('mousedown', () => {
                cursor.style.transform = `rotate(${cursorRotRef.current}deg) scale(0.8)`;
                for (let i = 0; i < 8; i++) setTimeout(() => createSparkle(), i * 50);
            });
            t.addEventListener('mouseup', () => {
                const scale = cursor.classList.contains('hover') ? 1.2 : 1.0;
                cursor.style.transform = `rotate(${cursorRotRef.current}deg) scale(${scale})`;
            });
        });
    }, [createSparkle]);

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;
        if (!window.matchMedia('(pointer: fine)').matches) {
            cursor.style.display = 'none';
            return;
        }

        const onMove = (e: MouseEvent) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            const dx = e.clientX - lastXRef.current;
            const dist = Math.hypot(dx, e.clientY - lastYRef.current);
            if (dist > 2) {
                const target = Math.min(Math.max(dx * 0.5, -15), 15);
                cursorRotRef.current += (target - cursorRotRef.current) * 0.1;
                const scale = cursor.classList.contains('hover') ? 1.2 : 1.0;
                cursor.style.transform = `rotate(${cursorRotRef.current}deg) scale(${scale})`;
            }
            if (dist > 15) {
                createSparkle();
                lastXRef.current = e.clientX;
                lastYRef.current = e.clientY;
            }
        };

        document.addEventListener('mousemove', onMove);
        refreshHoverTargets();
        return () => document.removeEventListener('mousemove', onMove);
    }, [createSparkle, refreshHoverTargets]);

    return { cursorRef, refreshHoverTargets };
}
