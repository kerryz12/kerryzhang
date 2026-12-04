import { useEffect, useRef } from "react";

const stars = [
  { x: 0.07, y: 0.57, radius: 2 },
  { x: 0.18, y: 0.34, radius: 2.8 },
  { x: 0.26, y: 0.67, radius: 3.1 },
  { x: 0.34, y: 0.17, radius: 2 },
  { x: 0.43, y: 0.46, radius: 4.3 },
  { x: 0.52, y: 0.77, radius: 2.5 },
  { x: 0.57, y: 0.28, radius: 2.5 },
  { x: 0.67, y: 0.58, radius: 3.4 },
  { x: 0.77, y: 0.19, radius: 2 },
  { x: 0.86, y: 0.43, radius: 2.8 },
  { x: 0.92, y: 0.69, radius: 1.7 },
];

const connections = [
  [0, 1], [0, 2], [1, 2], [1, 3], [1, 4], [2, 4], [2, 5],
  [3, 6], [4, 5], [4, 6], [4, 7], [5, 7], [6, 7], [6, 8],
  [7, 9], [7, 10], [8, 9], [9, 10],
];

const Constellation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
    );
    const points = stars.map((star) => ({ ...star, intensity: 0 }));
    let pointer: { x: number; y: number } | null = null;
    let width = 0;
    let height = 0;
    let frameId = 0;

    const draw = () => {
      frameId = 0;
      context.clearRect(0, 0, width, height);
      let settling = false;

      for (const point of points) {
        const distance = pointer
          ? Math.hypot(point.x * width - pointer.x, point.y * height - pointer.y)
          : Infinity;
        const target = Math.max(0, 1 - distance / 116);
        const difference = target - point.intensity;
        if (motion.matches && Math.abs(difference) > 0.01) {
          point.intensity += difference * 0.2;
          settling = true;
        } else {
          point.intensity = target;
        }
      }

      context.lineWidth = 1;
      context.strokeStyle = "#685ab3";
      for (const [from, to] of connections) {
        const start = points[from];
        const end = points[to];
        context.globalAlpha = 0.23 + 0.5 * Math.max(start.intensity, end.intensity);
        context.beginPath();
        context.moveTo(start.x * width, start.y * height);
        context.lineTo(end.x * width, end.y * height);
        context.stroke();
      }

      context.fillStyle = "#5947a2";
      for (const { x, y, radius, intensity } of points) {
        context.globalAlpha = 0.08 + 0.15 * intensity;
        context.beginPath();
        context.arc(x * width, y * height, radius + 4 + 3 * intensity, 0, 2 * Math.PI);
        context.fill();

        context.globalAlpha = 0.56 + 0.44 * intensity;
        context.beginPath();
        context.arc(x * width, y * height, radius + 1.5 * intensity, 0, 2 * Math.PI);
        context.fill();
      }

      context.globalAlpha = 1;
      if (settling) frameId = requestAnimationFrame(draw);
    };

    const requestDraw = () => {
      if (!frameId) frameId = requestAnimationFrame(draw);
    };

    const resizeObserver = new ResizeObserver(([entry]) => {
      ({ width, height } = entry.contentRect);
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      requestDraw();
    });
    resizeObserver.observe(canvas);

    const onPointerMove = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== "mouse") return;
      const bounds = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      requestDraw();
    };

    const resetPointer = () => {
      pointer = null;
      requestDraw();
    };

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", resetPointer);
    motion.addEventListener("change", resetPointer);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(frameId);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", resetPointer);
      motion.removeEventListener("change", resetPointer);
    };
  }, []);

  return (
    <div className="hero-visual" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default Constellation;
