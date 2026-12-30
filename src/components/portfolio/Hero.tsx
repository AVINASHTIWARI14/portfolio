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

        <div className="relative z-0 flex max-w-3xl flex-col gap-8 text-left text-[clamp(1.15rem,1.9vw,1.65rem)] leading-[1.4] text-white">
          <p>
            <span className="block ml-0">Hey, I’m Avinash, a final-year B.Tech</span>
            <span className="block ml-7 sm:ml-12">student specializing in Computer Science</span>
            <span className="block ml-2 sm:ml-5">and AI/ML. I enjoy problem-solving,</span>
            <span className="block ml-10 sm:ml-16">working with data structures and algorithms,</span>
            <span className="block ml-4 sm:ml-8">and turning ideas into practical, polished</span>
            <span className="block ml-14 sm:ml-20">applications that are ready to use.</span>
          </p>
          <p>
            <span className="block ml-8 sm:ml-14">My interests lie at the intersection of</span>
            <span className="block ml-0">software development and artificial</span>
            <span className="block ml-12 sm:ml-20">intelligence, where I explore how intelligent</span>
            <span className="block ml-3 sm:ml-7">systems can make applications more useful,</span>
            <span className="block ml-16 sm:ml-24">efficient, and intuitive. I like understanding</span>
            <span className="block ml-6 sm:ml-10">how things work under the hood and</span>
            <span className="block ml-11 sm:ml-16">experimenting with new technologies.</span>
          </p>
          <p>
            <span className="block ml-2 sm:ml-5">For me, a project should be more than</span>
            <span className="block ml-14 sm:ml-20">functional: it should deliver a thoughtful</span>
            <span className="block ml-5 sm:ml-9">user experience. I’m always learning,</span>
            <span className="block ml-10 sm:ml-16">building, and looking for better ways</span>
            <span className="block ml-0">to solve problems.</span>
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
