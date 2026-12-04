import { useEffect, useRef } from "react";

const connectDistance = 200;
const pointerDistance = 180;
const repelRadius = 120;

type Particle = {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  radius: number;
  opacity: number;
};

const HeroParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !hero || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let particles: Particle[] = [];
    let pointer: { x: number; y: number } | null = null;
    let width = 0;
    let height = 0;
    let frame = 0;
    let previousTime = 0;
    let visible = true;

    const draw = (timestamp: number) => {
      frame = 0;
      if (!width || !height) return;

      const moving = !motion.matches;
      const step = previousTime ? Math.min((timestamp - previousTime) / (1000 / 60), 2) : 0;
      previousTime = timestamp;
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        if (moving) {
          if (pointer) {
            const dx = particle.x - pointer.x;
            const dy = particle.y - pointer.y;
            const distance = Math.hypot(dx, dy);
            if (distance > 0 && distance < repelRadius) {
              const push = (1 - distance / repelRadius) * 1.2 * step / distance;
              particle.x += dx * push;
              particle.y += dy * push;
            }
          }
          particle.x = (particle.x + particle.velocityX * step + width) % width;
          particle.y = (particle.y + particle.velocityY * step + height) % height;
        }

        context.fillStyle = "#5b4e80";
        context.globalAlpha = particle.opacity;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, 2 * Math.PI);
        context.fill();
      }

      context.strokeStyle = "#5b4e80";
      context.lineWidth = 0.6;
      for (let index = 0; index < particles.length; index++) {
        const first = particles[index];
        for (let peer = index + 1; peer < particles.length; peer++) {
          const second = particles[peer];
          const distance = Math.hypot(first.x - second.x, first.y - second.y);
          if (distance >= connectDistance) continue;
          context.globalAlpha = (1 - distance / connectDistance) * 0.32;
          context.beginPath();
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.stroke();
        }
      }

      if (moving && pointer) {
        context.strokeStyle = "#557dc4";
        context.lineWidth = 0.85;
        for (const particle of particles) {
          const distance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
          if (distance >= pointerDistance) continue;
          context.globalAlpha = (1 - distance / pointerDistance) * 0.6;
          context.beginPath();
          context.moveTo(pointer.x, pointer.y);
          context.lineTo(particle.x, particle.y);
          context.stroke();
        }
      }

      context.globalAlpha = 1;
      if (moving && visible && !document.hidden) frame = requestAnimationFrame(draw);
    };

    const refresh = () => {
      if (!visible || document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
        pointer = null;
      } else if (!frame) {
        frame = requestAnimationFrame(draw);
      }
    };

    const size = new ResizeObserver(([entry]) => {
      const previousWidth = width;
      const previousHeight = height;
      ({ width, height } = entry.contentRect);
      const scale = Math.min(window.devicePixelRatio || 1, 1.65);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);

      const count = width < 768 ? 30 : 60;
      if (particles.length === count && previousWidth && previousHeight) {
        for (const particle of particles) {
          particle.x *= width / previousWidth;
          particle.y *= height / previousHeight;
        }
      } else {
        particles = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          velocityX: Math.random() - 0.5,
          velocityY: Math.random() - 0.5,
          radius: 1 + Math.random() * 3.75,
          opacity: 0.14 + Math.random() * 0.24,
        }));
      }
      refresh();
    });

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const move = (event: PointerEvent) => {
      if (motion.matches || event.pointerType === "touch") return;
      const bounds = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    };
    const leave = () => { pointer = null; };
    const changeMotion = () => {
      previousTime = 0;
      pointer = null;
      refresh();
    };

    size.observe(canvas);
    visibility.observe(canvas);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    motion.addEventListener("change", changeMotion);
    document.addEventListener("visibilitychange", refresh);

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      visibility.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      motion.removeEventListener("change", changeMotion);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return <canvas className="hero-particles" ref={canvasRef} aria-hidden="true" />;
};

export default HeroParticles;
