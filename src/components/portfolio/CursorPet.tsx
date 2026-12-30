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
      position.current = { x: Math.round(next.x / 4) * 4, y: Math.round(next.y / 4) * 4 };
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
    <div aria-hidden="true" className="pointer-events-none fixed z-[90]"
      style={{ left: pet.x, top: pet.y, width: 64, height: 48, transform: "translate(-50%, -50%) scaleX(" + pet.facing + ")", imageRendering: "pixelated" }}>
      <svg viewBox="0 0 48 32" width="64" height="48" shapeRendering="crispEdges" className="overflow-visible">
        <style>{".bat-wings{transform-box:fill-box;transform-origin:center;animation:bat-flap .22s steps(2,end) infinite alternate}.bat-body{animation:bat-bob .55s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes bat-flap{from{transform:scaleY(.48) rotate(-5deg)}to{transform:scaleY(1) rotate(5deg)}}@keyframes bat-bob{from{transform:translateY(-1px)}to{transform:translateY(2px)}}@media(prefers-reduced-motion:reduce){.bat-wings,.bat-body{animation:none}}"}
        </style>
        <g className="bat-wings">
          <path d="M23 14 L18 9 L13 5 L12 12 L7 9 L8 18 L14 22 L23 20 Z" fill="#171923" stroke="#F5C542" strokeWidth="1.1" strokeLinejoin="miter"/>
          <path d="M25 14 L30 9 L35 5 L36 12 L41 9 L40 18 L34 22 L25 20 Z" fill="#171923" stroke="#F5C542" strokeWidth="1.1" strokeLinejoin="miter"/>
          <path d="M14 12 L19 17 L14 19 M34 12 L29 17 L34 19" fill="none" stroke="#69758A" strokeWidth="1"/>
        </g>
        <g className="bat-body">
          <path d="M18 14 L16 7 L22 11 L24 9 L26 11 L32 7 L30 14 L29 23 L24 27 L19 23 Z" fill="#252B3A" stroke="#F5C542" strokeWidth="1"/>
          <path d="M19 8 L18 2 L23 6 L24 9 Z M29 8 L30 2 L25 6 L24 9 Z" fill="#252B3A" stroke="#F5C542" strokeWidth="1"/>
          <rect x="20" y="14" width="2" height="2" fill="#F5C542"/>
          <rect x="26" y="14" width="2" height="2" fill="#F5C542"/>
          <path d="M22 19 L24 21 L26 19" fill="none" stroke="#DCE3ED" strokeWidth="1"/>
          <path d="M20 24 L18 27 M28 24 L30 27" stroke="#69758A" strokeWidth="1.2"/>
        </g>
      </svg>
    </div>
  );
}
