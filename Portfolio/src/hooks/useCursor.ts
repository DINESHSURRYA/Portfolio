import { useEffect, useRef, useCallback } from 'react';

export type CursorType = 'default' | 'pointer' | 'text' | 'grab' | 'grabbing';

const POINTER_SELECTOR =
    'a, button, [role="button"], .cursor-pointer, .hub-card, .pearl-orb, .split-orb, .bento-tile, .explore-btn, .close-hub, .capsule-close, .audio-toggle, .fullscreen-toggle, .book-nav-btn, .arsenal-card, .contact-btn, [data-cursor="pointer"]';

const TEXT_SELECTOR = 'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';
const GRAB_SELECTOR = '[data-cursor="grab"]';

function detectCursorType(target: HTMLElement | null, isPressed: boolean): CursorType {
    if (!target) return 'default';
    if (target.closest(GRAB_SELECTOR)) {
        return isPressed ? 'grabbing' : 'grab';
    }
    if (target.closest(TEXT_SELECTOR)) {
        return 'text';
    }
    if (target.closest(POINTER_SELECTOR)) {
        return 'pointer';
    }
    return 'default';
}

export function useCursor() {
    const cursorRef = useRef<HTMLDivElement | null>(null);
    const lastXRef = useRef(0);
    const lastYRef = useRef(0);
    const hueRef = useRef(185);
    const isPressedRef = useRef(false);
    const lastTargetRef = useRef<HTMLElement | null>(null);

    const createSparkle = useCallback((x: number, y: number, velocity = 14) => {
        if (!window.matchMedia('(pointer: fine)').matches) return;

        const sparkle = document.createElement('div');
        sparkle.className = 'ds-trail';
        sparkle.innerText = 'DS';

        hueRef.current = (hueRef.current + 15) % 360;
        const color = `hsl(${hueRef.current}, 100%, 75%)`;

        // Spawn trail from the DS badge area slightly behind the pointer tip
        sparkle.style.left = `${x + 18}px`;
        sparkle.style.top = `${y + 18}px`;
        sparkle.style.color = color;
        sparkle.style.fontSize = `${Math.min(9 + velocity / 6, 18)}px`;
        sparkle.style.textShadow = `0 0 10px ${color}`;

        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 550);
    }, []);

    const createNovaBurst = useCallback((x: number, y: number) => {
        if (!window.matchMedia('(pointer: fine)').matches) return;

        const ring = document.createElement('div');
        ring.className = 'ds-nova-ring';
        ring.style.left = `${x}px`;
        ring.style.top = `${y}px`;
        document.body.appendChild(ring);
        setTimeout(() => ring.remove(), 500);

        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const vx = Math.cos(angle) * 28;
            const vy = Math.sin(angle) * 28;

            const s = document.createElement('div');
            s.className = 'ds-trail';
            s.innerText = 'DS';
            s.style.fontSize = '11px';
            s.style.left = `${x + vx}px`;
            s.style.top = `${y + vy}px`;
            const color = `hsl(${(hueRef.current + i * 40) % 360}, 100%, 80%)`;
            s.style.color = color;
            s.style.textShadow = `0 0 10px ${color}`;
            document.body.appendChild(s);
            setTimeout(() => s.remove(), 550);
        }
    }, []);

    const refreshHoverTargets = useCallback(() => {}, []);

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;
        if (!window.matchMedia('(pointer: fine)').matches) {
            cursor.style.display = 'none';
            return;
        }

        cursor.dataset.cursorType = 'default';

        const applyCursorState = (target: HTMLElement | null) => {
            const nextType = detectCursorType(target, isPressedRef.current);
            cursor.dataset.cursorType = nextType;
            cursor.style.scale = isPressedRef.current ? '0.86' : '1';
        };

        const onMove = (e: MouseEvent) => {
            cursor.style.opacity = '1';
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;

            const target = e.target as HTMLElement | null;
            lastTargetRef.current = target;
            applyCursorState(target);

            const dist = Math.hypot(e.clientX - lastXRef.current, e.clientY - lastYRef.current);
            if (dist > 16) {
                createSparkle(e.clientX, e.clientY, dist);
                lastXRef.current = e.clientX;
                lastYRef.current = e.clientY;
            }
        };

        const onDown = (e: MouseEvent) => {
            isPressedRef.current = true;
            const target = e.target as HTMLElement | null;
            lastTargetRef.current = target;
            applyCursorState(target);
            createNovaBurst(e.clientX, e.clientY);
        };

        const onUp = () => {
            isPressedRef.current = false;
            applyCursorState(lastTargetRef.current);
        };

        const onLeave = () => {
            cursor.style.opacity = '0';
        };

        document.addEventListener('mousemove', onMove, { passive: true });
        document.addEventListener('mousedown', onDown);
        document.addEventListener('mouseup', onUp);
        document.addEventListener('mouseleave', onLeave);

        return () => {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mousedown', onDown);
            document.removeEventListener('mouseup', onUp);
            document.removeEventListener('mouseleave', onLeave);
        };
    }, [createSparkle, createNovaBurst]);

    return { cursorRef, refreshHoverTargets };
}
