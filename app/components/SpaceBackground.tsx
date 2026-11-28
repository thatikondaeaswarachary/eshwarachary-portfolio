"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  depth: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: string;
  sparkle: boolean;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

const STAR_COLORS = ["#FFFFFF", "#E2E8F0", "#F8FAFC", "#FFF7ED", "#CBD5E1"];

function createStars(width: number, height: number): Star[] {
  const isCompact = width < 768;
  const count = isCompact ? 115 : 220;
  const stars: Star[] = [];

  for (let i = 0; i < count; i += 1) {
    const layer = i % 3;
    const depth = layer === 0 ? 0.25 : layer === 1 ? 0.55 : 0.95;
    const radius =
      layer === 0
        ? 0.55 + Math.random() * 0.5
        : layer === 1
          ? 0.9 + Math.random() * 0.65
          : 1.3 + Math.random() * 0.95;

    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius,
      depth,
      baseAlpha: layer === 0 ? 0.32 : layer === 1 ? 0.55 : 0.82,
      twinkleSpeed: 0.4 + Math.random() * 1.1,
      twinklePhase: Math.random() * Math.PI * 2,
      color: STAR_COLORS[i % STAR_COLORS.length],
      sparkle: layer === 2 && i % 15 === 0,
    });
  }

  return stars;
}

