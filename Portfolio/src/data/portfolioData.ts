// Centralized portfolio content — synced with DINESHSURRYA GitHub & Resume.pdf

export interface ProjectScreenshot {
    label: string;
    src: string;
}

export interface ProjectData {
    id: string;
    title: string;
    tag: string;
    impact: string;
    desc: string;
    tech: string[];
    image: string;
    githubUrl: string;
    liveUrl: string;
    demoUrl?: string;
    youtubeId?: string;
    demoRotateDeg?: number;
    demoStartSec?: number;
    screenshots?: ProjectScreenshot[];
}

export interface SocialProfile {
    id: string;
    label: string;
    handle: string;
    url: string;
    accent: string;
}

export interface CertificateData {
    title: string;
    issuer: string;
    badge: string;
    url: string;
}

export const RESUME_URL = '/assets/Resume.pdf';
export const CONTACT_EMAIL = 'dineshsurrya66@gmail.com';
export const GITHUB_REPOS_URL = 'https://github.com/DINESHSURRYA?tab=repositories';
export const CERTIFICATES_REPO_URL =
    'https://github.com/DINESHSURRYA/Ceritificates/tree/main/All%20Certificates';

export const SOCIAL_PROFILES: SocialProfile[] = [
    {
        id: 'github',
        label: 'GitHub',
        handle: '@DINESHSURRYA',
        url: 'https://github.com/DINESHSURRYA',
        accent: '#e2e8f0',
    },
    {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'dinesh-surrya',
        url: 'https://www.linkedin.com/in/dinesh-surrya-a5a67a2ba',
        accent: '#38bdf8',
    },
    {
        id: 'leetcode',
        label: 'LeetCode',
        handle: '700+ Solved',
        url: 'https://leetcode.com/u/ZyTkW0JhQV/',
        accent: '#fbbf24',
    },
    {
        id: 'codeforces',
        label: 'Codeforces',
        handle: 'Dinesh_Surrya',
        url: 'https://codeforces.com/profile/Dinesh_Surrya',
        accent: '#60a5fa',
    },
    {
        id: 'gfg',
        label: 'GeeksforGeeks',
        handle: 'dineshsurrya66',
        url: 'https://www.geeksforgeeks.org/profile/dineshsurrya66',
        accent: '#4ade80',
    },
    {
        id: 'codechef',
        label: 'CodeChef',
        handle: 'dineshsurrya66',
        url: 'https://www.codechef.com/users/dineshsurrya66',
        accent: '#f59e0b',
    },
    {
        id: 'chess',
        label: 'Chess.com',
        handle: 'dinesh_surrya_66',
        url: 'https://www.chess.com/member/dinesh_surrya_66',
        accent: '#a3e635',
    },
];

