export interface KiteTailBow {
    x: number;
    y: number;
    rot: number;
}

export interface KiteTailFrame {
    path: string;
    bows: KiteTailBow[];
}

export function computeKiteTailFrame(timeMs: number, velocityTilt: number): KiteTailFrame {
    const t = timeMs * 0.0026;
    const wind = velocityTilt * 0.65;

    const x1 = 36 + Math.sin(t) * 9 - wind * 0.4;
    const x2 = 36 + Math.sin(t - 1.3) * 12 - wind * 0.7;
    const x3 = 36 + Math.sin(t - 2.6) * 11 - wind * 0.9;
    const xEnd = 36 + Math.sin(t - 3.9) * 13 - wind * 1.0;

    // Compact 78px silk tail so the full kite + tail never clips off the bottom of the screen
    const path = `M 36 0 C ${x1.toFixed(1)} 14, ${x2.toFixed(1)} 28, ${(
        (x2 + x3) /
        2
    ).toFixed(1)} 42 C ${x3.toFixed(1)} 56, ${xEnd.toFixed(1)} 68, ${(
        36 +
        Math.sin(t - 4.6) * 11
    ).toFixed(1)} 78`;

    const bows: KiteTailBow[] = [
        {
            x: 36 + Math.sin(t - 0.7) * 7 - wind * 0.35,
            y: 20,
            rot: Math.cos(t - 0.7) * 18,
        },
        {
            x: 36 + Math.sin(t - 2.0) * 10 - wind * 0.6,
            y: 44,
            rot: Math.cos(t - 2.0) * 22,
        },
        {
            x: 36 + Math.sin(t - 3.3) * 11 - wind * 0.85,
            y: 66,
            rot: Math.cos(t - 3.3) * 24,
        },
    ];

    return { path, bows };
}
