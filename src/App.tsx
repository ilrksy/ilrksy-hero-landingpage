import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", active: true },
  { label: "Studio", active: false },
  { label: "About", active: false },
  { label: "Journal", active: false },
  { label: "Reach Us", active: false },
];

const displayFont = { fontFamily: "'Instrument Serif', serif" };

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* Fullscreen looping background video */}
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
      />

      {/* Navigation */}
      <nav className="relative z-10 mx-auto flex max-w-7xl flex-row items-center justify-between px-8 py-6">
        <div className="text-3xl tracking-tight text-foreground" style={displayFont}>
          Velorah<sup className="text-xs">®</sup>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href="#"
              className={`text-sm transition-colors ${
                link.active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <Button className="rounded-full px-6 py-2.5 text-sm">
          Begin Journey
        </Button>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center px-6 pt-32 pb-40 py-[90px] text-center">
        <h1
          className="max-w-7xl text-5xl font-normal leading-[0.95] tracking-[-2.46px] text-foreground animate-fade-rise sm:text-7xl md:text-8xl"
          style={displayFont}
        >
          Where <em className="not-italic text-muted-foreground">dreams</em>{" "}
          rise <em className="not-italic text-muted-foreground">through the silence.</em>
        </h1>

        <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground animate-fade-rise-delay sm:text-lg">
          We're designing tools for deep thinkers, bold creators, and quiet
          rebels. Amid the chaos, we build digital spaces for sharp focus and
          inspired work.
        </p>

        <Button className="mt-12 animate-fade-rise-delay-2 rounded-full px-14 py-5 text-base">
          Begin Journey
        </Button>
      </section>
    </div>
  );
}

export default App;
