import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { StudioChatbot } from './components/StudioChatbot';
import { VirtualBrochureModal } from './components/VirtualBrochureModal';
import { WhiteSpaceLoader } from './components/WhiteSpaceLoader';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';

gsap.registerPlugin(ScrollTrigger);

function AppShell() {
  const location = useLocation();
  const [loaderDone, setLoaderDone] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scrolling via Lenis synced to GSAP ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis background smooth scrolling while the Virtual Brochure overlay is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (brochureOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [brochureOpen]);

  // Scroll to top & refresh ScrollTrigger on route navigation after AnimatePresence transition settles
  useEffect(() => {
    window.scrollTo(0, 0);
    const id1 = window.setTimeout(() => ScrollTrigger.refresh(true), 320);
    const id2 = window.setTimeout(() => ScrollTrigger.refresh(true), 650);
    return () => {
      window.clearTimeout(id1);
      window.clearTimeout(id2);
    };
  }, [location.pathname]);

  return (
    <>
      {!loaderDone && <WhiteSpaceLoader onComplete={() => setLoaderDone(true)} />}
      <CustomCursor />
      <Navbar
        brochureOpen={brochureOpen}
        onOpenBrochure={() => setBrochureOpen(true)}
      />

      <main id="main-content">
        <AnimatePresence mode="wait" onExitComplete={() => ScrollTrigger.refresh(true)}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => ScrollTrigger.refresh(true)}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage ready={loaderDone} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/About" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/service" element={<ServicesPage />} />
              <Route path="/Service" element={<ServicesPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/project/:categoryID" element={<ProjectsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/ContactUS" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <StudioChatbot />
      <VirtualBrochureModal open={brochureOpen} onClose={() => setBrochureOpen(false)} />
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
