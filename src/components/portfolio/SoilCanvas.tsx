import { useEffect, useRef } from "react";

export function SoilCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const draw = () => {
      // Draw at a deliberately low resolution and upscale with nearest-neighbour
      // rendering to give the ground a crisp 8-bit pixel-art finish.
      const pixel = 6;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const cols = Math.ceil(width / pixel);
      const rows = Math.ceil(height / pixel);
      canvas.width = cols;
      canvas.height = rows;
      context.imageSmoothingEnabled = false;

      const palette = [
        "#765034", "#80583a", "#6b472f", "#895f40",
        "#5f402b", "#946b49", "#704a31", "#a07853",
        "#563a29", "#9a704c"
      ];
      let seed = 7319;
      const random = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };

      context.fillStyle = "#765034";
      context.fillRect(0, 0, cols, rows);

      // Chunky, irregular earth patches — each block stays aligned to the pixel grid.
      for (let y = 0; y < rows; y += 2) {
        for (let x = 0; x < cols; x += 2) {
          const shade = palette[Math.floor(random() * palette.length)];
          if (random() > 0.28) {
            context.fillStyle = shade;
            context.globalAlpha = 0.42 + random() * 0.34;
            context.fillRect(x, y, 1 + Math.floor(random() * 3), 1 + Math.floor(random() * 2));
          }
        }
      }
      context.globalAlpha = 1;

      // Pixel-art pebbles: small blocky clusters with a highlight pixel.
      const stoneColors = ["#c09a70", "#4b3526", "#d0ad82", "#a17c58", "#3f3025", "#b18a63"];
      const stoneCount = Math.round((cols * rows) / 95);
      for (let i = 0; i < stoneCount; i++) {
        const x = Math.floor(random() * cols);
        const y = Math.floor(random() * rows);
        const w = 1 + Math.floor(random() * 3);
        const h = 1 + Math.floor(random() * 2);
        context.fillStyle = stoneColors[Math.floor(random() * stoneColors.length)];
        context.fillRect(x, y, w, h);
        if (w > 1 && random() > 0.35) {
          context.fillStyle = "rgba(255, 224, 184, 0.58)";
          context.fillRect(x, y, 1, 1);
        }
        if (random() > 0.55) {
          context.fillStyle = "#493322";
          context.fillRect(x + w, y + h - 1, 1, 1);
        }
      }

      // Sparse dark flecks and warm grains keep the soil textured, not noisy.
      const grainCount = Math.round((cols * rows) / 7);
      for (let i = 0; i < grainCount; i++) {
        context.fillStyle = random() > 0.52 ? "rgba(48, 30, 19, 0.65)" : "rgba(218, 177, 128, 0.55)";
        context.fillRect(Math.floor(random() * cols), Math.floor(random() * rows), 1, 1);
      }
    };

    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="soil-canvas" />;
}
