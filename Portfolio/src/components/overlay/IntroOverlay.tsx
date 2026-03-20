interface IntroOverlayProps {
    active: boolean;
    orbType: 'left' | 'right' | null;
    onExploreHub: () => void;
    onBackToCore: () => void;
}

export function IntroOverlay({ active, orbType, onExploreHub, onBackToCore }: IntroOverlayProps) {
    const isLeft = orbType === 'left';

    return (
        <div className={`intro-overlay${active ? ' active' : ''}`} id="introOverlay">
            <div className="intro-card" id="introCard" onClick={(e) => e.stopPropagation()}>

                <div className="persona-badge" id="personaBadge">
                    {isLeft ? 'The Architect' : 'The Visionary'}
                </div>

                {!isLeft && (
                    <img
                        src="/assets/ds.jpeg"
                        className="reveal-photo"
                        id="dsRevealPhoto"
                        alt="Dinesh Surrya"
                    />
                )}

                <h1 id="overlayTitle">{isLeft ? 'About Me' : 'Persona'}</h1>
                <h2 id="overlaySubtitle">{isLeft ? 'who is DS?' : 'he is DS!!!'}</h2>

                <div id="overlayContent">
                    {isLeft ? (
                        <div className="content-box" style={{ marginTop: 20 }}>
                            <p>I am a developer driven by curiosity and the desire to build impactful solutions. I specialize in crafting seamless user experiences with modern web technologies.</p>
                            <p style={{ marginTop: 15 }}>My journey is defined by constant learning and a commitment to excellence in every line of code I write.</p>
                        </div>
                    ) : (
                        <div className="dual-box-container">
                            <div className="content-box">
                                <div className="box-tag">Core Persona</div>
                                <p>Dinesh Surrya (DS) is more than just a developer. He is a problem solver, a creative thinker, and a disciplined learner.</p>
                            </div>
                            <div className="content-box">
                                <div className="box-tag">Core Philosophy</div>
                                <p>Whether it's mastering a new framework or designing complex systems, his approach remains the same: clarity, ownership, and steady improvement.</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="card-footer">
                    <button className="explore-btn" id="exploreHubBtn" onClick={onExploreHub}>
                        Explore Hub
                    </button>
                    <button
                        className="explore-btn"
                        id="backToCoreBtn"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                        onClick={onBackToCore}
                    >
                        Back to Core
                    </button>
                </div>
            </div>
        </div>
    );
}
