import { useEffect, useRef } from "react";

export function SoilCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      context.fillStyle = "#765034";
      context.fillRect(0, 0, width, height);

      // Subtle natural soil variation, kept static so it reads like a real path.
      const wash = context.createLinearGradient(0, 0, width, height);
      wash.addColorStop(0, "rgba(190, 145, 94, 0.20)");
      wash.addColorStop(0.48, "rgba(67, 39, 22, 0.12)");
      wash.addColorStop(1, "rgba(202, 157, 103, 0.16)");
      context.fillStyle = wash;
      context.fillRect(0, 0, width, height);

      // Deterministic scattered pebbles: varied size, shape and earthy tones.
      let seed = 7319;
      const random = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      const count = Math.round((width * height) / 520);
      const stones = ["#b99a76", "#5a4635", "#d0b18a", "#8c7258", "#433629", "#c3a17b"];
      for (let i = 0; i < count; i++) {
        const x = random() * width;
        const y = random() * height;
        const rx = 1 + random() * 3.2;
        const ry = 0.8 + random() * 2.1;
        const rotation = random() * Math.PI;
        context.save();
        context.translate(x, y);
        context.rotate(rotation);
        context.beginPath();
        context.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        context.fillStyle = stones[Math.floor(random() * stones.length)];
        context.globalAlpha = 0.42 + random() * 0.38;
        context.fill();
        context.beginPath();
        context.ellipse(-rx * 0.2, -ry * 0.25, rx * 0.42, ry * 0.25, 0, 0, Math.PI * 2);
        context.fillStyle = "rgba(255, 226, 185, 0.24)";
        context.fill();
        context.restore();
      }

      // Fine grain makes the ground less flat without using image assets.
      for (let i = 0; i < count * 3; i++) {
        const x = random() * width;
        const y = random() * height;
        context.fillStyle = random() > 0.5 ? "rgba(35, 22, 13, 0.18)" : "rgba(238, 204, 158, 0.16)";
        context.fillRect(x, y, 1, 1);
      }
    };

    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="soil-canvas" />;
}
