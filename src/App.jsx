import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Showreel from './components/Showreel';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Why from './components/Why';
import Process from './components/Process';
import Industries from './components/Industries';
import CreativePromise from './components/Promise';
import Enquiry from './components/Enquiry';
import Footer from './components/Footer';
import Divider from './components/Divider';
import { initSmoothScroll, scrollToId } from './lib/scroll';

const VideoModal = lazy(() => import('./components/VideoModal'));

export default function App() {
  const [ready, setReady] = useState(false);
  const [video, setVideo] = useState(null);
  const onReady = useCallback(() => setReady(true), []);
  const closeVideo = useCallback(() => setVideo(null), []);

  useEffect(() => initSmoothScroll(), []);

  // Honour a #hash in the URL once the intro has finished.
  useEffect(() => {
    if (!ready || !location.hash) return;
    const id = location.hash.slice(1);
    const t = setTimeout(() => scrollToId(id), 300);
    return () => clearTimeout(t);
  }, [ready]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); scrollToId('about'); }}>Skip to content</a>
      <Loader onDone={onReady} />
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <Nav ready={ready} />
      <main id="main">
        <Hero ready={ready} />
        <Showreel onPlay={setVideo} />
        <Divider code="00:01:12:08" />
        <About />
        <Services />
        <Portfolio onPlay={setVideo} />
        <Divider code="00:03:47:16" />
        <Why />
        <Process />
        <Industries />
        <CreativePromise />
        <Enquiry />
      </main>
      <Footer />
      <Suspense fallback={null}>
        {video && <VideoModal item={video} onClose={closeVideo} />}
      </Suspense>
    </MotionConfig>
  );
}
