// Centralized portfolio content — ported from portfolio_content.js

export interface ProjectData {
    id: string;
    title: string;
    tag: string;
    desc: string;
    tech: string[];
    image: string;
    githubUrl: string;
    liveUrl: string;
}

export const projectsData: Record<string, ProjectData> = {
    smartcampus: {
        id: 'smartcampus',
        title: 'Smart Campus',
        tag: 'Academic Management System',
        desc: 'Built a centralized platform for timetables, course mapping, attendance, and placements.',
        tech: ['Java', 'Spring Boot', 'React', 'MySQL'],
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
        githubUrl: 'https://github.com/DINESHSURRYA',
        liveUrl: '',
    },
    datagenius: {
        id: 'datagenius',
        title: 'DataGuardian AI',
        tag: 'AI-Powered Data Quality SaaS',
        desc: 'Developed a full-stack SaaS to clean, validate, and deduplicate B2B datasets.',
        tech: ['Python', 'FastAPI', 'React', 'MongoDB'],
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
        githubUrl: 'https://github.com/DINESHSURRYA',
        liveUrl: '',
    },
    rag: {
        id: 'rag',
        title: 'RAG-AI Chatbot',
        tag: 'Document Intelligence System',
        desc: 'Built a Retrieval-Augmented Generation system for querying unstructured PDF/DOCX files.',
        tech: ['Python', 'LangChain', 'OpenAI', 'VectorDB'],
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
        githubUrl: 'https://github.com/DINESHSURRYA',
        liveUrl: '',
    },
    mentormentee: {
        id: 'mentormentee',
        title: 'Mentor–Mentee AI Portal',
        tag: 'Meeting Management System',
        desc: 'Developed a role-based mentoring platform for meetings and progress tracking.',
        tech: ['React', 'Node.js', 'PostgreSQL', 'Socket.io'],
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
        githubUrl: 'https://github.com/DINESHSURRYA',
        liveUrl: '',
    },
    riskguardian: {
        id: 'riskguardian',
        title: 'RiskGuardian AI',
        tag: 'Supply Chain AI',
        desc: 'AI-driven supply chain risk detection and prioritization platform.',
        tech: ['Python', 'Django', 'React', 'AWS'],
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
        githubUrl: 'https://github.com/DINESHSURRYA',
        liveUrl: '',
    },
    ecomart: {
        id: 'ecomart',
        title: 'EcoMart',
        tag: 'Smart Retail',
        desc: 'Smart retail inventory management system with eco-score gamification.',
        tech: ['React Native', 'Firebase', 'Node.js'],
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
        githubUrl: 'https://github.com/DINESHSURRYA',
        liveUrl: '',
    },
    studenthub: {
        id: 'studenthub',
        title: 'StudentHub',
        tag: 'Collaboration',
        desc: 'Centralized event and peer collaboration platform for students.',
        tech: ['Next.js', 'Tailwind', 'Supabase'],
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
        githubUrl: 'https://github.com/DINESHSURRYA',
        liveUrl: '',
    },
    scraper: {
        id: 'scraper',
        title: 'Website Scraper',
        tag: 'Data Extraction',
        desc: 'Automated data extraction tool with structured output.',
        tech: ['Python', 'Selenium', 'BeautifulSoup'],
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
        githubUrl: 'https://github.com/DINESHSURRYA',
        liveUrl: '',
    },
    ytcaps: {
        id: 'ytcaps',
        title: 'YouTube Timestamp',
        tag: 'Chrome Extension',
        desc: 'Browser extension to capture and manage timestamps from YouTube videos.',
        tech: ['JavaScript', 'Chrome API', 'HTML/CSS'],
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
        githubUrl: 'https://github.com/DINESHSURRYA',
        liveUrl: '',
    },
};

