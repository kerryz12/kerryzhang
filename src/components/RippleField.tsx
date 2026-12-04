import { useEffect, useRef } from "react";

type Ripple = { x: number; y: number; start: number };

const drawField = (
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  ripples: Ripple[],
  timestamp: number,
) => {
  context.clearRect(0, 0, width, height);
  const rows = 35;
  const columns = 61;
  const grid: [number, number][][] = [];

  for (let row = 0; row < rows; row++) {
    const v = 2 * row / (rows - 1) - 1;
    const points: [number, number][] = [];
    for (let column = 0; column < columns; column++) {
      const u = 2 * column / (columns - 1) - 1;
      const ridge = 0.83 * Math.exp(-5.8 * (u + 0.36) ** 2 - 3.9 * (v - 0.27) ** 2);
      const crest = 0.74 * Math.exp(-8.0 * (u - 0.44) ** 2 - 5.7 * (v + 0.36) ** 2);
      let elevation = ridge + crest + 0.09 * Math.sin(u * 5.9 + v * 3.4);

      for (const ripple of ripples) {
        const age = (timestamp - ripple.start) / 1000;
        const distance = Math.hypot(u - ripple.x, v - ripple.y) - age * 1.8;
        elevation += 0.3 * Math.cos(distance * 19) * Math.exp(-22 * distance ** 2 - age * 1.7);
      }

      points.push([
        width * (0.5 + u * 0.34 + v * 0.135),
        height * (0.57 + v * 0.225 - u * 0.102 - elevation * 0.27),
      ]);
    }
    grid.push(points);
  }

  const gradient = context.createLinearGradient(0, height * 0.25, width, height * 0.7);
  gradient.addColorStop(0, "#9c80ce");
  gradient.addColorStop(0.51, "#525faa");
  gradient.addColorStop(1, "#7c57ba");
  context.strokeStyle = gradient;
  context.lineWidth = 0.9;
  grid.forEach((points, row) => {
    context.globalAlpha = 0.25 + 0.44 * (row / rows);
    context.beginPath();
    points.forEach(([x, y], column) => {
      if (column === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.stroke();
  });

  context.globalAlpha = 0.22;
  for (let column = 0; column < columns; column += 4) {
    context.beginPath();
    grid.forEach((points, row) => {
      const [x, y] = points[column];
      if (row === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.stroke();
  }
  context.globalAlpha = 1;
};

const RippleField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trigger = useRef<(x: number, y: number) => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let frameId = 0;
    let ripples: Ripple[] = [];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const render = (timestamp: number) => {
      frameId = 0;
      ripples = ripples.filter(({ start }) => timestamp - start < 1650);
      drawField(context, width, height, ripples, timestamp);
      if (ripples.length && !reducedMotion.matches) frameId = requestAnimationFrame(render);
    };

    const requestDraw = () => {
      if (!frameId) frameId = requestAnimationFrame(render);
    };

    trigger.current = (x, y) => {
      const now = performance.now();
      const start = now - (reducedMotion.matches ? 260 : 0);
      ripples = [...ripples.slice(-2), { x, y, start }];
      requestDraw();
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

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(frameId);
      trigger.current = () => {};
    };
  }, []);

  return (
    <button
      className="ripple-field"
      type="button"
      onClick={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = event.detail ? (event.clientX - bounds.left) * 2 / bounds.width - 1 : 0;
        const y = event.detail ? (event.clientY - bounds.top) * 2 / bounds.height - 1 : 0;
        trigger.current(x, y);
      }}
    >
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="ripple-label">Send a ripple</span>
    </button>
  );
};

export default RippleField;
