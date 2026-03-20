import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { CoreOrbPage } from './components/pages/CoreOrbPage';
import { DualOrbPage } from './components/pages/DualOrbPage';
import { DialogSystem } from './components/pages/DialogSystem';
import { ExploreHub } from './components/pages/ExploreHub';
import { ModulePage } from './components/pages/ModulePage'; // Unified component
import { SnowCanvas } from './components/canvas/SnowCanvas';
import { AudioToggle } from './components/ui/AudioToggle';
import { GuidanceBar } from './components/ui/GuidanceBar';
import { useCursor } from './hooks/useCursor';
import { useEffect } from 'react';
import { KiteIndicator } from './components/ui/KiteIndicator';

function App() {
  const location = useLocation();
  const { cursorRef, refreshHoverTargets } = useCursor();

  useEffect(() => {
    refreshHoverTargets();
  }, [location, refreshHoverTargets]);

  // Determine if it's a module page to show watermark differently or not
  const isModule = location.pathname.startsWith('/module');

  return (
    <div className="relative w-screen min-h-screen bg-[#020617] overflow-x-hidden">
      {/* Global Interactive Navigator */}
      <KiteIndicator />

      {/* Global Canvas Layers */}
      <SnowCanvas />
      
      {/* Shared UI Elements */}
      <AudioToggle />
      <GuidanceBar visible={location.pathname === '/'} />

      {/* Global Watermark */}
      <div className={`bg-watermark pointer-events-none transition-opacity duration-1000 ${isModule ? 'opacity-[0.01]' : 'opacity-[0.02]'}`}>
        DS_66
      </div>

      {/* Custom Cursor */}
      <div ref={cursorRef} id="ds-cursor">
        <div className="sharp-point" />
        <div className="ds-text">DS</div>
      </div>

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<CoreOrbPage />} />
          <Route path="/binary" element={<DualOrbPage />} />
          <Route path="/dialog/:orbType" element={<DialogSystem />} />
          <Route path="/hub" element={<ExploreHub />} />
          <Route path="/module/:id" element={<ModulePage />} />
        </Routes>
      </AnimatePresence>

      {/* Large faint background DS_66 ghost text */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="text-[25vw] font-black text-white/[0.02] tracking-[-0.05em] select-none leading-none">
          DS_66
        </div>
      </div>
    </div>
  );
}

export default App;
