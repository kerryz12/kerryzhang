import { useEffect, useRef } from "react";

const count = 68;
const tau = 2 * Math.PI;

const formations = [
  (index: number) => {
    const angle = index * 0.28;
    const radius = 0.19 + 0.76 * index / (count - 1);
    return [Math.cos(angle) * radius, Math.sin(angle) * radius];
  },
  (index: number) => {
    const cluster = index % 3;
    const level = Math.floor(index / 3);
    const direction = tau * cluster / 3 - Math.PI / 2;
    const radius = 0.11 + 0.29 * Math.sqrt(level / 22);
    const angle = level * 2.39996;
    return [
      0.54 * Math.cos(direction) + radius * Math.cos(angle),
      0.54 * Math.sin(direction) + radius * Math.sin(angle),
    ];
  },
  (index: number) => {
    const row = Math.floor(index / 9);
    const column = index % 9;
    return [(column - 4) * 0.205 + 0.11 * Math.sin(row * 0.9), (row - 3.5) * 0.205];
  },
];

const SkillField = ({ formation, paused }: { formation: number; paused: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scene = useRef({ formation, paused, redraw: () => {} });

  useEffect(() => {
    Object.assign(scene.current, { formation, paused });
    scene.current.redraw();
  }, [formation, paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const state = scene.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nodes = Array.from({ length: count }, (_, index) => {
      const [x, y] = formations[state.formation](index);
      return { x, y, drawX: 0, drawY: 0, size: index % 11 === 0 ? 3.3 : 1.4 + 1.05 * Math.sin(index) ** 2 };
    });
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let seconds = 0;
    let pointer: { x: number; y: number } | null = null;
    let pulse: { x: number; y: number; start: number } | null = null;

    const draw = (timestamp: number) => {
      frame = 0;
      const animated = !state.paused && !motion.matches;
      if (animated) seconds = timestamp * 0.001;
      const scale = Math.min(width * 0.44, height * 0.47);
      const connectionDistance = Math.max(38, scale * 0.34);
      if (pulse && timestamp - pulse.start > 1700) pulse = null;
      const pulseRadius = pulse ? (timestamp - pulse.start) * 0.29 : 0;
      const reach = 120;
      context.clearRect(0, 0, width, height);

      nodes.forEach((node, index) => {
        const [x, y] = formations[state.formation](index);
        const ease = animated ? 0.075 : 1;
        node.x += (x - node.x) * ease;
        node.y += (y - node.y) * ease;
        node.drawX = width * 0.5 + node.x * scale + 13 * Math.sin(seconds * 0.48 + index * 2.14);
        node.drawY = height * 0.5 + node.y * scale + 12 * Math.cos(seconds * 0.63 + index * 1.37);

        if (!animated || !pulse) return;
        const dx = node.drawX - pulse.x;
        const dy = node.drawY - pulse.y;
        const distance = Math.hypot(dx, dy);
        const offset = (distance - pulseRadius) / 35;
        const push = 15 * Math.exp(-offset * offset - pulseRadius / 255);
        node.drawX += push * dx / (distance || 1);
        node.drawY += push * dy / (distance || 1);
      });

      context.strokeStyle = "#6952b6";
      context.lineWidth = 0.85;
      nodes.forEach((node, index) => {
        for (let peer = index + 1; peer < nodes.length; peer++) {
          const neighbor = nodes[peer];
          const distance = Math.hypot(node.drawX - neighbor.drawX, node.drawY - neighbor.drawY);
          if (distance >= connectionDistance) continue;
          context.globalAlpha = (1 - distance / connectionDistance) * 0.58;
          context.beginPath();
          context.moveTo(node.drawX, node.drawY);
          context.lineTo(neighbor.drawX, neighbor.drawY);
          context.stroke();
        }

        const pull = animated && pointer
          ? Math.max(0, 1 - Math.hypot(node.drawX - pointer.x, node.drawY - pointer.y) / reach)
          : 0;
        if (pointer && pull > 0) {
          context.globalAlpha = pull * 0.48;
          context.beginPath();
          context.moveTo(pointer.x, pointer.y);
          context.lineTo(node.drawX, node.drawY);
          context.stroke();
        }

        context.fillStyle = "#8064cb";
        context.globalAlpha = 0.13 + pull * 0.17;
        context.beginPath();
        context.arc(node.drawX, node.drawY, node.size + 4 + 3 * pull, 0, tau);
        context.fill();
        context.fillStyle = index % 4 === 0 ? "#5180b7" : "#574099";
        context.globalAlpha = 0.59 + 0.4 * pull;
        context.beginPath();
        context.arc(node.drawX, node.drawY, node.size + 1.4 * pull, 0, tau);
        context.fill();
      });

      context.globalAlpha = 1;
      if (animated && visible && !document.hidden) frame = requestAnimationFrame(draw);
    };

    const refresh = () => {
      if (!visible || document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else if (!frame) {
        frame = requestAnimationFrame(draw);
      }
    };

    state.redraw = refresh;
    const size = new ResizeObserver(([entry]) => {
      ({ width, height } = entry.contentRect);
      const ratio = Math.min(window.devicePixelRatio || 1, 1.65);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      refresh();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });

    const location = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "touch") pointer = location(event);
    };
    const leave = () => { pointer = null; };
    const fire = (event: PointerEvent) => {
      if (!state.paused && !motion.matches) pulse = { ...location(event), start: performance.now() };
    };

    size.observe(canvas);
    visibility.observe(canvas);
    canvas.addEventListener("pointermove", move, { passive: true });
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointerdown", fire, { passive: true });
    motion.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);

    return () => {
      state.redraw = () => {};
      size.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointerdown", fire);
      motion.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return <canvas className="skill-field" ref={canvasRef} aria-hidden="true" />;
};

export default SkillField;
