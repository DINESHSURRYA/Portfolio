export interface BookPage {
    path: string;
    label: string;
    chapter: string;
}

export const BOOK_PAGES: BookPage[] = [
    { path: '/', label: 'DS_66 Core', chapter: '01' },
    { path: '/binary', label: 'Dual Orbs', chapter: '02' },
    { path: '/hub', label: 'Explore Hub', chapter: '03' },
    { path: '/module/1', label: 'Who I Am', chapter: '04' },
    { path: '/module/2', label: 'Selected Works', chapter: '05' },
    { path: '/module/3', label: 'Tech Stack', chapter: '06' },
    { path: '/module/4', label: 'The Journey', chapter: '07' },
    { path: '/module/5', label: 'Synchronize', chapter: '08' },
    { path: '/module/6', label: 'Achievements', chapter: '09' },
    { path: '/kite', label: 'Flight Mode', chapter: '10' },
];

export const bookPageVariants = {
    initial: (dir: number) => ({
        opacity: 0,
        rotateY: dir > 0 ? 18 : -18,
        x: dir > 0 ? 70 : -70,
        scale: 0.97,
    }),
    animate: {
        opacity: 1,
        rotateY: 0,
        x: 0,
        scale: 1,
    },
    exit: (dir: number) => ({
        opacity: 0,
        rotateY: dir > 0 ? -18 : 18,
        x: dir > 0 ? -70 : 70,
        scale: 0.97,
    }),
};

export function requestFullscreenSafe() {
    if (document.fullscreenElement) return;
    const docEl = document.documentElement as HTMLElement & {
        webkitRequestFullscreen?: () => Promise<void> | void;
    };
    try {
        if (docEl.requestFullscreen) {
            docEl.requestFullscreen().catch(() => {});
        } else if (docEl.webkitRequestFullscreen) {
            docEl.webkitRequestFullscreen();
        }
    } catch {
        // Ignore if disallowed by browser policy
    }
}

export function toggleFullscreenSafe() {
    if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
    } else {
        requestFullscreenSafe();
    }
}

export function getBookNavState(pathname: string) {
    const idx = BOOK_PAGES.findIndex((p) => p.path === pathname);
    const activeIndex = idx === -1 ? 0 : idx;
    const prevPage = activeIndex > 0 ? BOOK_PAGES[activeIndex - 1] : null;
    const nextPage =
        activeIndex < BOOK_PAGES.length - 1 ? BOOK_PAGES[activeIndex + 1] : BOOK_PAGES[0];
    const currentPage = BOOK_PAGES[activeIndex];
    const isLastPage = activeIndex === BOOK_PAGES.length - 1;

    return { activeIndex, prevPage, nextPage, currentPage, isLastPage };
}
