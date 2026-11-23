import { useRef } from 'react';
import { projectsData, videoLibrary, imageLibrary } from '../../data/portfolioData';

export function ProjectArsenal() {
    const entries = Object.entries(projectsData);

    return (
        <div className="project-arsenal-grid" id="projectArsenalGrid">
            {entries.map(([key, project], index) => (
                <ArsenalCard
                    key={key}
                    project={project}
                    video={videoLibrary[index % videoLibrary.length]}
                    image={project.image || imageLibrary[index % imageLibrary.length]}
                />
            ))}
        </div>
    );
}

interface ArsenalCardProps {
    project: { title: string; tag: string; desc: string };
    video: string;
    image: string;
}

function ArsenalCard({ project, video, image }: ArsenalCardProps) {
    const videoRef = useRef<HTMLVideoElement>(null);

    const handleMouseEnter = () => videoRef.current?.play();
    const handleMouseLeave = () => videoRef.current?.pause();

    return (
        <div
            className="arsenal-card"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div className="arsenal-card-media">
                <video ref={videoRef} loop muted playsInline>
                    <source src={video} type="video/mp4" />
                </video>
                <img src={image} alt={project.title} />
            </div>
            <div className="arsenal-card-content">
                <span className="arsenal-card-tag">{project.tag}</span>
                <h3 className="arsenal-card-title">{project.title}</h3>
                <p className="arsenal-card-desc">{project.desc.substring(0, 100)}...</p>
                <div className="arsenal-view-btn">
                    <span className="arrow-icon">→</span>
                    <span>View Case Study</span>
                </div>
            </div>
        </div>
    );
}