export const videoLibrary = [
    'https://assets.mixkit.co/videos/preview/mixkit-abstract-blue-and-purple-ink-flowing-in-water-43306-prime.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-abstract-fast-particles-background-v2-42171-prime.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-abstract-moving-lines-of-white-light-on-black-background-42139-prime.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-abstract-tunnel-composed-of-small-points-42111-prime.mp4',
];

export const imageLibrary = [
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
];

export type SectionKey = 'profile' | 'projects' | 'skills' | 'experience' | 'achievements' | 'contact';

export interface BentoTile {
    key: SectionKey;
    badge: string;
    title: string;
    desc: string;
    cssClass: string;
}

export const bentoTiles: BentoTile[] = [
    {
        key: 'profile',
        badge: 'Legacy',
        title: 'Who I Am',
        desc: "I'm a passionate Full Stack Developer and AI enthusiast building futuristic, high-impact digital experiences. I believe technology is about building meaningful experiences.",
        cssClass: 'tile-profile',
    },
    {
        key: 'projects',
        badge: 'Creations',
        title: 'Selected Works',
        desc: 'Smart Campus · DataGenius AI · RAG AI',
        cssClass: 'tile-projects',
    },
    {
        key: 'skills',
        badge: 'Arsenal',
        title: 'Tech Stack',
        desc: 'React, Node, AI, Django',
        cssClass: 'tile-skills',
    },
    {
        key: 'experience',
        badge: 'Timeline',
        title: 'The Journey',
        desc: '2022 ➔ 2026 · The Refinement Era · Karpagam Institute of Technology.',
        cssClass: 'tile-experience',
    },
    {
        key: 'contact',
        badge: 'Link',
        title: 'Synchronize',
        desc: "Let's connect and build something impactful. Available for innovative collaborations.",
        cssClass: 'tile-contact',
    },
    {
        key: 'achievements',
        badge: 'Performance',
        title: 'Achievements',
        desc: 'TCS CodeVita: Rank 985 · NPTEL Silver Elite',
        cssClass: 'tile-achievements',
    },
];

export const skillsData = [
    { category: 'Languages', items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
    { category: 'Frontend', items: ['React (Vite)', 'HTML', 'CSS', 'Tailwind', 'Bootstrap', 'Mantine'] },
    { category: 'Backend', items: ['Spring Boot', 'FastAPI', 'Node.js', 'Express', 'Django', 'Flask'] },
    { category: 'Databases', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite'] },
    { category: 'Core CS', items: ['DSA', 'REST APIs', 'Authentication', 'System Design'] },
];

export const timelineData = [
    {
        year: '2023 – 2027',
        title: 'B.E. in Electronics & Communication',
        company: 'Karpagam Institute of Technology',
        description: 'Coimbatore. CGPA: 7.9 / 10.0',
    },
    {
        year: '2026',
        title: 'The Refinement Era',
        company: 'Present',
        description: 'Polishing portfolio, Improved UI/UX.',
    },
    {
        year: '2025',
        title: 'AI & Advanced Engineering',
        company: 'Portfolio Phase',
        description: 'Integrated LLMs & production SaaS.',
    },
    {
        year: '2024',
        title: 'System Builder Phase',
        company: 'Portfolio Phase',
        description: 'Scalable applications like Mentor-Mentee Portal.',
    },
];

export const achievementsData = [
    { tag: 'TCS CodeVita', rank: 'Rank 985', desc: "Achieved a Global Rank of 985 in Season 12 of the world's largest coding contest." },
    { tag: 'NPTEL', rank: 'Silver Elite', desc: 'DSA using Java (Silver Elite) and Industry 4.0 certification.' },
    { tag: 'LeetCode', rank: '365 Days Streak', desc: '2025 Annual Badge recipient with a year-long consistent coding streak.' },
];

export const guidancePhrases = [
    'The Koi awaits your arrival',
    'Move closer to unveil the mystery',
    'A dual nature resides within',
    'Click the core to begin your journey',
    'Curiosity is your greatest guide',
];
