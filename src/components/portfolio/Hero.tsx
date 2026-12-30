import { useRef, useState, type PointerEvent } from "react";

export function Hero() {
  const [spotlight, setSpotlight] = useState<{ x: number; y: number } | null>(null);\n  const [titleSpotlight, setTitleSpotlight] = useState<{ x: number; y: number } | null>(null);\n  const titleRef = useRef<HTMLHeadingElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setSpotlight({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });\n    const titleBounds = titleRef.current?.getBoundingClientRect();\n    if (titleBounds) {\n      setTitleSpotlight({ x: event.clientX - titleBounds.left, y: event.clientY - titleBounds.top });\n    }
  };

  return (
    <section
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => { setSpotlight(null); setTitleSpotlight(null); }}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-black px-5 pb-16 pt-28 text-white sm:px-8"
    >
      <div className="relative mx-auto grid w-full max-w-6xl gap-8">
        <div className="relative flex min-w-0 flex-col items-start">
          <h1
            className="relative z-20 font-[Anton_SC] text-left text-[clamp(4.5rem,13.5vw,10.5rem)] leading-[0.88] tracking-tight text-white"
            style={{
              maskImage: spotlight
                ? `radial-gradient(circle 250px at ${spotlight.x}px ${spotlight.y}px, transparent 0%, transparent 42%, black 72%)`
                : "none",
              WebkitMaskImage: spotlight
                ? `radial-gradient(circle 250px at ${spotlight.x}px ${spotlight.y}px, transparent 0%, transparent 42%, black 72%)`
                : "none",
            }}
          >
            <span className="sr-only">Avinash Tiwari</span>
            <span aria-hidden="true" className="block overflow-hidden pb-[0.12em]">
              Avinash
            </span>
            <span aria-hidden="true" className="block overflow-hidden pb-[0.12em]">
              Tiwari
            </span>
          </h1>

          <div className="pointer-events-none absolute left-0 top-0 z-0 max-w-4xl space-y-7 text-left text-[clamp(1.8rem,3.2vw,2.5rem)] leading-[1.45] text-white">
            <p>
              Hey, I’m Avinash, a final-year B.Tech student specializing in Computer Science and AI/ML. I enjoy problem-solving, working with data structures and algorithms, and turning ideas into practical, polished applications that are ready to use.
            </p>
            <p>
              My interests lie at the intersection of software development and artificial intelligence, where I explore how intelligent systems can make applications more useful, efficient, and intuitive. I like understanding how things work under the hood and experimenting with new technologies.
            </p>
            <p>
              For me, a project should be more than functional: it should deliver a thoughtful user experience. I’m always learning, building, and looking for better ways to solve problems.
            </p>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: spotlight
            ? `radial-gradient(circle 250px at ${spotlight.x}px ${spotlight.y}px, transparent 0%, transparent 42%, rgba(10,10,10,0.35) 60%, #0a0a0a 82%)`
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
