export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden bg-white px-5 pt-28 pb-16 sm:px-8">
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
