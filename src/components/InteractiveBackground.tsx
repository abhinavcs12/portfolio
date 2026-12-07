import { useEffect, useRef } from "react";

export function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let time = 0;
    const mouse = { x: -9999, y: -9999 };
    const spacing = 32;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onScroll = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    if (!reduced) {
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("mouseleave", onLeave);
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      time += 0.02;

      const radius = 150;

      for (let x = spacing / 2; x < w; x += spacing) {
        for (let y = spacing / 2; y < h; y += spacing) {
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.hypot(dx, dy);
          const breath = reduced ? 0 : (Math.sin(time + (x + y) * 0.008) + 1) * 0.5;

          if (!reduced && dist < radius) {
            const influence = 1 - dist / radius;
            const offsetX = -(dx / (dist || 1)) * influence * 5;
            const offsetY = -(dy / (dist || 1)) * influence * 5;
            const hue = (time * 85 + dist * 1.6) % 360;

            ctx.beginPath();
            ctx.arc(
              x + offsetX,
              y + offsetY,
              1.2 + influence * 1.6 + breath * 0.65,
              0,
              Math.PI * 2
            );
            ctx.fillStyle = `hsl(${hue}, 78%, 56%)`;
            ctx.globalAlpha = 0.35 + influence * 0.55;
            ctx.fill();
          }
        }
      }

      ctx.globalAlpha = 1;
      if (!reduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
