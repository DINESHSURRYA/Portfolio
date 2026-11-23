export type OrbPhase = 'idle' | 'roll' | 'zoom' | 'reveal';
export type OrbSide = 'left' | 'right';

export interface OrbData {
    id: OrbSide;
    label: string;
    clue: string;
    subLabel: string;
    description: string;
    color: string;
    activeColor: string;
    path: string;
    pillars: string[];
    hoverMessages: string[];
}

export const ORB_CONFIG: Record<OrbSide, OrbData> = {
    left: {
        id: 'left',
        label: 'The Footprint',
        clue: 'Deeds · Ranks · Unseen Proof',
        subLabel: 'Classified · Deeds & Achievements',
        description:
            'Identity masked. Before you see the name or face behind the alias, witness the footprint — global coding ranks, AI copilots, 2,000+ user platforms, and relentless daily execution.',
        color: 'rgba(59, 130, 246, 0.4)',
        activeColor: 'rgba(112, 214, 255, 1)',
        path: '/module/creative',
        pillars: ['TCS CodeVita #985', '700+ LeetCode', '500+ Day Streak', 'Walmart Sparkathon'],
        hoverMessages: [
            'Who is DS?',
            'Curious to uncover DS?',
            'Witness the deeds... not the face.',
            'More behind the alias DS.',
        ],
    },
    right: {
        id: 'right',
        label: 'The Face Behind',
        clue: 'Name · Origin · Full Identity',
        subLabel: 'Identity Unmasked · The Creator',
        description:
            'Self-driven Full-Stack & AI Systems Engineer crafting reliable, scalable software with Java 17, Spring Boot, React 19, TypeScript, and modern AI pipelines.',
        color: 'rgba(168, 85, 247, 0.4)',
        activeColor: 'rgba(244, 114, 182, 1)',
        path: '/module/logic',
        pillars: ['Java 17 & Spring Boot', 'React 19 & TypeScript', 'Python & AI/ML', 'SQL & NoSQL'],
        hoverMessages: [
            'He is DS.',
            'This is DS.',
            'The identity. The creator. DS.',
            'You’re looking at DS.',
        ],
    },
};

export function generateDualOrbParticles(count = 20) {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 13) % 100}%`,
        top: `${(i * 53 + 7) % 100}%`,
        duration: 3 + (i % 5),
    }));
}

export function getDualOrbWrapperAnimate(
    side: OrbSide,
    phase: OrbPhase,
    selectedOrb: OrbSide | null
) {
    const isSelected = selectedOrb === side;
    const isOther = selectedOrb !== null && selectedOrb !== side;
    const baseX = side === 'left' ? '-30vw' : '30vw';

    if (phase === 'idle') {
        return {
            x: baseX,
            y: 0,
            opacity: 1,
            scale: 1,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
        };
    }

    if (isOther) {
        return {
            x: baseX,
            y: 0,
            opacity: 0,
            scale: 0.75,
            transition: { duration: 0.55, ease: 'easeOut' as const },
        };
    }

    if (isSelected && phase === 'roll') {
        return {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1.08,
            transition: {
                x: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const },
                scale: { duration: 0.72, ease: 'easeOut' as const },
            },
        };
    }

    // Smooth GPU-composited Singularity Implosion (shrinks into a bright core instead of heavy 16x scale)
    if (isSelected && phase === 'zoom') {
        return {
            x: 0,
            y: 0,
            opacity: 0,
            scale: 0.12,
            transition: {
                scale: { duration: 0.42, ease: [0.55, 0.05, 0.68, 0.19] as const },
                opacity: { duration: 0.36, delay: 0.06, ease: 'easeIn' as const },
            },
        };
    }

    return {
        x: 0,
        y: 0,
        opacity: 0,
        scale: 0.12,
        transition: { duration: 0.2 },
    };
}

export function getDualOrbSpinAnimate(
    side: OrbSide,
    phase: OrbPhase,
    selectedOrb: OrbSide | null
) {
    const isSelected = selectedOrb === side;
    const rollDir = side === 'left' ? 1 : -1;

    if (isSelected && phase === 'roll') {
        return {
            rotate: rollDir * 720,
            transition: {
                rotate: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const },
            },
        };
    }

    if (isSelected && (phase === 'zoom' || phase === 'reveal')) {
        return {
            rotate: rollDir * 1260,
            transition: {
                rotate: { duration: 0.42, ease: 'easeIn' as const },
            },
        };
    }

    return {
        rotate: side === 'left' ? 360 : -360,
        transition: {
            rotate: { duration: 18, repeat: Infinity, ease: 'linear' as const },
        },
    };
}
