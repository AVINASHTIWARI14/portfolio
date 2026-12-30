import { useEffect, useState } from "react";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { isSoundMuted, setSoundMuted } from "@/lib/ui-sounds";
import { navItems } from "@/data/portfolio";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(() => isSoundMuted());

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const toggleSound = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    setSoundMuted(nextMuted);
  };

  return (
    <div className="fixed right-5 top-5 z-[80] sm:right-7 sm:top-7">
      {open && (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-0 -z-10 cursor-default"
          onClick={() => setOpen(false)}
        />
      )}
      {open && (
        <div className="absolute right-0 top-[calc(100%+12px)] w-[min(14rem,calc(100vw-2.5rem))] border-[3px] border-black bg-[#142B4A] p-2 text-[#F5C542] shadow-[6px_6px_0_#080808]">
          <p className="px-3 pb-2 pt-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#DCE3ED]/70">
            Navigate
          </p>
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="block border border-transparent px-3 py-2 text-sm font-bold uppercase tracking-wide transition-colors hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#080B12] focus-visible:border-[#F5C542] focus-visible:outline-none"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="my-2 border-t border-[#DCE3ED]/25" />
          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? "Unmute interface sounds" : "Mute interface sounds"}
            aria-pressed={muted}
            className="flex w-full items-center gap-3 px-3 py-3 text-left text-sm font-bold uppercase tracking-wide transition-colors hover:bg-[#F5C542] hover:text-[#080B12]"
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            {muted ? "Sound off" : "Sound on"}
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex h-14 w-14 items-center justify-center border-[3px] border-black bg-[#F5C542] text-[#080B12] shadow-[5px_5px_0_#080808] transition-transform hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none sm:h-16 sm:w-16"
      >
        {open ? <X size={27} strokeWidth={2.8} /> : <Menu size={27} strokeWidth={2.8} />}
      </button>
    </div>
  );
}
