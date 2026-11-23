import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { SnowCanvas } from './components/canvas/SnowCanvas';
import { AudioToggle } from './components/ui/AudioToggle';
import { AudioPromptModal } from './components/ui/AudioPromptModal';
import { BookNavigation } from './components/ui/BookNavigation';
import { CommandPalette } from './components/ui/CommandPalette';
import { GuidanceBar } from './components/ui/GuidanceBar';
import { useCursor } from './hooks/useCursor';
import { KiteScrollbar3D } from './components/ui/KiteScrollbar3D';
import { bookPageVariants } from './logic/bookNavigation';
import { playClickSound } from './logic/audioEngine';

// Lazy-loaded route pages for faster initial mobile & desktop load
const CoreOrbPage = lazy(() =>
  import('./components/pages/CoreOrbPage').then((m) => ({ default: m.CoreOrbPage }))
);
const DualOrbPage = lazy(() =>
  import('./components/pages/DualOrbPage').then((m) => ({ default: m.DualOrbPage }))
);
const DialogSystem = lazy(() =>
  import('./components/pages/DialogSystem').then((m) => ({ default: m.DialogSystem }))
);
const ExploreHub = lazy(() =>
  import('./components/pages/ExploreHub').then((m) => ({ default: m.ExploreHub }))
);
const ModulePage = lazy(() =>
  import('./components/pages/ModulePage').then((m) => ({ default: m.ModulePage }))
);
const SkyPage = lazy(() =>
  import('./components/pages/SkyPage').then((m) => ({ default: m.SkyPage }))
);

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cursorRef, refreshHoverTargets } = useCursor();
  const [bookDirection, setBookDirection] = useState<1 | -1>(1);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const handleTurnPage = useCallback(
    (direction: 1 | -1, targetPath: string) => {
      setBookDirection(direction);
      navigate(targetPath);
    },
    [navigate]
  );

  useEffect(() => {
    refreshHoverTargets();
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [location, refreshHoverTargets]);

  // Global subtle click SFX for any button or link without its own specialized sound
  useEffect(() => {
    const onGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button');
      if (!interactive) return;
      if (
        interactive.id === 'audioToggle' ||
        interactive.classList.contains('book-nav-btn') ||
        interactive.classList.contains('book-side-arrow') ||
        interactive.classList.contains('book-kbd') ||
        interactive.closest('.audio-modal-card')
      ) {
        return;
      }
      playClickSound();
    };
    document.addEventListener('click', onGlobalClick, true);
    return () => document.removeEventListener('click', onGlobalClick, true);
  }, []);

  const isModule = location.pathname.startsWith('/module');

  return (
    <div className="relative w-full min-h-screen bg-[#050b1d] overflow-x-clip">
      {/* Global Interactive Navigator */}
      <KiteScrollbar3D />

      {/* Global Canvas Layers */}
      <SnowCanvas />

      {/* Shared UI Elements */}
      <BookNavigation
        onTurnPage={handleTurnPage}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />
      <CommandPalette
        isOpen={paletteOpen}
        onOpenChange={setPaletteOpen}
        onTurnPage={handleTurnPage}
      />
      <AudioToggle />
      <AudioPromptModal />
      <GuidanceBar onTurnPage={handleTurnPage} />

      {/* Global Watermark */}
      <div
        className={`bg-watermark pointer-events-none transition-opacity duration-1000 ${
          isModule ? 'opacity-[0.01]' : 'opacity-[0.02]'
        }`}
      >
        DS_66
      </div>

      {/* Custom Multi-Type DS Cursor (Arrow, Pointing Index Hand, I-Beam, Grab) */}
      <div ref={cursorRef} id="ds-cursor" data-cursor-type="default">
        {/* Default Sharp Pointer Arrow (tip at 0,0) */}
        <svg
          className="cursor-icon cursor-icon--default"
          width="22"
          height="24"
          viewBox="0 0 22 24"
          fill="none"
        >
          <path
            d="M1 1L1 20L6.2 14.8L10.2 22.4L13.1 21L9.1 13.4L16.5 13.4L1 1Z"
            fill="#ffffff"
            stroke="#050b1d"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>

        {/* Pointing Index Finger Hand (fingertip aligned at 0,0) */}
        <svg
          className="cursor-icon cursor-icon--pointer"
          width="24"
          height="26"
          viewBox="0 0 24 26"
          fill="none"
        >
          <path
            d="M8.5 1.5C7.4 1.5 6.5 2.4 6.5 3.5V12.2L4.9 10.7C4.0 9.9 2.6 10.0 1.9 10.9C1.2 11.8 1.3 13.0 2.1 13.8L7.4 19.6C8.5 20.8 10.0 21.5 11.6 21.5H15.2C18.4 21.5 20.8 19.0 20.8 15.8V11.2C20.8 10.1 19.9 9.2 18.8 9.2C18.2 9.2 17.7 9.5 17.3 9.9C17.1 9.0 16.3 8.3 15.3 8.3C14.7 8.3 14.1 8.6 13.7 9.1C13.5 8.1 12.6 7.4 11.6 7.4C11.1 7.4 10.7 7.6 10.4 7.8V3.5C10.4 2.4 9.5 1.5 8.5 1.5Z"
            fill="#ffffff"
            stroke="#050b1d"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>

        {/* Text Selection I-Beam */}
        <svg
          className="cursor-icon cursor-icon--text"
          width="16"
          height="22"
          viewBox="0 0 16 22"
          fill="none"
        >
          <path
            d="M4 2H12M4 20H12M8 2V20"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        {/* Grab Open Hand */}
        <svg
          className="cursor-icon cursor-icon--grab"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M7 11V6.5C7 5.7 7.7 5 8.5 5C9.3 5 10 5.7 10 6.5V10M10 10V5.5C10 4.7 10.7 4 11.5 4C12.3 4 13 4.7 13 5.5V10M13 10V6.5C13 5.7 13.7 5 14.5 5C15.3 5 16 5.7 16 6.5V11M16 11V8.5C16 7.7 16.7 7 17.5 7C18.3 7 19 7.7 19 8.5V14.5C19 18 16.5 20.5 13 20.5H11C8.2 20.5 6.3 18.8 5.2 16.4L3.5 12.8C3.1 12 3.5 11 4.3 10.6C5.1 10.2 6.1 10.6 6.5 11.4L7 12.5"
            fill="#ffffff"
            stroke="#050b1d"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Grabbing Closed Hand */}
        <svg
          className="cursor-icon cursor-icon--grabbing"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M7 12V9.5C7 8.7 7.7 8 8.5 8C9.3 8 10 8.7 10 9.5V11M10 11V8.5C10 7.7 10.7 7 11.5 7C12.3 7 13 7.7 13 8.5V11M13 11V9C13 8.2 13.7 7.5 14.5 7.5C15.3 7.5 16 8.2 16 9V11.5M16 11.5V10C16 9.2 16.7 8.5 17.5 8.5C18.3 8.5 19 9.2 19 10V15C19 18.2 16.5 20.5 13.2 20.5H11C8.4 20.5 6.4 18.8 5.5 16.4L4.4 13.6C4.1 12.8 4.5 11.9 5.3 11.6C6.1 11.3 7 11.7 7.3 12.5"
            fill="#ffffff"
            stroke="#050b1d"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="ds-text">DS</div>
      </div>

      {/* Book-Style 3D Page-Turn Transitions (perspective isolated here so position:fixed never breaks) */}
      <div style={{ perspective: '1800px' }}>
      <AnimatePresence
        mode="wait"
        custom={bookDirection}
        onExitComplete={() => {
          window.scrollTo(0, 0);
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        }}
      >
        <motion.div
          key={location.pathname}
          custom={bookDirection}
          variants={bookPageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transformOrigin: bookDirection > 0 ? 'left center' : 'right center',
            transformStyle: 'preserve-3d',
          }}
        >
          <Suspense
            fallback={
              <div className="min-h-screen w-full flex items-center justify-center bg-[#050b1d]">
                <div className="w-8 h-8 rounded-full border-2 border-cyan-400/30 border-t-cyan-300 animate-spin" />
              </div>
            }
          >
            <Routes location={location}>
              <Route path="/" element={<CoreOrbPage />} />
              <Route path="/binary" element={<DualOrbPage />} />
              <Route path="/dialog/:orbType" element={<DialogSystem />} />
              <Route path="/hub" element={<ExploreHub />} />
              <Route path="/module/:id" element={<ModulePage />} />
              <Route path="/kite" element={<SkyPage />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
      </div>

      {/* Large faint background DS_66 ghost text */}
      <div className="ghost-watermark">DS_66</div>
    </div>
  );
}

export default App;
