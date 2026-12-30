export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden bg-white px-5 pt-28 pb-16 sm:px-8">
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]" style={{ background: "linear-gradient(125deg, #a0a0a0 0%, #ffffff 32%, #b0b0b0 58%, #ffffff 82%, #a0a0a0 100%)", backgroundSize: "300% 300%" }} animate={reduce ? { opacity: 0.72 } : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"], opacity: [0.62, 0.88, 0.62] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8">
        <div className="relative flex min-w-0 items-center">
          <h1 className="relative z-10 font-[Anton_SC] text-left text-[clamp(4.5rem,13.5vw,10.5rem)] leading-[0.95] tracking-tight">
            <span className="sr-only">Avinash Tiwari</span>
            <span aria-hidden="true" className="block overflow-hidden pb-[0.12em]">
              <span className="block">
                Avinash
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <span className="block">
                <em className="text-gradient not-italic">Tiwari</em>
              </span>
            </span>
          </h1>
        </div>

      </div>


    </section>
  );
}
