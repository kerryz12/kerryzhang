import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { createSculpture } from "../visuals/sculpture";

const motionPreference = "(prefers-reduced-motion: reduce)";
const forms = ["Knot", "Orbit", "Ring"] as const;
const arrowRotation = new Map<string, [number, number]>([
  ["ArrowLeft", [-0.18, 0]],
  ["ArrowRight", [0.18, 0]],
  ["ArrowUp", [0, -0.18]],
  ["ArrowDown", [0, 0.18]],
]);

const Sculpture = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controls = useRef({ form: 0, paused: false, refresh: () => {} });
  const [form, setForm] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia(motionPreference).matches,
  );
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);
  const [available, setAvailable] = useState(false);
  const paused = motionOverride ?? prefersReducedMotion;

  useEffect(() => {
    const preference = window.matchMedia(motionPreference);
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    Object.assign(controls.current, { form, paused });
    controls.current.refresh();
  }, [form, paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const state = controls.current;
    let renderer = createSculpture(canvas);
    let visible = true;
    let drawing = false;
    let frameId = 0;
    let previousTime = 0;
    let visualTime = 0;
    let azimuth = 0;
    let dragYaw = 0;
    let dragPitch = 0;
    let pointerX = 0;
    let pointerY = 0;
    let drawnYaw = 0;
    let drawnPitch = 0;
    let drawnForm = state.form;
    let drag: { id: number; x: number; y: number } | null = null;

    const render = (timestamp: number) => {
      frameId = 0;
      if (!renderer) return;

      if (!state.paused && drawing && previousTime) {
        const elapsed = Math.min((timestamp - previousTime) / 1000, 0.05);
        visualTime += elapsed;
        if (!drag) azimuth += elapsed * 0.17;
      }
      previousTime = timestamp;
      const ease = state.paused ? 1 : 0.085;
      drawnYaw += (dragYaw + pointerX * 0.36 - drawnYaw) * ease;
      drawnPitch += (dragPitch + pointerY * 0.29 - drawnPitch) * ease;
      drawnForm += (state.form - drawnForm) * ease;

      renderer.draw({
        pitch: 0.38 + drawnPitch + 0.13 * Math.sin(visualTime * 0.35),
        yaw: -0.2 + azimuth + drawnYaw,
        form: drawnForm,
        time: visualTime,
      });
      if (drawing && !state.paused) frameId = requestAnimationFrame(render);
    };

    const refresh = () => {
      drawing = visible && !document.hidden;
      if (!drawing || state.paused) {
        cancelAnimationFrame(frameId);
        frameId = 0;
        previousTime = 0;
      }
      if (drawing && renderer && !frameId) frameId = requestAnimationFrame(render);
    };
    state.refresh = refresh;

    const resize = () => {
      if (!renderer || !canvas.clientWidth || !canvas.clientHeight) return;
      const scale = Math.min(devicePixelRatio || 1, 1.65);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      renderer.resize(canvas.clientWidth, canvas.clientHeight);
      refresh();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    visibilityObserver.observe(canvas);

    const onPointerDown = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
      canvas.dataset.dragging = "true";
    };

    const onPointerMove = (event: PointerEvent) => {
      if (drag?.id === event.pointerId) {
        dragYaw += (event.clientX - drag.x) * 0.012;
        dragPitch += (event.clientY - drag.y) * 0.008;
        drag.x = event.clientX;
        drag.y = event.clientY;
        if (state.paused) refresh();
      } else if (!state.paused && event.pointerType === "mouse") {
        const bounds = canvas.getBoundingClientRect();
        pointerX = (event.clientX - bounds.left) * 2 / bounds.width - 1;
        pointerY = (event.clientY - bounds.top) * 2 / bounds.height - 1;
      }
    };

    const resetPointer = () => {
      pointerX = 0;
      pointerY = 0;
    };

    const releasePointer = (event: PointerEvent) => {
      if (drag?.id !== event.pointerId) return;
      drag = null;
      delete canvas.dataset.dragging;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const rotation = arrowRotation.get(event.key);
      if (!rotation) return;
      event.preventDefault();
      dragYaw += rotation[0];
      dragPitch += rotation[1];
      refresh();
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      renderer?.dispose();
      renderer = null;
      setAvailable(false);
      cancelAnimationFrame(frameId);
      frameId = 0;
      previousTime = 0;
    };

    const onContextRestored = () => {
      renderer = createSculpture(canvas);
      setAvailable(Boolean(renderer));
      resize();
    };

    setAvailable(Boolean(renderer));
    resize();
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", resetPointer);
    canvas.addEventListener("pointerup", releasePointer);
    canvas.addEventListener("pointercancel", releasePointer);
    canvas.addEventListener("lostpointercapture", releasePointer);
    canvas.addEventListener("keydown", onKeyDown);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    document.addEventListener("visibilitychange", refresh);

    return () => {
      state.refresh = () => {};
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      renderer?.dispose();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", resetPointer);
      canvas.removeEventListener("pointerup", releasePointer);
      canvas.removeEventListener("pointercancel", releasePointer);
      canvas.removeEventListener("lostpointercapture", releasePointer);
      canvas.removeEventListener("keydown", onKeyDown);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return (
    <div className="sculpture" data-available={available} data-form={form} data-paused={paused}>
      <div className="sculpture-fallback" aria-hidden="true"><span /><span /><span /></div>
      <canvas
        ref={canvasRef}
        className="sculpture-canvas"
        aria-hidden={!available}
        aria-label="Sculpture. Use arrow keys to rotate."
        role="group"
        tabIndex={available ? 0 : -1}
      />
      {available && (
        <div className="sculpture-controls">
          <span className="sculpture-hint" aria-hidden="true">Drag to rotate</span>
          <div className="form-controls" role="group" aria-label="Sculpture form">
            {forms.map((label, index) => (
              <button key={label} type="button" aria-pressed={form === index} onClick={() => setForm(index)}>
                {label}
              </button>
            ))}
          </div>
          <button
            className="motion-control"
            type="button"
            aria-label={paused ? "Play sculpture motion" : "Pause sculpture motion"}
            onClick={() => setMotionOverride(!paused)}
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        </div>
      )}
    </div>
  );
};

export default Sculpture;
