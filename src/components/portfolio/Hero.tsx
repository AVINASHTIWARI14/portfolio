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
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <h1 className="relative z-20 font-[Anton_SC] text-left text-[clamp(4.5rem,12vw,10.5rem)] leading-[0.88] tracking-tight text-white">
          <span className="sr-only">Avinash Tiwari</span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.12em]">Avinash</span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.12em]">Tiwari</span>
        </h1>

        <div className="relative z-0 flex max-w-3xl flex-col gap-10 text-left text-[clamp(1.05rem,1.55vw,1.4rem)] leading-[1.65] text-white">
          <p>
            <span className="block ml-0">Hey, I’m Avinash, a final-year B.Tech student</span>
            <span className="block ml-5 sm:ml-8">specializing in Computer Science and AI/ML.</span>
            <span className="block ml-1 sm:ml-3">I enjoy problem-solving, working with data</span>
            <span className="block ml-7 sm:ml-11">structures and algorithms, and turning ideas</span>
            <span className="block ml-3 sm:ml-5">into practical, polished applications.</span>
          </p>
          <p>
            <span className="block ml-6 sm:ml-9">My interests lie at the intersection of</span>
            <span className="block ml-0">software development and artificial intelligence.</span>
            <span className="block ml-8 sm:ml-12">I explore how intelligent systems can make</span>
            <span className="block ml-2 sm:ml-4">applications more useful, efficient, and intuitive.</span>
            <span className="block ml-5 sm:ml-7">I like understanding how things work under</span>
            <span className="block ml-1 sm:ml-2">the hood and experimenting with new technologies.</span>
          </p>
          <p>
            <span className="block ml-2 sm:ml-4">For me, a project should be more than functional:</span>
            <span className="block ml-9 sm:ml-14">it should deliver a thoughtful user experience.</span>
            <span className="block ml-0">I’m always learning, building, and looking for</span>
            <span className="block ml-5 sm:ml-8">better ways to solve problems.</span>
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: spotlight
            ? `radial-gradient(circle 250px at ${spotlight.x}px ${spotlight.y}px, transparent 0%, transparent 48%, rgba(10,10,10,0.55) 72%, #0a0a0a 100%)`
            : "#0a0a0a",
          transition: "background 70ms linear",
        }}
      />

      <p className="pointer-events-none absolute bottom-7 right-7 z-20 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 sm:block">
        Move your cursor to reveal
      </p>
    </section>
  );
}
