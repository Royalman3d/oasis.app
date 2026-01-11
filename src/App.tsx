import { useEffect, useState } from "react";
import Display from "./pages/Display";
import Intro from "./pages/Intro";
import { Analytics } from "@vercel/analytics/next"

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const videoSources = ['deep-sea.mp4', 'forest-view.mp4', 'shrine-view.mp4', 'waterfall.mp4', 'squid.mp4', 'shark.mp4']
  const [loadedVids, setLoadedVids] = useState(0)

  const handleMedia = () => {
    setLoadedVids(prev => prev + 1)
  }

  useEffect(() => {
    if (loadedVids >= videoSources.length) {
      const timer = setTimeout(() => {
        setShowIntro(false);
      }, 800);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 10000);
    return () => clearTimeout(timer);
  }, [loadedVids, videoSources.length]);

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-black">
      <Analytics />
      <div className={`absolute inset-0 transition-opacity duration-1000 ${showIntro ? "opacity-0" : "opacity-100"
        }`}>
        <Display onCanPlayThrough={handleMedia} />
      </div>

      <div className={`absolute inset-0 z-10 transition-all duration-1000 ${showIntro ? "opacity-100 scale-100" : "opacity-0 scale-110 pointer-events-none"
        }`}>
        <Intro />
      </div>
    </div>
  );
}

export default App;