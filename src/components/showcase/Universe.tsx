"use client";

import { useEffect, useRef } from "react";

export function Universe({ paused }: { paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let width = 0;
    let height = 0;
    let lastFrame = 0;
    let elapsed = 0;
    let nextMeteor = 5200;
    let pointerX = 0;
    let pointerY = 0;
    const stars = Array.from({ length: 190 }, (_, index) => ({
      x: ((index * 479 + 71) % 997) / 997,
      y: ((index * 307 + 193) % 991) / 991,
      depth: 0.2 + (index % 7) / 9,
      radius: 0.3 + (index % 4) * 0.2,
      phase: index * 1.37,
    }));
    let meteors: { x: number; y: number; age: number; duration: number }[] = [];
    const resize = () => {
      width = innerWidth;
      height = innerHeight;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const pointer = (event: PointerEvent) => {
      pointerX = (event.clientX / width - 0.5) * 10;
      pointerY = (event.clientY / height - 0.5) * 10;
    };
    const draw = (now: number) => {
      const delta = Math.min(now - lastFrame || 16, 50);
      if (now - lastFrame < 32) { frame = requestAnimationFrame(draw); return; }
      lastFrame = now;
      const still = paused || motion.matches;
      if (!still) elapsed += delta;
      context.clearRect(0, 0, width, height);
      for (const star of stars) {
        const alpha = still ? 0.5 : 0.3 + (Math.sin(elapsed * 0.00045 + star.phase) + 1) * 0.22;
        context.fillStyle = `rgba(210,229,255,${alpha})`;
        context.beginPath();
        context.arc(star.x * width + (still ? 0 : pointerX * star.depth), star.y * height + (still ? 0 : pointerY * star.depth), star.radius, 0, Math.PI * 2);
        context.fill();
      }
      if (!still && elapsed > nextMeteor) {
        meteors.push({ x: width * (0.25 + Math.random() * 0.6), y: height * Math.random() * 0.4, age: 0, duration: 1000 });
        nextMeteor = elapsed + 6500 + Math.random() * 6000;
      }
      if (still) meteors = [];
      for (const meteor of meteors) {
        meteor.age += delta;
        const progress = meteor.age / meteor.duration;
        const headX = meteor.x + progress * 260;
        const headY = meteor.y + progress * 150;
        const opacity = Math.sin(progress * Math.PI) * 0.85;
        const trail = context.createLinearGradient(headX - 125, headY - 72, headX, headY);
        trail.addColorStop(0, "rgba(130,184,255,0)");
        trail.addColorStop(1, `rgba(222,238,255,${opacity})`);
        context.strokeStyle = trail;
        context.lineWidth = 0.8;
        context.beginPath();
        context.moveTo(headX - 125, headY - 72);
        context.lineTo(headX, headY);
        context.stroke();
      }
      meteors = meteors.filter((meteor) => meteor.age < meteor.duration);
      if (!document.hidden && !still) frame = requestAnimationFrame(draw);
    };
    const restart = () => { cancelAnimationFrame(frame); lastFrame = 0; frame = requestAnimationFrame(draw); };
    resize();
    restart();
    addEventListener("resize", resize);
    addEventListener("pointermove", pointer, { passive: true });
    document.addEventListener("visibilitychange", restart);
    motion.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", pointer);
      document.removeEventListener("visibilitychange", restart);
      motion.removeEventListener("change", restart);
    };
  }, [paused]);
  return <canvas ref={canvasRef} className="kb-universe" aria-hidden="true" />;
}
