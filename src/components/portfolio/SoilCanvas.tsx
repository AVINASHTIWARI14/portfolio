import { useEffect, useRef } from "react";

export function SoilCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !context) return;

    const draw = () => {
      const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 3));
      const width = window.innerWidth;
      const height = window.innerHeight;
      const pixel = Math.max(4, Math.round(5 * dpr));
      const canvasWidth = Math.ceil(width * dpr);
      const canvasHeight = Math.ceil(height * dpr);
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;

      // Draw directly in backing-store pixels: no scaled canvas or resampling.
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.imageSmoothingEnabled = false;
      context.fillStyle = "#765034";
      context.fillRect(0, 0, canvasWidth, canvasHeight);

      const palette = [
        "#765034", "#80583a", "#6b472f", "#895f40",
        "#5f402b", "#946b49", "#704a31", "#a07853",
        "#563a29", "#9a704c", "#825638", "#67442e"
      ];
      let seed = 7319;
      const random = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };

      const cols = Math.ceil(canvasWidth / pixel);
      const rows = Math.ceil(canvasHeight / pixel);

      // Opaque, aligned colour tiles keep every pixel edge hard and defined.
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (random() > 0.2) {
            context.fillStyle = palette[Math.floor(random() * palette.length)];
            context.fillRect(x * pixel, y * pixel, pixel, pixel);
          }
        }
      }

      // Block-shaped stones with stepped edges and deliberate highlight/shadow pixels.
      const stones = ["#c09a70", "#4b3526", "#d0ad82", "#a17c58", "#3f3025", "#b18a63"];
      const stoneCount = Math.round((cols * rows) / 55);
      for (let i = 0; i < stoneCount; i++) {
        const x = Math.floor(random() * cols) * pixel;
        const y = Math.floor(random() * rows) * pixel;
        const w = (1 + Math.floor(random() * 3)) * pixel;
        const h = (1 + Math.floor(random() * 2)) * pixel;
        context.fillStyle = stones[Math.floor(random() * stones.length)];
        context.fillRect(x, y, w, h);
        context.fillStyle = "#d7b58c";
        context.fillRect(x, y, pixel, pixel);
        context.fillStyle = "#493322";
        context.fillRect(x + w - pixel, y + h - pixel, pixel, pixel);
      }

      // Sparse single-pixel flecks, also fully opaque and grid-aligned.
      for (let i = 0; i < Math.round((cols * rows) / 5); i++) {
        context.fillStyle = random() > 0.5 ? "#493322" : "#c09a70";
        context.fillRect(
          Math.floor(random() * cols) * pixel,
          Math.floor(random() * rows) * pixel,
          pixel,
          pixel
        );
      }
    };

    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="soil-canvas" />;
}
