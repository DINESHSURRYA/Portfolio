import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function KiteScrollbar3D() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const scrollTextRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isScrollable, setIsScrollable] = useState(false);
    
    // Core Three.js Refs
    const sceneRef = useRef<THREE.Scene | null>(null);
    const kiteGroup = useRef<THREE.Group>(new THREE.Group());
    const kiteModel = useRef<THREE.Group | null>(null);
    const brandingMesh = useRef<THREE.Mesh | null>(null);
    const trailLine = useRef<THREE.Line | null>(null);
    const stringBeads = useRef<THREE.InstancedMesh | null>(null);
    const ribbonLineA = useRef<THREE.Line | null>(null);
    const ribbonLineB = useRef<THREE.Line | null>(null);
    const ribbonGeomA = useRef<THREE.BufferGeometry | null>(null);
    const ribbonGeomB = useRef<THREE.BufferGeometry | null>(null);
    const ribbonPointsA = useRef<THREE.Vector3[]>([]);
    const ribbonPointsB = useRef<THREE.Vector3[]>([]);
    
    // State
    const scrollProgress = useRef(0);
    const smoothedProgress = useRef(0);
    const lastScrollPos = useRef(0);
    // (hover removed for performance; keep only scroll-driven motion)
    
    // Tail / String
    const TAIL_SEGMENTS = 30;
    const tailPoints = useRef<THREE.Vector3[]>([]);
    const tailGeometry = useRef<THREE.BufferGeometry | null>(null);
    const kiteBottomOffset = useRef(0);
    const headPosRef = useRef(new THREE.Vector3());

    // Render/initialize ONLY when page is scrollable
    useEffect(() => {
        const checkScrollable = () => {
            const diff = document.documentElement.scrollHeight - window.innerHeight;
            setIsScrollable(diff > 1);
        };

        checkScrollable();
        window.addEventListener('resize', checkScrollable);

        // Observe DOM height changes without polling or scroll listeners
        const ro = new ResizeObserver(checkScrollable);
        ro.observe(document.documentElement);

        return () => {
            window.removeEventListener('resize', checkScrollable);
            ro.disconnect();
        };
    }, []);

    useEffect(() => {
        if (!isScrollable) return;
        if (!canvasRef.current) return;

        // --- 1. Scene Setup ---
        const scene = new THREE.Scene();
        sceneRef.current = scene;

        const camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 20;

        const renderer = new THREE.WebGLRenderer({
            canvas: canvasRef.current,
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance'
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

        // --- 2. Lighting ---
        const ambient = new THREE.AmbientLight(0xffffff, 1.5);
        scene.add(ambient);
        const directional = new THREE.DirectionalLight(0xffffff, 2.5);
        directional.position.set(5, 15, 10);
        scene.add(directional);

        // --- 3. Construction Layers ---
        // Clear persistent refs before re-adding
        while(kiteGroup.current.children.length > 0) kiteGroup.current.remove(kiteGroup.current.children[0]);
        
        kiteGroup.current.name = "MAIN_KITE_GROUP";
        scene.add(kiteGroup.current);

        // --- 4. Branding Texture ---
        const createBrandingTexture = () => {
            const canvas = document.createElement('canvas');
            canvas.width = 512;
            canvas.height = 512;
            const ctx = canvas.getContext('2d')!;
            ctx.clearRect(0, 0, 512, 512);
            
            ctx.shadowBlur = 38;
            ctx.shadowColor = 'rgba(0, 255, 255, 1)';
            ctx.fillStyle = 'white';
            ctx.font = '900 240px "Inter", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('DS', 256, 210);
            
            ctx.shadowColor = 'rgba(255, 0, 255, 1)';
            ctx.fillStyle = '#ff1493'; 
            ctx.font = '900 170px "Inter", sans-serif';
            ctx.fillText('66', 256, 355);
            
            const tex = new THREE.CanvasTexture(canvas);
            tex.generateMipmaps = false;
            tex.minFilter = THREE.LinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.needsUpdate = true;
            return tex;
        };

        // --- 5. Procedural Kite Model (clean diamond, no cross lines) ---
        const buildKiteModel = () => {
            const model = new THREE.Group();
            model.name = "MAIN_KITE";

            const kiteShape = new THREE.Shape();
            kiteShape.moveTo(0, 1.6);
            kiteShape.lineTo(1.05, 0);
            kiteShape.lineTo(0, -1.6);
            kiteShape.lineTo(-1.05, 0);
            kiteShape.lineTo(0, 1.6);

            const kiteGeo = new THREE.ExtrudeGeometry(kiteShape, {
                depth: 0.18,
                bevelEnabled: true,
                bevelThickness: 0.08,
                bevelSize: 0.06,
                bevelSegments: 3
            });
            kiteGeo.center();

            const kiteMat = new THREE.MeshStandardMaterial({
                color: 0x102a6b,
                emissive: 0x70d6ff,
                emissiveIntensity: 0.75,
                metalness: 0.6,
                roughness: 0.22,
                transparent: true,
                opacity: 0.96
            });

            const body = new THREE.Mesh(kiteGeo, kiteMat);
            body.name = "KITE_BODY";
            model.add(body);

            const edgeGeo = new THREE.EdgesGeometry(kiteGeo);
            const edgeMat = new THREE.LineBasicMaterial({
                color: 0x8de7ff,
                transparent: true,
                opacity: 0.95
            });
            const edges = new THREE.LineSegments(edgeGeo, edgeMat);
            edges.name = "KITE_EDGES";
            model.add(edges);

            const bTex = createBrandingTexture();
            const bMat = new THREE.MeshBasicMaterial({
                map: bTex,
                transparent: true,
                side: THREE.DoubleSide,
                depthWrite: false
            });
            const bGeo = new THREE.PlaneGeometry(1.25, 1.45);
            const bMesh = new THREE.Mesh(bGeo, bMat);
            bMesh.name = "DS_66_LABEL";
            bMesh.position.set(0, -0.02, 0.17);
            model.add(bMesh);
            brandingMesh.current = bMesh;

            kiteBottomOffset.current = 1.65;
            kiteModel.current = model;

            const existingModel = kiteGroup.current.getObjectByName("MAIN_KITE");
            if (existingModel) kiteGroup.current.remove(existingModel);
            kiteGroup.current.add(model);
        };
        buildKiteModel();

        const setupTail = () => {
            // Remove existing trail if it exists
            if (trailLine.current) {
                scene.remove(trailLine.current);
                trailLine.current.geometry.dispose();
                (trailLine.current.material as THREE.Material).dispose();
            }

            // Remove existing beads if present
            if (stringBeads.current) {
                scene.remove(stringBeads.current);
                stringBeads.current.geometry.dispose();
                (stringBeads.current.material as THREE.Material).dispose();
                stringBeads.current = null;
            }

            // Remove existing ribbons if present
            if (ribbonLineA.current) {
                scene.remove(ribbonLineA.current);
                ribbonLineA.current.geometry.dispose();
                (ribbonLineA.current.material as THREE.Material).dispose();
                ribbonLineA.current = null;
                ribbonGeomA.current = null;
            }
            if (ribbonLineB.current) {
                scene.remove(ribbonLineB.current);
                ribbonLineB.current.geometry.dispose();
                (ribbonLineB.current.material as THREE.Material).dispose();
                ribbonLineB.current = null;
                ribbonGeomB.current = null;
            }

            tailPoints.current = [];
            for (let i = 0; i < TAIL_SEGMENTS; i++) {
                tailPoints.current.push(new THREE.Vector3(0, 0, 0));
            }
            const geometry = new THREE.BufferGeometry().setFromPoints(tailPoints.current);
            tailGeometry.current = geometry;
            const material = new THREE.LineBasicMaterial({
                color: 0x70d6ff,
                transparent: true,
                opacity: 0.8,
                linewidth: 3
            });
            const line = new THREE.Line(geometry, material);
            line.name = "KITE_TRAIL";
            trailLine.current = line;
            scene.add(line);

            // Celebration ribbons: dynamic trailing streamers in WORLD space (connected + follow-through)
            const RIBBON_PTS = 34;
            const initRibbon = (color: number, opacity: number) => {
                const geom = new THREE.BufferGeometry();
                const arr = new Float32Array(RIBBON_PTS * 3);
                geom.setAttribute('position', new THREE.BufferAttribute(arr, 3));
                const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
                const ribbon = new THREE.Line(geom, mat);
                ribbon.frustumCulled = false;
                scene.add(ribbon);
                return { ribbon, geom };
            };

            const ra = initRibbon(0x70d6ff, 0.52);
            ra.ribbon.name = "RIBBON_STREAMER_A";
            ribbonLineA.current = ra.ribbon;
            ribbonGeomA.current = ra.geom;

            const rb = initRibbon(0xff3fd1, 0.46);
            rb.ribbon.name = "RIBBON_STREAMER_B";
            ribbonLineB.current = rb.ribbon;
            ribbonGeomB.current = rb.geom;

            ribbonPointsA.current = Array.from({ length: RIBBON_PTS }, () => new THREE.Vector3(0, 0, 0));
            ribbonPointsB.current = Array.from({ length: RIBBON_PTS }, () => new THREE.Vector3(0, 0, 0));

            // Decorative beads along the string (instanced for performance)
            const beadCount = 10;
            const beadGeo = new THREE.SphereGeometry(0.07, 14, 14);
            const beadMat = new THREE.MeshStandardMaterial({
                color: 0x0b1226,
                emissive: 0x70d6ff,
                emissiveIntensity: 0.75,
                metalness: 0.9,
                roughness: 0.15,
                transparent: true,
                opacity: 0.95
            });
            const beads = new THREE.InstancedMesh(beadGeo, beadMat, beadCount);
            beads.name = "STRING_BEADS";
            beads.frustumCulled = false;
            stringBeads.current = beads;
            scene.add(beads);
        };
        setupTail();

        const onScroll = () => {
            const doc = document.documentElement;
            const st = doc.scrollTop || window.scrollY || window.pageYOffset || 0;
            const dh = doc.scrollHeight - doc.clientHeight;
            // Normalized 0..1 progress so even short pages get full animation.
            scrollProgress.current = dh > 0 ? (st / dh) : 0;
            lastScrollPos.current = st;
        };

        const onResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize);
        onScroll();

        let frameId: number;
        let time = 0;

        const animate = () => {
            time += 0.016;
            smoothedProgress.current += (scrollProgress.current - smoothedProgress.current) * 0.1;
            
            if (kiteGroup.current) {
                const vFOV = THREE.MathUtils.degToRad(camera.fov);
                const h = 2 * Math.tan(vFOV / 2) * camera.position.z;
                const w = h * camera.aspect;

                // Horizontal anchor near the right-side scrollbar lane
                const hOffset = w / 2 - 1.55; 
                const activeRange = h;
                const halfRange = activeRange / 2;

                // Scroll-driven emergence:
                // progress=0  -> fully hidden below viewport
                // progress=1  -> kite reaches the top of viewport
                const kiteHalfHeight = kiteBottomOffset.current || 1.65;
                const hideExtra = kiteHalfHeight * 0.45;
                const yStart = -halfRange - kiteHalfHeight - hideExtra;
                const yEnd = halfRange - kiteHalfHeight;

                const p = THREE.MathUtils.clamp(smoothedProgress.current, 0, 1);
                const targetY = THREE.MathUtils.lerp(yStart, yEnd, p);

                kiteGroup.current.position.set(
                    THREE.MathUtils.lerp(kiteGroup.current.position.x, hOffset, 0.1),
                    THREE.MathUtils.lerp(kiteGroup.current.position.y, targetY, 0.1),
                    0
                );
                // Never rotate the kite under any condition
                kiteGroup.current.rotation.set(0, 0, 0);

                if (kiteModel.current) {
                    // Never rotate the kite model either
                    kiteModel.current.rotation.set(0, 0, 0);

                    const cycle = (Math.sin(time * 0.5) * 0.5 + 0.5);
                    const emissiveHue = (210 + cycle * 90) / 360;
                    // Optional fade-in as it emerges (no hardcoded pixels; based on normalized progress)
                    const fade = THREE.MathUtils.smoothstep(p, 0.02, 0.22);
                    kiteModel.current.traverse((child: any) => {
                        if (child.isMesh && child.material?.emissive) {
                            child.material.emissive.setHSL(emissiveHue, 1.0, 0.55);
                            if (typeof child.material.opacity === 'number') {
                                child.material.opacity = 0.96 * (0.25 + 0.75 * fade);
                                child.material.transparent = true;
                            }
                        }
                    });
                }
                
                // brandingMesh is child of model, follows automatically

                // Fixed scale (no hover listener)
                const targetScale = 0.62;
                kiteGroup.current.scale.setScalar(THREE.MathUtils.lerp(kiteGroup.current.scale.x, targetScale, 0.1));

                if (scrollTextRef.current) {
                    const bPercent = (smoothedProgress.current * 80 + 10);
                    scrollTextRef.current.style.bottom = `${bPercent}%`;
                    scrollTextRef.current.innerText = `${Math.round(smoothedProgress.current * 100)}%`;
                }

                if (tailPoints.current.length > 0 && tailGeometry.current) {
                    headPosRef.current.set(0, -kiteBottomOffset.current, 0);
                    if (kiteModel.current) {
                        kiteModel.current.localToWorld(headPosRef.current);
                    } else {
                        kiteGroup.current.localToWorld(headPosRef.current);
                    }
                    
                    const headPos = headPosRef.current;

                    // Update celebration ribbons with follow-through (connected to kite bottom)
                    const updateRibbonTrail = (
                        pointsRef: typeof ribbonPointsA,
                        geomRef: typeof ribbonGeomA,
                        xOffset: number,
                        phase: number,
                        fade: number
                    ) => {
                        const ptsArr = pointsRef.current;
                        const geom = geomRef.current;
                        if (!geom || ptsArr.length === 0) return;
                        const attr = geom.getAttribute('position') as THREE.BufferAttribute;

                        // Anchor point: slightly left/right from the string attachment
                        const anchor = headPos;
                        if (ptsArr[1].length() === 0) {
                            for (let i = 0; i < ptsArr.length; i++) ptsArr[i].copy(anchor);
                        }
                        // Hard-attach to the kite's bottom point (slight offset for two ribbons)
                        ptsArr[0].set(anchor.x + xOffset, anchor.y + 0.02, anchor.z - 0.01);

                        for (let i = 1; i < ptsArr.length; i++) {
                            const prev = ptsArr[i - 1];
                            const curr = ptsArr[i];
                            const t = i / (ptsArr.length - 1);
                            const drag = 0.22 + t * 0.26; // more lag further down
                            const down = 0.075 + t * 0.095; // shorter ribbon

                            const targetX = prev.x;
                            const targetY = prev.y - down;
                            const targetZ = prev.z;

                            curr.x = THREE.MathUtils.lerp(curr.x, targetX, drag);
                            curr.y = THREE.MathUtils.lerp(curr.y, targetY, drag);
                            curr.z = THREE.MathUtils.lerp(curr.z, targetZ, drag);

                            // Gentle celebratory wave that increases down the ribbon
                            const amp = (t * t) * (0.10 + t * 0.18);
                            curr.x += Math.sin(time * 2.1 + t * 10 + phase) * amp;
                            curr.z += Math.cos(time * 1.7 + t * 12 + phase) * (amp * 0.5);
                        }

                        for (let i = 0; i < ptsArr.length; i++) {
                            const p = ptsArr[i];
                            attr.setXYZ(i, p.x, p.y, p.z);
                        }
                        attr.needsUpdate = true;

                        const mat = (ribbonLineA.current?.material as THREE.LineBasicMaterial | undefined);
                        // Fade ribbons in sync (if materials exist)
                        if (geomRef.current && (geomRef.current as any).userData) {
                            // no-op placeholder
                        }
                        const line = geomRef === ribbonGeomA ? ribbonLineA.current : ribbonLineB.current;
                        const m = line?.material as THREE.LineBasicMaterial | undefined;
                        if (m) m.opacity = (line === ribbonLineA.current ? 0.52 : 0.46) * (0.25 + 0.75 * fade);
                    };

                    // Same fade curve as kite emergence
                    const ribbonFade = THREE.MathUtils.smoothstep(p, 0.02, 0.22);
                    updateRibbonTrail(ribbonPointsA, ribbonGeomA, -0.14, 0.0, ribbonFade);
                    updateRibbonTrail(ribbonPointsB, ribbonGeomB, 0.14, 1.6, ribbonFade);
                    
                    // On first update after load, snap all points to headPos if they were at origin
                    if (tailPoints.current[1].length() === 0) {
                        for (let i = 0; i < TAIL_SEGMENTS; i++) {
                            tailPoints.current[i].copy(headPos);
                        }
                    }

                    tailPoints.current[0].copy(headPos);
                    for (let i = 1; i < TAIL_SEGMENTS; i++) {
                        const prev = tailPoints.current[i - 1];
                        const curr = tailPoints.current[i];
                        const drag = 0.4 + (i / TAIL_SEGMENTS) * 0.2;
                        curr.x = THREE.MathUtils.lerp(curr.x, prev.x, drag);
                        curr.y = THREE.MathUtils.lerp(curr.y, prev.y - 0.28, drag);
                        curr.z = THREE.MathUtils.lerp(curr.z, prev.z, drag);
                        curr.x += Math.sin(time * 3 + i * 0.35) * 0.06; 
                    }
                    tailGeometry.current.setFromPoints(tailPoints.current);
                    tailGeometry.current.attributes.position.needsUpdate = true;

                    // Update bead positions along the tail curve
                    if (stringBeads.current) {
                        const beads = stringBeads.current;
                        const tmp = new THREE.Object3D();
                        const n = beads.count;
                        for (let j = 0; j < n; j++) {
                            // distribute along the tail, leaving the first few points near the kite cleaner
                            const t = (j + 2) / (n + 4);
                            const idx = Math.min(TAIL_SEGMENTS - 1, Math.max(0, Math.floor(t * (TAIL_SEGMENTS - 1))));
                            const p = tailPoints.current[idx];
                            tmp.position.copy(p);
                            tmp.position.y += Math.sin(time * 2.4 + j * 0.9) * 0.03;
                            tmp.rotation.set(0, 0, 0);
                            const s = 0.85 + Math.sin(time * 2 + j) * 0.08;
                            tmp.scale.setScalar(s);
                            tmp.updateMatrix();
                            beads.setMatrixAt(j, tmp.matrix);
                        }
                        beads.instanceMatrix.needsUpdate = true;
                    }
                }
            }

            renderer.autoClear = true;
            renderer.clear();
            renderer.render(scene, camera);
            frameId = requestAnimationFrame(animate);
        };
        animate();

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onResize);
            cancelAnimationFrame(frameId);
            renderer.dispose();
            scene.clear();
        };
    }, [isScrollable]);

    if (!isScrollable) return null;

    return (
        <div ref={containerRef} className="fixed inset-0 pointer-events-none z-[9999]">
            <div className="absolute right-0 top-0 bottom-0 w-32 pointer-events-auto cursor-default" />
            <canvas ref={canvasRef} className="w-full h-full pointer-events-none" />
            <div 
                ref={scrollTextRef}
                className="absolute right-28 font-mono text-cyan-400 font-bold text-[11px] tracking-[0.5em] pointer-events-none"
                style={{ bottom: '10%', transform: 'translateY(50%)' }}
            >
                0%
            </div>
            <div className="absolute right-[64px] top-12 bottom-12 w-[1px] bg-white/5 rounded-full" />
        </div>
    );
}
