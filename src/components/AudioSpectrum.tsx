import { useEffect, useRef, type RefObject } from "react";

const tau = 2 * Math.PI;

const AudioSpectrum = ({
  analyser,
  playing,
}: {
  analyser: RefObject<AnalyserNode | null>;
  playing: boolean;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let spectrum: Uint8Array<ArrayBuffer> | undefined;
    let width = 0;
    let height = 0;
    let visible = true;
    let frame = 0;

    const draw = (timestamp: number) => {
      frame = 0;
      const source = analyser.current;
      const animated = playing && !motion.matches;
      if (source && animated) {
        spectrum ??= new Uint8Array(source.frequencyBinCount);
        source.getByteFrequencyData(spectrum);
      }
      const data = animated ? spectrum : undefined;
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.3;
      context.clearRect(0, 0, width, height);

      const gradient = context.createLinearGradient(0, height, width, 0);
      gradient.addColorStop(0, "#5468ce");
      gradient.addColorStop(0.48, "#8f5fcb");
      gradient.addColorStop(1, "#87a6e6");
      context.strokeStyle = gradient;
      const turn = data ? timestamp * 0.00013 : 0;
      const points = 144;

      for (let layer = 0; layer < 4; layer++) {
        context.beginPath();
        context.globalAlpha = 0.76 - layer * 0.15;
        context.lineWidth = layer === 0 ? 1.6 : 1;
        for (let index = 0; index <= points; index++) {
          const angle = index * tau / points;
          const mirrored = Math.abs(index / points * 2 - 1);
          const bin = Math.round(1 + mirrored ** 2 * 116);
          const energy = data ? data[bin] / 255 : 0;
          const shape = Math.sin(angle * 3 + turn + layer * 0.22) * 0.035
            + Math.cos(angle * 5 - turn) * 0.015;
          const r = radius * (1 + layer * 0.059 + shape + energy * (0.165 + layer * 0.022));
          const x = centerX + r * Math.cos(angle - Math.PI / 2);
          const y = centerY + r * Math.sin(angle - Math.PI / 2);
          if (index === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.closePath();
        context.stroke();
      }

      context.globalAlpha = 0.58;
      context.lineWidth = 1;
      context.beginPath();
      for (let index = 0; index < 84; index++) {
        const angle = index * tau / 84;
        const mirrored = Math.abs(index / 84 * 2 - 1);
        const energy = data ? data[Math.round(1 + mirrored ** 2 * 116)] / 255 : 0;
        const r = radius * 1.42;
        const end = r + radius * (0.025 + energy * 0.22);
        context.moveTo(centerX + r * Math.cos(angle), centerY + r * Math.sin(angle));
        context.lineTo(centerX + end * Math.cos(angle), centerY + end * Math.sin(angle));
      }
      context.stroke();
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
    size.observe(canvas);
    visibility.observe(canvas);
    motion.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);

    return () => {
      size.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [analyser, playing]);

  return <canvas className="audio-spectrum" ref={canvasRef} aria-hidden="true" />;
};

export default AudioSpectrum;
