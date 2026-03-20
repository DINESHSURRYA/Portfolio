import { useEffect, useRef } from 'react';

interface OrbsProps {
    onMainClick: () => void;
    onLeftClick: () => void;
    onRightClick: () => void;
    mainHidden: boolean;
    splitActive: boolean;
    animDataRef: React.MutableRefObject<{
        x: number;
        scale: number;
        rotation: number;
        rotationSpeed: number;
        labelScale: number;
        labelY: number;
        labelOpacity: number;
    }>;
    activeExpandOrb: 'left' | 'right' | null;
}

export function Orbs({
    onMainClick, onLeftClick, onRightClick,
    mainHidden, splitActive, animDataRef, activeExpandOrb,
}: OrbsProps) {
    const mainOrbRef = useRef<HTMLDivElement>(null);
    const leftWrapRef = useRef<HTMLDivElement>(null);
    const rightWrapRef = useRef<HTMLDivElement>(null);
    const leftOrbRef = useRef<HTMLDivElement>(null);
    const rightOrbRef = useRef<HTMLDivElement>(null);
    const leftLabelRef = useRef<HTMLSpanElement>(null);
    const rightLabelRef = useRef<HTMLSpanElement>(null);
    const leftImgRef = useRef<HTMLImageElement>(null);
    const rightImgRef = useRef<HTMLImageElement>(null);
    const mainImgRef = useRef<HTMLImageElement>(null);

    // Expose DOM elements for animation control
    const mainRotRef = useRef(0);
    const leftRotRef = useRef(0);
    const rightRotRef = useRef(0);
    const mainSpeedRef = useRef(0.3);
    const leftSpeedRef = useRef(0.214);
    const rightSpeedRef = useRef(0.25);

    useEffect(() => {
        let rafId: number;
        function animate() {
            const anim = animDataRef.current;

            if (activeExpandOrb) {
                const img = activeExpandOrb === 'left' ? leftImgRef.current : rightImgRef.current;
                const label = activeExpandOrb === 'left' ? leftLabelRef.current : rightLabelRef.current;
                const wrap = activeExpandOrb === 'left' ? leftWrapRef.current : rightWrapRef.current;

                anim.rotation += anim.rotationSpeed;
                if (wrap) {
                    wrap.style.left = `${anim.x}%`;
                    wrap.style.transform = `translate(-50%, -50%) scale(${anim.scale})`;
                }
                if (img) img.style.transform = `rotate(${anim.rotation}deg)`;
                if (label) {
                    label.style.transform = `translateY(${anim.labelY}px) scale(${anim.labelScale})`;
                    label.style.opacity = String(anim.labelOpacity);
                    label.style.marginTop = '0';
                }
            } else {
                // Idle rotation
                const mainNear = mainOrbRef.current?.classList.contains('near') ?? false;
                const leftNear = leftWrapRef.current?.classList.contains('near') ?? false;
                const rightNear = rightWrapRef.current?.classList.contains('near') ?? false;

                mainSpeedRef.current += ((mainNear ? 0.3 * 4 : 0.3) - mainSpeedRef.current) * 0.05;
                mainRotRef.current += mainSpeedRef.current;
                if (mainImgRef.current) mainImgRef.current.style.transform = `rotate(${mainRotRef.current}deg)`;

                leftSpeedRef.current += ((leftNear ? 0.214 * 4 : 0.214) - leftSpeedRef.current) * 0.05;
                leftRotRef.current += leftSpeedRef.current;
                if (leftImgRef.current) leftImgRef.current.style.transform = `rotate(${leftRotRef.current}deg)`;

                rightSpeedRef.current += ((rightNear ? 0.25 * 4 : 0.25) - rightSpeedRef.current) * 0.05;
                rightRotRef.current += rightSpeedRef.current;
                if (rightImgRef.current) rightImgRef.current.style.transform = `rotate(${rightRotRef.current}deg)`;
            }
            rafId = requestAnimationFrame(animate);
        }
        rafId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(rafId);
    }, [animDataRef, activeExpandOrb]);

    // Proximity detection
    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            const wrappers = [leftWrapRef.current, rightWrapRef.current];
            wrappers.forEach(w => {
                if (!w) return;
                const rect = w.getBoundingClientRect();
                const dist = Math.hypot(e.clientX - (rect.left + rect.width / 2), e.clientY - (rect.top + rect.height / 2));
                if (dist < 250) w.classList.add('near');
                else w.classList.remove('near');
            });

            if (mainOrbRef.current && !mainHidden) {
                const rect = mainOrbRef.current.getBoundingClientRect();
                const dist = Math.hypot(e.clientX - (rect.left + rect.width / 2), e.clientY - (rect.top + rect.height / 2));
                if (dist < 300) mainOrbRef.current.classList.add('near');
                else mainOrbRef.current.classList.remove('near');
            }
        };
        document.addEventListener('mousemove', onMove);
        return () => document.removeEventListener('mousemove', onMove);
    }, [mainHidden]);

    return (
        <>
            {/* Main Orb — Page 1 */}
            {!mainHidden && (
                <div className="main-orb-wrapper">
                    <div
                        ref={mainOrbRef}
                        className="pearl-orb"
                        id="mainOrb"
                        onClick={(e) => { e.stopPropagation(); onMainClick(); }}
                    >
                        <div className="image-container">
                            <img ref={mainImgRef} src="/assets/stipple_koi_fish.png" className="rotating-image koi-fish" alt="DS" />
                        </div>
                    </div>
                    <span className="orb-hint">click to see the magic ✦</span>
                </div>
            )}

            {/* Left Split Orb */}
            <div
                ref={leftWrapRef}
                className={`split-orb-wrapper left${splitActive ? ' active' : ''}`}
                id="leftWrapper"
                style={{ left: '15%', transform: 'translateY(-50%)' }}
                onClick={(e) => { e.stopPropagation(); onLeftClick(); }}
            >
                <div ref={leftOrbRef} className="split-orb" id="leftOrb">
                    <div className="image-container">
                        <img ref={leftImgRef} src="/assets/stipple_koi_fish.png" className="rotating-image koi-fish" alt="DS Profile" />
                    </div>
                </div>
                <span ref={leftLabelRef} className="orb-label">who is DS?</span>
            </div>

            {/* Right Split Orb */}
            <div
                ref={rightWrapRef}
                className={`split-orb-wrapper right${splitActive ? ' active' : ''}`}
                id="rightWrapper"
                style={{ right: '15%', transform: 'translateY(-50%)' }}
                onClick={(e) => { e.stopPropagation(); onRightClick(); }}
            >
                <div ref={rightOrbRef} className="split-orb" id="rightOrb">
                    <div className="image-container">
                        <img ref={rightImgRef} src="/assets/stipple_koi_fish.png" className="rotating-image koi-fish" alt="DS Persona" />
                    </div>
                </div>
                <span ref={rightLabelRef} className="orb-label">he is DS!!!</span>
            </div>
        </>
    );
}

// Export refs for parent animation control
export type { OrbsProps };