export default function SpaceBackground(): React.JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = createStars(width, height);
    const meteors: Meteor[] = [];

    let pointerX = width * 0.5;
    let pointerY = height * 0.35;
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let currentOffsetX = 0;
    let currentOffsetY = 0;
    let pointerActive = false;

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let nextMeteorAt = 2.4;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars(width, height);
    };

    const spawnMeteor = () => {
      const startX = width * (0.2 + Math.random() * 0.7);
      const startY = height * (0.04 + Math.random() * 0.32);
      const speed = 520 + Math.random() * 240;
      const angle = Math.PI * (0.72 + Math.random() * 0.12);
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 90 + Math.random() * 60,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.35,
      });
    };

    const drawNebulaWash = (timeSec: number) => {
      const driftX = reducedMotion ? 0 : Math.sin(timeSec * 0.08) * 32;
      const driftY = reducedMotion ? 0 : Math.cos(timeSec * 0.07) * 24;

      const glowA = ctx.createRadialGradient(
        width * 0.76 + driftX - currentOffsetX * 14,
        height * 0.22 + driftY - currentOffsetY * 14,
        0,
        width * 0.76 + driftX - currentOffsetX * 14,
        height * 0.22 + driftY - currentOffsetY * 14,
        Math.max(width, height) * 0.45
      );
      glowA.addColorStop(0, "rgba(71, 85, 105, 0.14)");
      glowA.addColorStop(0.45, "rgba(30, 41, 59, 0.08)");
      glowA.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glowA;
      ctx.fillRect(0, 0, width, height);

      const glowB = ctx.createRadialGradient(
        width * 0.18 - driftX - currentOffsetX * 10,
        height * 0.72 - driftY - currentOffsetY * 10,
        0,
        width * 0.18 - driftX - currentOffsetX * 10,
        height * 0.72 - driftY - currentOffsetY * 10,
        Math.max(width, height) * 0.4
      );
      glowB.addColorStop(0, "rgba(148, 163, 184, 0.09)");
      glowB.addColorStop(0.5, "rgba(39, 39, 42, 0.06)");
      glowB.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glowB;
      ctx.fillRect(0, 0, width, height);
    };

    const drawScene = (dt: number) => {
      elapsed += dt;
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      const scrollShift = reducedMotion ? 0 : window.scrollY;
      currentOffsetX += (targetOffsetX - currentOffsetX) * 0.05;
      currentOffsetY += (targetOffsetY - currentOffsetY) * 0.05;

      drawNebulaWash(elapsed);

      const foregroundPositions: Array<{ x: number; y: number; alpha: number }> = [];

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];
        if (!reducedMotion) {
          star.x -= dt * 3.5 * star.depth;
          if (star.x < -8) {
            star.x = width + 8;
          }
        }

        const parallaxX = -currentOffsetX * 22 * star.depth;
        const parallaxY =
          -currentOffsetY * 18 * star.depth - scrollShift * 0.12 * star.depth;
        const px = ((star.x + parallaxX) % width + width) % width;
        const py = ((star.y + parallaxY) % height + height) % height;

        const twinkle = reducedMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(elapsed * star.twinkleSpeed + star.twinklePhase);
        const alpha = Math.min(1, star.baseAlpha * twinkle);

        ctx.globalAlpha = alpha;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(px, py, star.radius, 0, Math.PI * 2);
        ctx.fill();

        if (star.sparkle) {
          const spike = star.radius * 3.8;
          ctx.strokeStyle = star.color;
          ctx.lineWidth = 0.7;
          ctx.globalAlpha = alpha * 0.45;
          ctx.beginPath();
          ctx.moveTo(px - spike, py);
          ctx.lineTo(px + spike, py);
          ctx.moveTo(px, py - spike);
          ctx.lineTo(px, py + spike);
          ctx.stroke();
        }

        if (star.depth > 0.7) {
          foregroundPositions.push({ x: px, y: py, alpha });
        }
      }

      if (pointerActive && !reducedMotion && width >= 768) {
        ctx.lineWidth = 0.75;
        for (let i = 0; i < foregroundPositions.length; i += 1) {
          const a = foregroundPositions[i];
          const dxp = a.x - pointerX;
          const dyp = a.y - pointerY;
          const distCursor = Math.hypot(dxp, dyp);
          if (distCursor > 150) continue;

          ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - distCursor / 150) * 0.16})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointerX, pointerY);
          ctx.stroke();

          for (let j = i + 1; j < foregroundPositions.length; j += 1) {
            const b = foregroundPositions[j];
            const distPair = Math.hypot(a.x - b.x, a.y - b.y);
            if (distPair < 120) {
              ctx.strokeStyle = `rgba(226, 232, 240, ${(1 - distPair / 120) * 0.14})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      if (!reducedMotion) {
        if (elapsed >= nextMeteorAt) {
          spawnMeteor();
          nextMeteorAt = elapsed + 3.2 + Math.random() * 3.6;
        }

        for (let i = meteors.length - 1; i >= 0; i -= 1) {
          const m = meteors[i];
          m.life += dt;
          m.x += m.vx * dt;
          m.y += m.vy * dt;

          const progress = m.life / m.maxLife;
          if (progress >= 1) {
            meteors.splice(i, 1);
            continue;
          }

          const fade = Math.sin(progress * Math.PI);
          const norm = Math.hypot(m.vx, m.vy) || 1;
          const tailX = m.x - (m.vx / norm) * m.length;
          const tailY = m.y - (m.vy / norm) * m.length;

          const trail = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          trail.addColorStop(0, `rgba(255, 255, 255, ${0.9 * fade})`);
          trail.addColorStop(0.3, `rgba(226, 232, 240, ${0.42 * fade})`);
          trail.addColorStop(1, "rgba(255, 255, 255, 0)");

          ctx.globalAlpha = 1;
          ctx.strokeStyle = trail;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          ctx.fillStyle = "#FFFFFF";
          ctx.globalAlpha = 0.95 * fade;
          ctx.beginPath();
          ctx.arc(m.x, m.y, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      drawScene(dt);
      if (!reducedMotion && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (reducedMotion) {
        drawScene(0);
        return;
      }
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      pointerActive = true;
      targetOffsetX = (event.clientX / Math.max(1, width) - 0.5) * 2;
      targetOffsetY = (event.clientY / Math.max(1, height) - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      targetOffsetX = 0;
      targetOffsetY = 0;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoop();
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      startLoop();
    };

    resize();
    startLoop();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
