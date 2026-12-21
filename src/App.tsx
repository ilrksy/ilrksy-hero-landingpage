import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const displayFont = { fontFamily: "'Instrument Serif', serif" };

function App() {
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [immersive, setImmersive] = useState(false);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (preference.matches) film.current?.pause();
      else film.current?.play().catch(() => setPlaying(false));
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setImmersive(false);
    };
    sync();
    preference.addEventListener("change", sync);
    window.addEventListener("keydown", escape);
    return () => {
      preference.removeEventListener("change", sync);
      window.removeEventListener("keydown", escape);
    };
  }, []);

  function toggleFilm() {
    const video = film.current;
    if (!video) return;
    if (!video.paused) return video.pause();
    if (unavailable) {
      setUnavailable(false);
      video.load();
    }
    video.play().catch(() => setUnavailable(true));
  }
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* Fullscreen looping background video */}
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover"
        ref={film}
        aria-hidden="true"
        onPlaying={() => {setPlaying(true); setUnavailable(false)}}
        onPause={() => setPlaying(false)}
        onError={() => setUnavailable(true)}
        loop
        muted
        playsInline
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
      />

      <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/55 transition-opacity motion-reduce:transition-none ${immersive ? "opacity-0" : ""}`} />
      <nav aria-label="Film controls" className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
        <div className="text-3xl tracking-tight" style={displayFont}>
          Velorah<sup className="text-xs">®</sup>
        </div>
        <Button onClick={toggleFilm} className="min-h-11 rounded-full bg-black/40 px-5 py-2 text-sm">
          {unavailable ? "Retry video" : playing ? "Pause video" : "Play video"}
        </Button>
      </nav>
      <main className="hero-copy relative z-10 flex min-h-[70svh] flex-col items-center justify-center px-6 py-20 text-center">
        {unavailable && <p role="status" className="mb-6">The film couldn’t load. Check your connection and retry.</p>}
        <div hidden={immersive}>
        <h1
          className="max-w-7xl text-5xl font-normal leading-[0.95] tracking-[-2.46px] text-foreground animate-fade-rise sm:text-7xl md:text-8xl"
          style={displayFont}
        >
          Where <em className="not-italic text-muted-foreground">dreams</em>{" "}
          rise <em className="not-italic text-muted-foreground">through the silence.</em>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground animate-fade-rise-delay sm:text-lg">
          We're designing tools for deep thinkers, bold creators, and quiet
          rebels. Amid the chaos, we build digital spaces for sharp focus and
          inspired work.
        </p>

        </div>
        <Button aria-pressed={immersive} onClick={() => setImmersive(!immersive)}
          className={immersive ? "fixed bottom-8 left-1/2 -translate-x-1/2 bg-black/50 px-8 py-4" : "mt-12 animate-fade-rise-delay-2 rounded-full px-12 py-4 text-base"}>
          {immersive ? "Back to studio" : "View full scene"}
        </Button>
      </main>
    </div>
  );
}

export default App;
