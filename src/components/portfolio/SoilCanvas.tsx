import { useEffect, useRef } from "react";

export function SoilCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.imageSmoothingEnabled = false;

      const pixel = 5;
      const cols = Math.ceil(width / pixel);
      const rows = Math.ceil(height / pixel);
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

      context.fillStyle = "#765034";
      context.fillRect(0, 0, width, height);

      // Pixel-aligned patches create a crisp, layered 8-bit dirt surface.
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (random() > 0.23) {
            context.globalAlpha = 0.38 + random() * 0.42;
            context.fillStyle = palette[Math.floor(random() * palette.length)];
            context.fillRect(x * pixel, y * pixel, pixel, pixel);
          }
        }
      }
      context.globalAlpha = 1;

      // Distinct blocky stones with stepped silhouettes and highlight pixels.
      const stoneColors = ["#c09a70", "#4b3526", "#d0ad82", "#a17c58", "#3f3025", "#b18a63"];
      const stoneCount = Math.round((cols * rows) / 48);
      for (let i = 0; i < stoneCount; i++) {
        const x = Math.floor(random() * cols) * pixel;
        const y = Math.floor(random() * rows) * pixel;
        const w = (1 + Math.floor(random() * 3)) * pixel;
        const h = (1 + Math.floor(random() * 2)) * pixel;
        context.fillStyle = stoneColors[Math.floor(random() * stoneColors.length)];
        context.fillRect(x, y, w, h);
        context.fillStyle = "rgba(255, 224, 184, 0.62)";
        context.fillRect(x, y, pixel, pixel);
        context.fillStyle = "rgba(48, 30, 19, 0.7)";
        context.fillRect(x + w, y + h - pixel, pixel, pixel);
      }

      // A few tiny square grains add detail without softening the pixel edges.
      const grainCount = Math.round((cols * rows) / 3);
      for (let i = 0; i < grainCount; i++) {
        context.fillStyle = random() > 0.52 ? "rgba(48, 30, 19, 0.62)" : "rgba(218, 177, 128, 0.5)";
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