export const projectsData: Record<string, ProjectData> = {
    vetridqx: {
        id: 'vetridqx',
        title: 'VETRI-DQX',
        tag: 'AI Data Quality Xpert Agent',
        impact: '40% less record duplication · ML quality scoring',
        desc: 'AI Data Quality Xpert Copilot engineered to clean, validate, deduplicate, and standardize B2B datasets with ML-driven scoring.',
        tech: ['Python', 'FastAPI', 'JavaScript', 'Scikit-learn', 'React'],
        image: '/assets/vetridqx/cover.jpg',
        githubUrl: 'https://github.com/DINESHSURRYA/VETRI-DQX',
        liveUrl: '',
    },
    smartcampus: {
        id: 'smartcampus',
        title: 'Smart Campus',
        tag: 'Academic Management System',
        impact: '2,000+ active users · Spring Security RBAC & JWT',
        desc: 'Centralized platform serving 2000+ users for timetables, course mapping, attendance, and placements with JWT & Spring Security RBAC.',
        tech: ['Java 17', 'Spring Boot', 'React 19', 'MySQL', 'JWT'],
        image: '/assets/smartcampus/cover.jpg',
        githubUrl: 'https://github.com/DINESHSURRYA/Smart-Campus',
        liveUrl: '',
    },
    ecocart: {
        id: 'ecocart',
        title: 'EcoCart',
        tag: 'TypeScript E-Commerce Platform',
        impact: 'Eco storefront · Dark/Light mode · Cart & sustainability tracker',
        desc: 'TypeScript-based sustainable e-commerce platform featuring eco-friendly product catalogs, dark/light themes, real-time cart & auth flows, and waste-reduction impact tracking.',
        tech: ['TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
        image: '/assets/ecocart/cover.jpg',
        githubUrl: 'https://github.com/DINESHSURRYA/-EcoCart-TypeScript-Based-E-commerce-Platform',
        liveUrl: '',
        demoUrl: 'https://youtube.com/shorts/NnTPH6SfzrE?feature=shared',
        youtubeId: 'NnTPH6SfzrE',
        demoRotateDeg: -90,
        screenshots: [
            { label: 'Eco Products', src: '/assets/ecocart/screen-products.jpg' },
            { label: 'About & Mission', src: '/assets/ecocart/screen-about.jpg' },
            { label: 'Values & Impact', src: '/assets/ecocart/screen-values.jpg' },
            { label: 'Botanical Contact', src: '/assets/ecocart/screen-contact.jpg' },
        ],
    },
    todoproject: {
        id: 'todoproject',
        title: 'DS Todos',
        tag: 'Cyberpunk Task Manager · Django & PostgreSQL',
        impact: 'Django + PostgreSQL CRUD · Futuristic neon HUD',
        desc: 'Futuristic cyberpunk task management web app built with Django and PostgreSQL, featuring real-time CRUD task workflows, neon glassmorphic modals, and responsive UI.',
        tech: ['Python', 'Django', 'PostgreSQL', 'JavaScript', 'HTML/CSS'],
        image: '/assets/todo/cover-card.jpg',
        githubUrl: 'https://github.com/DINESHSURRYA?tab=repositories',
        liveUrl: '',
        demoUrl: 'https://youtu.be/E3hZEZenDCM?si=yWpxbEZkD9ZlRs4m',
        youtubeId: 'E3hZEZenDCM',
        demoStartSec: 12,
        screenshots: [
            { label: 'Edit Task Modal', src: '/assets/todo/screen-edit.jpg' },
            { label: 'Cyberpunk Dashboard', src: '/assets/todo/screen-dashboard.jpg' },
        ],
    },
    codingextension: {
        id: 'codingextension',
        title: 'Coding Problems Extension',
        tag: 'Extension · DSA Companion',
        impact: 'Powers 700+ solved DSA problems & daily streak',
        desc: 'Competitive programming & DSA coding problems collection and workflow companion for structured problem-solving practice.',
        tech: ['C++', 'JavaScript', 'Chrome API', 'DSA'],
        image: '/assets/codingextension/cover.jpg',
        githubUrl: 'https://github.com/DINESHSURRYA/Coding_Problems',
        liveUrl: '',
    },
    ytcaps: {
        id: 'ytcaps',
        title: 'YouTube Timestamp',
        tag: 'Extension · Chrome Manifest V3',
        impact: 'Manifest V3 · Instant 1-click video jump markers',
        desc: 'Manifest V3 Chrome extension for capturing, bookmarking, and jumping directly to saved video timestamps on long YouTube tutorials and playlists.',
        tech: ['JavaScript', 'Chrome API', 'Manifest V3', 'HTML/CSS'],
        image: '/assets/ytcaps/cover-card.jpg',
        githubUrl: 'https://github.com/DINESHSURRYA?tab=repositories',
        liveUrl: '',
        demoUrl: 'https://youtu.be/X3guzjgAxW8?si=oLqDlVc4g428Vjbv',
        youtubeId: 'X3guzjgAxW8',
        demoStartSec: 12,
        screenshots: [
            { label: 'Chapter Timeline Markers', src: '/assets/ytcaps/screen-timeline.jpg' },
            { label: '1-Click Timestamp Jump', src: '/assets/ytcaps/screen-jump.jpg' },
        ],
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
        desc: 'Dinesh Surrya G — Full-Stack Engineer specializing in Java 17, Spring Boot, React 19, and AI systems. Global Rank 985 in TCS CodeVita & 700+ LeetCode problems solved.',
        cssClass: 'tile-profile',
    },
    {
        key: 'projects',
        badge: 'Creations',
        title: 'Selected Works',
        desc: 'VETRI-DQX · Smart Campus · EcoCart · Todo · Chrome Extensions',
        cssClass: 'tile-projects',
    },
    {
        key: 'skills',
        badge: 'Arsenal',
        title: 'Tech Stack',
        desc: 'Java 17, Spring Boot, React 19, TypeScript, Python, AI/ML',
        cssClass: 'tile-skills',
    },
    {
        key: 'experience',
        badge: 'Timeline',
        title: 'The Journey',
        desc: '2023 ➔ 2027 · B.E. ECE · Karpagam Institute of Technology (CGPA 7.9).',
        cssClass: 'tile-experience',
    },
    {
        key: 'contact',
        badge: 'Link',
        title: 'Synchronize',
        desc: "Let's connect, explore my Resume CV, and build something impactful together.",
        cssClass: 'tile-contact',
    },
    {
        key: 'achievements',
        badge: 'Credentials',
        title: 'Certificates & Achievements',
        desc: 'TCS CodeVita Rank 985 · Walmart Sparkathon · AWS · NPTEL · Novitech AI/ML',
        cssClass: 'tile-achievements',
    },
];

export const skillsData = [
    { category: 'Languages', items: ['C++', 'Java 17+', 'Python 3.x', 'JavaScript', 'TypeScript', 'SQL', 'C'] },
    { category: 'Backend', items: ['Spring Boot 3.2+', 'FastAPI', 'Node.js', 'Express', 'Django', 'Spring Security', 'JWT', 'OAuth 2.0'] },
    { category: 'Frontend', items: ['React 19+', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Bootstrap 5', 'Mantine', 'Chakra UI'] },
    { category: 'Databases', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Supabase', 'ChromaDB', 'Railway'] },
    { category: 'AI / ML', items: ['Generative AI', 'LLM Integration (Gemini Pro, LLaMA)', 'Scikit-learn', 'Vector Databases'] },
    { category: 'Core CS', items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'OS', 'Computer Networks'] },
];

export type TimelineIconKey = 'graduation' | 'cloud' | 'brain' | 'trophy' | 'rocket';

export interface TimelineMilestone {
    year: string;
    shortYear: string;
    phase: string;
    title: string;
    company: string;
    highlight: string;
    description: string;
    tags: string[];
    accent: string;
    spotlight: string;
    iconKey: TimelineIconKey;
    isCurrent?: boolean;
}

export const timelineData: TimelineMilestone[] = [
    {
        year: '2023 – 2027',
        shortYear: '2023–27',
        phase: 'PHASE 01 · FOUNDATION',
        title: 'B.E. in Electronics & Communication Engineering',
        company: 'Karpagam Institute of Technology, Coimbatore',
        highlight: 'CGPA 7.9 / 10.0 · Core CS & Full-Stack Engineering',
        description:
            'CGPA: 7.9 / 10.0 · Building strong foundations in Data Structures & Algorithms, OOP, DBMS, OS, Computer Networks, and Full-Stack Engineering.',
        tags: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks', 'ECE'],
        accent: '#34d399',
        spotlight: 'rgba(52, 211, 153, 0.24)',
        iconKey: 'graduation',
    },
    {
        year: 'Nov 2024',
        shortYear: "Nov '24",
        phase: 'PHASE 02 · CLOUD & SYSTEMS',
        title: 'AWS Cloud Computing & Full-Stack System Builds',
        company: 'AWS Certified Training (Nov 17, 2024) · NPTEL Silver Elite',
        highlight: '2,000+ Active Users · Smart Campus & NPTEL Silver Elite',
        description:
            'Completed AWS Cloud Computing training and NPTEL certifications (DSA using Java — Silver Elite & Industry 4.0) while building Smart Campus (2,000+ users with Java 17, Spring Boot, React 19 & JWT RBAC), EcoCart, Student-Hub, and the YouTube Timestamp Chrome Extension.',
        tags: ['AWS Cloud', 'Java 17', 'Spring Boot', 'React 19', 'JWT RBAC'],
        accent: '#38bdf8',
        spotlight: 'rgba(56, 189, 248, 0.24)',
        iconKey: 'cloud',
    },
    {
        year: 'Nov 2024 – Feb 2025',
        shortYear: '2024–25',
        phase: 'PHASE 03 · AI ENGINEERING',
        title: 'Artificial Intelligence & MongoDB Engineering',
        company: 'Novitech (Nov 2024 – Feb 2025) · ICT Learnathon (Jan 06, 2025)',
        highlight: 'RAG-AI LLaMA 3.3 · Gemini Pro & Whisper Systems',
        description:
            'Completed Novitech Artificial Intelligence training and ICT Learnathon MongoDB & Document Model certification (Jan 06, 2025), building AI systems including RAG-AI Chatbot (Groq LLaMA 3.3 + ChromaDB) and Mentor–Mentee AI Meeting Management System (Django, Gemini Pro & Whisper).',
        tags: ['Groq LLaMA 3.3', 'ChromaDB', 'MongoDB', 'Gemini Pro', 'Whisper'],
        accent: '#c084fc',
        spotlight: 'rgba(192, 132, 252, 0.24)',
        iconKey: 'brain',
    },
    {
        year: 'Jun – Jul 2025',
        shortYear: "Mid '25",
        phase: 'PHASE 04 · ML & COMPETITIVE',
        title: 'Data Analytics, ML & Competitive Engineering',
        company: 'Novitech (Jun 12 – Jul 12, 2025) · TCS CodeVita · Walmart Sparkathon',
        highlight: 'TCS CodeVita Global #985 · 700+ LeetCode · 500+ Streak',
        description:
            'Completed Novitech Data Analytics (Jun 12 – Jul 12, 2025) and Machine Learning certifications; achieved Global Rank 985 in TCS CodeVita Season 12, Walmart Sparkathon 2025 recognition, and 700+ LeetCode problems solved with a 500+ day coding streak.',
        tags: ['CodeVita #985', 'Walmart Sparkathon', 'Machine Learning', 'Data Analytics'],
        accent: '#fbbf24',
        spotlight: 'rgba(251, 191, 36, 0.24)',
        iconKey: 'trophy',
    },
    {
        year: '2026 – Present',
        shortYear: '2026–Now',
        phase: 'PHASE 05 · CURRENT ERA',
        title: 'AI Data Quality SaaS & The Refinement Era',
        company: 'VETRI-DQX · DataGuardian AI · Full-Stack & AI Systems',
        highlight: '40% Less Duplication · VETRI-DQX & Interactive 3D Web',
        description:
            'Engineering VETRI-DQX & DataGuardian AI (AI-powered data quality SaaS with FastAPI, Scikit-learn, RapidFuzz & OpenAI API achieving 40% reduction in record duplication), Website Scraper, and interactive 3D/WebGL production portfolios.',
        tags: ['FastAPI', 'Scikit-learn', 'RapidFuzz', 'OpenAI API', 'WebGL / 3D'],
        accent: '#2dd4bf',
        spotlight: 'rgba(45, 212, 191, 0.26)',
        iconKey: 'rocket',
        isCurrent: true,
    },
];

export const achievementsData = [
    {
        tag: 'TCS CodeVita Season 12',
        rank: 'Global Rank 985',
        desc: "Achieved Global Rank 985 in Season 12 of the world's largest coding competition.",
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/TCS%20CodeVita%20Season%2012%20Certificate%20-%20dinesh_surrya.pdf',
    },
    {
        tag: 'LeetCode Mastery',
        rank: '700+ Problems · 500+ Days',
        desc: 'Solved 700+ algorithmic problems with a consistent 500+ day coding streak.',
        url: 'https://github.com/DINESHSURRYA/Coding_Problems',
    },
    {
        tag: 'Walmart Sparkathon 2025',
        rank: 'Recognized',
        desc: 'Recognized participant in Walmart Sparkathon 2025 for innovative retail engineering.',
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/DINESH_SURRYA_G_sparkathon_WM_2025.pdf',
    },
];

export const certificatesData: CertificateData[] = [
    {
        title: 'TCS CodeVita Season 12',
        issuer: 'TCS',
        badge: 'Global Rank 985',
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/TCS%20CodeVita%20Season%2012%20Certificate%20-%20dinesh_surrya.pdf',
    },
    {
        title: 'Walmart Sparkathon 2025',
        issuer: 'Walmart Global Tech',
        badge: 'Sparkathon',
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/DINESH_SURRYA_G_sparkathon_WM_2025.pdf',
    },
    {
        title: 'AWS Academy Cloud Foundations',
        issuer: 'AWS Academy',
        badge: 'Cloud Graduate',
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/AWS_Academy_Graduate___AWS_Academy_Cloud_Foundations.pdf',
    },
    {
        title: 'DSA Using Java',
        issuer: 'NPTEL',
        badge: 'Silver Elite',
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/NPTEL%20Java.jpg',
    },
    {
        title: 'Industry 4.0 & Industrial IoT',
        issuer: 'NPTEL',
        badge: 'Certified',
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/Introduction%20to%20Industry%204.0%20and%20Industrial%20Internet%20of%20Things%20[NPTEL].pdf',
    },
    {
        title: 'Artificial Intelligence',
        issuer: 'Novitech',
        badge: 'AI Track',
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/AI%20Novitech.pdf',
    },
    {
        title: 'Machine Learning',
        issuer: 'Novitech',
        badge: 'ML Track',
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/ML%20Novitech.pdf',
    },
    {
        title: 'Data Analytics',
        issuer: 'Novitech',
        badge: 'Analytics',
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/Data%20Analytics%20Novitech.pdf',
    },
    {
        title: 'MongoDB Document Model',
        issuer: 'ICT Learnathon',
        badge: 'Database',
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/MongoDB%20Document%20Model%20[ICT%20Learnathon].pdf',
    },
    {
        title: 'MERN Stack Development',
        issuer: 'Certified Training',
        badge: 'Full-Stack',
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/Mern%20Stack.pdf',
    },
    {
        title: 'Unstop HackAura',
        issuer: 'Unstop',
        badge: 'Hackathon',
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/Unstop%20HackAura.pdf',
    },
    {
        title: 'Web Development & Core Coding',
        issuer: 'Ceritificates Repo',
        badge: 'Java · Python · C++',
        url: 'https://github.com/DINESHSURRYA/Ceritificates/blob/main/All%20Certificates/Web%20Development.pdf',
    },
];

export const guidancePhrases = [
    'The core awaits your arrival',
    'Move closer to unveil the mystery',
    'A dual nature resides within',
    'Click the core to begin your journey',
    'Curiosity is your greatest guide',
];
