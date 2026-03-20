import { bentoTiles, type SectionKey } from '../../data/portfolioData';

interface BentoHubProps {
    active: boolean;
    onOpenSection: (key: SectionKey) => void;
    onExit: () => void;
}

export function BentoHub({ active, onOpenSection, onExit }: BentoHubProps) {
    return (
        <>
            <button
                className="close-hub"
                id="closeHub"
                style={{ display: active ? 'block' : 'none', opacity: active ? 1 : 0 }}
                onClick={onExit}
            >
                Exit Hub // Back to Core
            </button>

            <div className={`bento-hub${active ? ' active' : ''}`} id="bentoHub">
                <div className="bento-grid">
                    {bentoTiles.map((tile) => (
                        <div
                            key={tile.key}
                            className={`bento-tile ${tile.cssClass}`}
                            onClick={() => onOpenSection(tile.key)}
                        >
                            <div className="persona-badge" style={{ marginBottom: 10 }}>
                                {tile.badge}
                            </div>
                            <div className="tile-title">{tile.title}</div>
                            <div className="tile-desc">
                                {tile.key === 'projects' ? (
                                    <div className="tech-tags" style={{ marginTop: 5 }}>
                                        <span>Smart Campus</span>
                                        <span>DataGenius AI</span>
                                        <span>RAG AI</span>
                                    </div>
                                ) : (
                                    tile.desc
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
