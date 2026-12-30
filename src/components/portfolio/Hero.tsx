import { useState, type PointerEvent } from "react";

export function Hero() {
  const [spotlight, setSpotlight] = useState<{ x: number; y: number } | null>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setSpotlight({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
  };

  return (
    <section
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpotlight(null)}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#0a0a0a] px-5 py-24 text-white sm:px-8"
    >
      <div className="mx-auto grid w-full max-w-[90rem] grid-cols-1 items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <h1 className="relative z-20 -translate-y-[160px] sm:-translate-y-[192px] font-[Anton_SC] text-left text-[clamp(4.5rem,12vw,10.5rem)] leading-[0.88] tracking-tight text-white">
          <span className="sr-only">Avinash Tiwari</span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.12em]">Avinash</span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.12em]">Tiwar<a
            href="https://drive.google.com/file/d/1R9Rr9cEPdTNz8gmJvbU2wWPrsX_K0UDe/view?usp=drivesdk"
            target="_blank"
            rel="noreferrer"
            aria-label="View resume"
            className="relative mx-[0.015em] inline-flex h-[0.88em] w-[0.27em] translate-y-[0.02em] flex-col items-center justify-start gap-[0.025em] align-baseline font-sans leading-none text-[#080B12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C542]"
          ><span aria-hidden="true" className="h-[0.11em] w-[0.11em] shrink-0 rounded-full bg-[#F5C542]" /><span className="flex h-[0.68em] w-full items-center justify-center overflow-hidden border border-[#F5C542] bg-[#F5C542] text-[0.075em] font-black shadow-[2px_2px_0_#080808] transition-colors hover:bg-[#ffe17a]" style={{ writingMode: "vertical-rl", textOrientation: "upright" }}>RESUME</span></a></span>
        </h1>

        <div className="relative z-0 flex w-full max-w-none flex-col gap-10 text-left text-[clamp(1.25rem,2.1vw,1.8rem)] leading-[1.55] text-white">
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
