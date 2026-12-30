import { useEffect, useRef, useState } from "react";

type PetState = { x: number; y: number; facing: 1 | -1; visible: boolean; running: boolean };

export function CursorPet() {
  const target = useRef({ x: -100, y: -100 });
  const position = useRef({ x: -100, y: -100 });
  const lastMoveX = useRef(0);
  const lastCursorMoveAt = useRef(0);
  const [pet, setPet] = useState<PetState>({ x: -100, y: -100, facing: 1, visible: false, running: false });

  useEffect(() => {
    const updateTarget = (x: number, y: number) => {
      target.current = { x, y };
      lastCursorMoveAt.current = Date.now();
      if (!pet.visible) {
        position.current = { x: x + 72, y: y + 42 };
        setPet({ x: x + 72, y: y + 42, facing: -1, visible: true, running: true });
      }
    };
    const onMouseMove = (event: MouseEvent) => updateTarget(event.clientX, event.clientY);
    const onTouch = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) updateTarget(touch.clientX, touch.clientY);
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });

    const step = window.setInterval(() => {
      const current = position.current;
      const destination = target.current;
      const rawDx = destination.x - current.x;
      if (Math.abs(rawDx) > 1.5) lastMoveX.current = rawDx;
      const side = lastMoveX.current >= 0 ? -1 : 1;
      const goal = { x: destination.x + side * 30, y: destination.y + 18 };
      const dx = goal.x - current.x;
      const dy = goal.y - current.y;
      const distance = Math.hypot(dx, dy);
      const running = Date.now() - lastCursorMoveAt.current < 180 && distance > 14;
      const speed = running ? Math.min(8, Math.max(3, distance * 0.14)) : 0;
      const next = running
        ? { x: current.x + (dx / distance) * speed, y: current.y + (dy / distance) * speed }
        : current;
      position.current = { x: Math.round(next.x * 10) / 10, y: Math.round(next.y * 10) / 10 };
      window.dispatchEvent(new CustomEvent("bat-position", { detail: position.current }));
      setPet((previous) => ({
        ...previous,
        x: position.current.x,
        y: position.current.y,
        facing: running && Math.abs(dx) > 2 ? (dx > 0 ? 1 : -1) : previous.facing,
        running,
      }));
    }, 50);

    return () => {
      window.clearInterval(step);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
    };
  }, [pet.visible]);

  if (!pet.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-[90]"
      style={{
        left: pet.x,
        top: pet.y,
        width: 92,
        height: 56,
        transform: "translate(-50%, -50%) scaleX(" + pet.facing + ")",
        filter: "drop-shadow(0 5px 7px rgba(0,0,0,.35))",
      }}
    >
      <svg viewBox="0 0 120 64" width="92" height="56" className="overflow-visible">
        <style>{".bat-wing{transform-box:fill-box;transform-origin:50% 50%;animation:bat-wingbeat .32s ease-in-out infinite alternate}.bat-wing.left{transform-origin:100% 75%}.bat-wing.right{transform-origin:0% 75%}@keyframes bat-wingbeat{from{transform:scaleY(.62) rotate(-7deg)}to{transform:scaleY(1) rotate(5deg)}}@media(prefers-reduced-motion:reduce){.bat-wing{animation:none}}"}</style>
        <g fill="#080B12">
          <path className="bat-wing left" d="M59 31 C49 23 40 13 29 10 L32 25 C22 17 12 14 3 16 C10 26 15 34 25 39 C17 39 11 42 7 48 C23 51 35 48 45 44 C50 42 55 39 60 37 Z" />
          <path className="bat-wing right" d="M61 31 C71 23 80 13 91 10 L88 25 C98 17 108 14 117 16 C110 26 105 34 95 39 C103 39 109 42 113 48 C97 51 85 48 75 44 C70 42 65 39 60 37 Z" />
        </g>
        <path d="M47 30 L43 13 L55 22 L60 17 L65 22 L77 13 L73 30 L69 43 L60 53 L51 43 Z" fill="#080B12" />
        <path d="M54 34 Q60 39 66 34 L64 45 L60 50 L56 45 Z" fill="#151C2A" />
        <path d="M51 27 L56 29 M69 27 L64 29" stroke="#69758A" strokeWidth="1.5" strokeLinecap="round" opacity=".65" />
      </svg>
    </div>
  );
}
