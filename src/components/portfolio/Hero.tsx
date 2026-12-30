import { useEffect, useState, type PointerEvent } from "react";

export function Hero() {
  const [spotlight, setSpotlight] = useState<{ x: number; y: number } | null>(null);
  const [flickeringLetters, setFlickeringLetters] = useState<number[]>([]);

  useEffect(() => {
    let nextTimer = 0;
    let clearTimer = 0;
    let cancelled = false;
    const flickerRandomLetters = () => {
      if (cancelled) return;
      const count = 1 + Math.floor(Math.random() * 4);
      const picked = new Set<number>();
      while (picked.size < count) picked.add(Math.floor(Math.random() * 13));
      setFlickeringLetters([...picked]);
      clearTimer = window.setTimeout(() => setFlickeringLetters([]), 110 + Math.random() * 170);
      nextTimer = window.setTimeout(flickerRandomLetters, 280 + Math.random() * 1250);
    };
    nextTimer = window.setTimeout(flickerRandomLetters, 500);
    return () => { cancelled = true; window.clearTimeout(nextTimer); window.clearTimeout(clearTimer); };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setSpotlight({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
  };

  return (
    <section
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpotlight(null)}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#0a0a0a] px-5 pb-20 pt-28 text-white sm:px-8 sm:py-24"
    >
      <style>{`@keyframes hero-letter-flicker { 0%, 100% { opacity: 1; filter: brightness(1); } 35% { opacity: 0.58; filter: brightness(0.72); } 65% { opacity: 1; filter: brightness(1.18); } } .hero-letter-flicker { animation: hero-letter-flicker 220ms ease-in-out; } @media (prefers-reduced-motion: reduce) { .hero-letter-flicker { animation: none; } }`}</style>
      <div className="mx-auto grid w-full max-w-[90rem] min-w-0 grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <h1 className="relative z-20 translate-y-0 font-[Anton_SC] text-left text-[clamp(3rem,14vw,10.5rem)] leading-[0.88] tracking-tight text-white sm:-translate-y-[192px] sm:text-[clamp(4.5rem,12vw,10.5rem)]">
          <span className="sr-only">Avinash Tiwari</span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.12em] text-[#ff1f1f] drop-shadow-[0_0_14px_rgba(255,31,31,0.48)] drop-shadow-[0_0_28px_rgba(255,31,31,0.22)]">
            {"Avinash".split("").map((letter, index) => <span key={`a-${index}`} className={`inline-block ${flickeringLetters.includes(index) ? "hero-letter-flicker" : ""}`}>{letter}</span>)}
          </span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.12em] text-[#ff1f1f] drop-shadow-[0_0_14px_rgba(255,31,31,0.48)] drop-shadow-[0_0_28px_rgba(255,31,31,0.22)]">
            {"Tiwari".split("").map((letter, index) => <span key={`t-${index}`} className={`inline-block ${flickeringLetters.includes(index + 7) ? "hero-letter-flicker" : ""}`}>{letter}</span>)}
          </span>
        </h1>

        <div className="relative z-0 flex w-full min-w-0 max-w-none flex-col gap-7 break-words text-left text-[clamp(1rem,4vw,1.8rem)] leading-[1.5] text-white sm:gap-10 sm:text-[clamp(1.25rem,2.1vw,1.8rem)]">
          <p>
            <span className="block ml-0">Hey, I’m Avinash, a final-year B.Tech student</span>
            <span className="block ml-10 sm:ml-16">specializing in Computer Science and AI/ML.</span>
            <span className="block ml-3 sm:ml-5">I enjoy problem-solving, working with data</span>
            <span className="block ml-16 sm:ml-24">structures and algorithms, and turning ideas</span>
            <span className="block ml-6 sm:ml-10">into practical, polished applications that are ready to use.</span>
          </p>
          <p>
            <span className="block ml-14 sm:ml-20">My interests lie at the intersection of</span>
            <span className="block ml-0">software development and artificial intelligence,</span>
            <span className="block ml-20 sm:ml-28">where I explore how intelligent systems can make</span>
            <span className="block ml-5 sm:ml-8">applications more useful, efficient, and intuitive.</span>
            <span className="block ml-16 sm:ml-24">I like understanding how things work under the hood</span>
            <span className="block ml-3 sm:ml-5">and experimenting with new technologies.</span>
          </p>
          <p>
            <span className="block ml-4 sm:ml-6">For me, a project should be more than functional:</span>
            <span className="block ml-20 sm:ml-28">it should deliver a thoughtful user experience.</span>
            <span className="block ml-0">I’m always learning, building, and looking for</span>
            <span className="block ml-12 sm:ml-18">better ways to solve problems.</span>
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: spotlight
            ? `radial-gradient(circle 250px at ${spotlight.x}px ${spotlight.y}px, rgba(245,197,66,0.16) 0%, rgba(245,197,66,0.08) 34%, transparent 58%, rgba(10,10,10,0.55) 72%, #0a0a0a 100%)`
            : "#0a0a0a",
        }}
      />

      <p className="pointer-events-none absolute bottom-7 right-7 z-20 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 sm:block">
        Move your cursor to reveal
      </p>
    </section>
  );
}
