interface OrbEmblemProps {
    variant: 'visual' | 'logic';
    active?: boolean;
}

export function OrbEmblem({ variant, active = false }: OrbEmblemProps) {
    if (variant === 'visual') {
        // Celestial Prism / Kinetic Iris Emblem (Cyan / Ice Blue)
        return (
            <svg
                viewBox="0 0 200 200"
                className="w-[86%] h-[86%] pointer-events-none select-none overflow-visible"
                style={{
                    filter: active
                        ? 'drop-shadow(0 0 18px rgba(112, 214, 255, 0.95)) brightness(1.3)'
                        : 'drop-shadow(0 0 10px rgba(112, 214, 255, 0.6))',
                }}
            >
                <defs>
                    <linearGradient id="visualGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#e0f7ff" />
                        <stop offset="50%" stopColor="#70d6ff" />
                        <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                    <radialGradient id="visualCoreGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                        <stop offset="45%" stopColor="#70d6ff" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* Outer dashed kinetic orbit */}
                <circle
                    cx="100"
                    cy="100"
                    r="86"
                    fill="none"
                    stroke="url(#visualGrad)"
                    strokeWidth="1"
                    strokeDasharray="18 10 4 10"
                    opacity="0.65"
                />

                {/* Asymmetric luminous orbital arcs so rotation is unmistakably visible */}
                <path
                    d="M 100 22 A 78 78 0 0 1 174 75"
                    fill="none"
                    stroke="#a5e5ff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                />
                <path
                    d="M 100 178 A 78 78 0 0 1 26 125"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                />

                {/* Orbiting satellite nodes */}
                <circle cx="100" cy="22" r="4" fill="#ffffff" />
                <circle cx="174" cy="75" r="2.5" fill="#70d6ff" />
                <circle cx="100" cy="178" r="4" fill="#ffffff" />
                <circle cx="26" cy="125" r="2.5" fill="#70d6ff" />

                {/* Layered kinetic prism petals (6-fold iris) */}
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <g key={deg} transform={`rotate(${deg} 100 100)`}>
                        <path
                            d="M 100 38 C 118 62, 118 82, 100 100 C 82 82, 82 62, 100 38 Z"
                            fill="rgba(112, 214, 255, 0.08)"
                            stroke="url(#visualGrad)"
                            strokeWidth="1.2"
                        />
                    </g>
                ))}

                {/* Inner geometric compass diamond */}
                <polygon
                    points="100,48 114,86 152,100 114,114 100,152 86,114 48,100 86,86"
                    fill="rgba(165, 229, 255, 0.14)"
                    stroke="#e0f7ff"
                    strokeWidth="1.4"
                />

                {/* Inner luminous core */}
                <circle cx="100" cy="100" r="22" fill="url(#visualCoreGlow)" />
                <circle cx="100" cy="100" r="8" fill="#ffffff" opacity="0.92" />
                <circle
                    cx="100"
                    cy="100"
                    r="16"
                    fill="none"
                    stroke="#e0f7ff"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                />
            </svg>
        );
    }

    // Cybernetic Astrolabe / Architectural Logic Emblem (Violet / Magenta)
    return (
        <svg
            viewBox="0 0 200 200"
            className="w-[86%] h-[86%] pointer-events-none select-none overflow-visible"
            style={{
                filter: active
                    ? 'drop-shadow(0 0 18px rgba(244, 114, 182, 0.95)) brightness(1.3)'
                    : 'drop-shadow(0 0 10px rgba(192, 132, 252, 0.6))',
            }}
        >
            <defs>
                <linearGradient id="logicGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f5d0fe" />
                    <stop offset="50%" stopColor="#c084fc" />
                    <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
                <radialGradient id="logicCoreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="45%" stopColor="#e879f9" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#9333ea" stopOpacity="0" />
                </radialGradient>
            </defs>

            {/* Outer precision graduated ring */}
            <circle
                cx="100"
                cy="100"
                r="86"
                fill="none"
                stroke="url(#logicGrad)"
                strokeWidth="1"
                strokeDasharray="6 6 22 6"
                opacity="0.7"
            />

            {/* Asymmetric architectural bracket arcs */}
            <path
                d="M 45 45 A 78 78 0 0 1 155 45"
                fill="none"
                stroke="#f5d0fe"
                strokeWidth="2.5"
                strokeLinecap="round"
            />
            <path
                d="M 155 155 A 78 78 0 0 1 45 155"
                fill="none"
                stroke="#f472b6"
                strokeWidth="2.5"
                strokeLinecap="round"
            />

            {/* Outer hexagon lattice */}
            <polygon
                points="100,28 162,64 162,136 100,172 38,136 38,64"
                fill="rgba(168, 85, 247, 0.08)"
                stroke="url(#logicGrad)"
                strokeWidth="1.5"
            />

            {/* Rotated inner counter-hexagon */}
            <polygon
                points="100,44 148,72 148,128 100,156 52,128 52,72"
                fill="rgba(244, 114, 182, 0.08)"
                stroke="#f5d0fe"
                strokeWidth="1.1"
                transform="rotate(30 100 100)"
            />

            {/* Precision radial circuit spokes + terminal nodes */}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
                <g key={deg} transform={`rotate(${deg} 100 100)`}>
                    <line
                        x1="100"
                        y1="28"
                        x2="100"
                        y2="56"
                        stroke="#f5d0fe"
                        strokeWidth="1.2"
                        opacity="0.75"
                    />
                    <circle cx="100" cy="28" r="3.5" fill="#ffffff" />
                </g>
            ))}

            {/* Inner architectural core (isometric cube frame) */}
            <polygon
                points="100,72 124,86 124,114 100,128 76,114 76,86"
                fill="rgba(232, 121, 249, 0.16)"
                stroke="#ffffff"
                strokeWidth="1.4"
            />
            <line x1="100" y1="72" x2="100" y2="100" stroke="#f5d0fe" strokeWidth="1.1" />
            <line x1="124" y1="86" x2="100" y2="100" stroke="#f5d0fe" strokeWidth="1.1" />
            <line x1="76" y1="86" x2="100" y2="100" stroke="#f5d0fe" strokeWidth="1.1" />
            <line x1="100" y1="100" x2="100" y2="128" stroke="#f472b6" strokeWidth="1.1" />

            {/* Core glow */}
            <circle cx="100" cy="100" r="20" fill="url(#logicCoreGlow)" />
            <circle cx="100" cy="100" r="5.5" fill="#ffffff" />
        </svg>
    );
}
