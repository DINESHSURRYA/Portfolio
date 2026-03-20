import {
    AboutSection,
    ProjectsSection,
    SkillsSection,
    ExperienceSection,
    AchievementsSection,
    ContactSection
} from '../sections';
import type { SectionKey } from '../../data/portfolioData';

interface CapsuleOverlayProps {
    active: boolean;
    section: SectionKey | null;
    onClose: () => void;
}

export function CapsuleOverlay({ active, section, onClose }: CapsuleOverlayProps) {
    return (
        <div className={`capsule-overlay${active ? ' active' : ''}`} id="capsuleOverlay">
            <button className="capsule-close close-hub" onClick={onClose}>
                Close Section // Return to Hub
            </button>
            <div className="capsule-content" id="capsuleContent">
                {section === 'profile' && <AboutSection />}
                {section === 'projects' && <ProjectsSection />}
                {section === 'skills' && <SkillsSection />}
                {section === 'experience' && <ExperienceSection />}
                {section === 'achievements' && <AchievementsSection />}
                {section === 'contact' && <ContactSection />}
            </div>
        </div>
    );
}
