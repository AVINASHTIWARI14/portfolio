import { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isSoundMuted, setSoundMuted } from "@/lib/ui-sounds";
import { navItems } from "@/data/portfolio";

export function Nav() {
  const [muted, setMuted] = useState(() => isSoundMuted());

  const toggleSound = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    setSoundMuted(nextMuted);
  };

  return (
    <nav aria-label="Main navigation" className="sticky top-0 z-[80] w-full border-y-[3px] border-black bg-[#142B4A] text-[#F5C542] shadow-[0_5px_0_rgba(0,0,0,0.22)]">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center gap-3 px-3 py-2 sm:gap-5 sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="shrink-0 border-2 border-transparent px-3 py-2 text-xs font-black uppercase tracking-wider transition-colors hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#080B12] focus-visible:border-[#F5C542] focus-visible:outline-none sm:px-4 sm:text-sm"
            >
              {item.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? "Unmute interface sounds" : "Mute interface sounds"}
          aria-pressed={muted}
          className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[#F5C542] bg-[#F5C542] text-[#080B12] transition-colors hover:bg-transparent hover:text-[#F5C542]"
        >
          {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>
    </nav>
  );
}
