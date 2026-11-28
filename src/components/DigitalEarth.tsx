import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../utils/theme';

interface HubNode {
  name: string;
  lat: number;
  lon: number;
}

const GLOBAL_HUBS: HubNode[] = [
  { name: 'San Francisco', lat: 37.77, lon: -122.41 },
  { name: 'New York', lat: 40.71, lon: -74.0 },
  { name: 'London', lat: 51.5, lon: -0.12 },
  { name: 'Zurich', lat: 47.37, lon: 8.54 },
  { name: 'Dubai', lat: 25.2, lon: 55.27 },
  { name: 'Singapore', lat: 1.35, lon: 103.82 },
  { name: 'Tokyo', lat: 35.67, lon: 139.65 },
  { name: 'Sydney', lat: -33.86, lon: 151.2 },
  { name: 'Sao Paulo', lat: -23.55, lon: -46.63 },
];

const ARC_PAIRS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [5, 7],
  [1, 8],
  [2, 5],
  [0, 6],
];

// Simplified geographic landmass dot clusters (lat, lon) for crisp digital globe silhouette
const CONTINENT_BANDS: [number, number, number, number][] = [
  // North America
  [48, 62, -135, -65],
  [32, 48, -124, -75],
  [18, 32, -108, -82],
  // South America
  [-10, 10, -78, -42],
  [-32, -10, -72, -40],
  [-50, -32, -73, -64],
  // Europe
  [38, 58, -9, 32],
  [58, 68, 6, 30],
  // Africa
  [12, 34, -15, 36],
  [-12, 12, 10, 44],
  [-32, -12, 15, 36],
  // Asia
  [45, 68, 40, 138],
  [22, 45, 46, 122],
  [8, 22, 72, 108],
  [32, 42, 130, 142],
  // Australia
  [-36, -14, 114, 152],
];

function buildGlobeDots(): { x: number; y: number; z: number }[] {
  const dots: { x: number; y: number; z: number }[] = [];
  for (let lat = -60; lat <= 70; lat += 6.5) {
    for (let lon = -180; lon < 180; lon += 7.5) {
      const inLand = CONTINENT_BANDS.some(
        ([latMin, latMax, lonMin, lonMax]) =>
          lat >= latMin && lat <= latMax && lon >= lonMin && lon <= lonMax
      );
      if (inLand) {
        const phi = (90 - lat) * (Math.PI / 180);
        const theta = (lon + 180) * (Math.PI / 180);
        dots.push({
          x: -Math.sin(phi) * Math.cos(theta),
          y: Math.cos(phi),
          z: Math.sin(phi) * Math.sin(theta),
        });
      }
    }
  }
  return dots;
}

const GLOBE_DOTS = buildGlobeDots();

function latLonToVec(lat: number, lon: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return {
    x: -Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi),
    z: Math.sin(phi) * Math.sin(theta),
  };
}

function rotatePoint(
  p: { x: number; y: number; z: number },
  rotY: number,
  rotX: number
) {
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.z * cosY + p.x * sinY;

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = z1 * cosX + p.y * sinX;

  return { x: x1, y: y2, z: z2 };
}

export function DigitalEarth() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const [isDragging, setIsDragging] = useState(false);

  const rotationRef = useRef({ y: 0.65, x: 0.28, targetTiltX: 0.28 });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isVisible = true;
    let animationId = 0;
    let pulsePhase = 0;

    const particles = Array.from({ length: 34 }, (_, idx) => ({
      angle: (idx / 34) * Math.PI * 2,
      radiusFactor: 1.16 + (idx % 5) * 0.055,
      speed: 0.002 + (idx % 4) * 0.001,
      size: 1.2 + (idx % 3) * 0.7,
      tilt: ((idx % 7) - 3) * 0.14,
    }));

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      const size = Math.max(260, Math.min(rect.width, 520));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const drawFrame = () => {
      const width = parseFloat(canvas.style.width) || 420;
      const height = parseFloat(canvas.style.height) || 420;
      const cx = width / 2;
      const cy = height / 2;
      const radius = width * 0.34;
      const isDark = theme === 'dark';

      ctx.clearRect(0, 0, width, height);

      // Ambient orbital backdrop glow
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.25, cx, cy, radius * 1.48);
      if (isDark) {
        halo.addColorStop(0, 'rgba(8, 102, 255, 0.24)');
        halo.addColorStop(0.55, 'rgba(139, 69, 255, 0.12)');
        halo.addColorStop(1, 'rgba(5, 11, 24, 0)');
      } else {
        halo.addColorStop(0, 'rgba(8, 102, 255, 0.14)');
        halo.addColorStop(0.55, 'rgba(139, 69, 255, 0.07)');
        halo.addColorStop(1, 'rgba(244, 247, 252, 0)');
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.48, 0, Math.PI * 2);
      ctx.fill();

      // Subtle blue-purple orbital rings
      const drawOrbit = (rx: number, ry: number, angle: number, color: string) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      };

      drawOrbit(
        radius * 1.34,
        radius * 0.44,
        -0.38,
        isDark ? 'rgba(0, 217, 255, 0.26)' : 'rgba(8, 102, 255, 0.22)'
      );
      drawOrbit(
        radius * 1.24,
        radius * 0.38,
        0.52,
        isDark ? 'rgba(139, 69, 255, 0.28)' : 'rgba(113, 50, 230, 0.2)'
      );

      // Globe sphere base
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.35,
        cy - radius * 0.35,
        radius * 0.1,
        cx,
        cy,
        radius
      );
      if (isDark) {
        sphereGrad.addColorStop(0, 'rgba(17, 37, 82, 0.92)');
        sphereGrad.addColorStop(0.65, 'rgba(10, 18, 37, 0.94)');
        sphereGrad.addColorStop(1, 'rgba(5, 11, 24, 0.98)');
      } else {
        sphereGrad.addColorStop(0, 'rgba(227, 238, 255, 0.96)');
        sphereGrad.addColorStop(0.65, 'rgba(196, 216, 248, 0.92)');
        sphereGrad.addColorStop(1, 'rgba(147, 179, 232, 0.9)');
      }

      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isDark ? 'rgba(0, 217, 255, 0.34)' : 'rgba(8, 102, 255, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const rotY = rotationRef.current.y;
      const rotX = rotationRef.current.x;

      // Wireframe latitude parallels
      ctx.strokeStyle = isDark ? 'rgba(170, 182, 204, 0.08)' : 'rgba(8, 102, 255, 0.1)';
      ctx.lineWidth = 0.75;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 10) {
          const p = rotatePoint(latLonToVec(lat, lon), rotY, rotX);
          if (p.z > -0.05) {
            const sx = cx + p.x * radius;
            const sy = cy - p.y * radius;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Continent digital nodes
      for (const dot of GLOBE_DOTS) {
        const p = rotatePoint(dot, rotY, rotX);
        if (p.z > 0) {
          const sx = cx + p.x * radius;
          const sy = cy - p.y * radius;
          const alpha = 0.25 + p.z * 0.65;
          ctx.fillStyle = isDark
            ? `rgba(0, 217, 255, ${alpha.toFixed(2)})`
            : `rgba(8, 102, 255, ${(alpha * 0.85).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 1.15 + p.z * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Glowing global network connection arcs
      const projectedHubs = GLOBAL_HUBS.map((hub) => {
        const vec = latLonToVec(hub.lat, hub.lon);
        const rot = rotatePoint(vec, rotY, rotX);
        return {
          ...hub,
          vec,
          rot,
          sx: cx + rot.x * radius,
          sy: cy - rot.y * radius,
        };
      });

      ARC_PAIRS.forEach(([aIdx, bIdx], pairIdx) => {
        const a = projectedHubs[aIdx];
        const b = projectedHubs[bIdx];
        if (a.rot.z < -0.15 && b.rot.z < -0.15) return;

        // Midpoint elevated above sphere surface
        const midRaw = {
          x: (a.vec.x + b.vec.x) * 0.5,
          y: (a.vec.y + b.vec.y) * 0.5,
          z: (a.vec.z + b.vec.z) * 0.5,
        };
        const len = Math.hypot(midRaw.x, midRaw.y, midRaw.z) || 1;
        const elev = 1.26;
        const midNorm = {
          x: (midRaw.x / len) * elev,
          y: (midRaw.y / len) * elev,
          z: (midRaw.z / len) * elev,
        };
        const midRot = rotatePoint(midNorm, rotY, rotX);
        const mx = cx + midRot.x * radius;
        const my = cy - midRot.y * radius;

        const grad = ctx.createLinearGradient(a.sx, a.sy, b.sx, b.sy);
        grad.addColorStop(0, isDark ? 'rgba(0, 217, 255, 0.75)' : 'rgba(8, 102, 255, 0.75)');
        grad.addColorStop(0.5, isDark ? 'rgba(139, 69, 255, 0.85)' : 'rgba(113, 50, 230, 0.8)');
        grad.addColorStop(1, isDark ? 'rgba(8, 102, 255, 0.75)' : 'rgba(0, 148, 184, 0.75)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.quadraticCurveTo(mx, my, b.sx, b.sy);
        ctx.stroke();

        // Traveling signal pulse along the quadratic curve
        if (!reducedMotion) {
          const t = (pulsePhase * 0.45 + pairIdx * 0.17) % 1;
          const inv = 1 - t;
          const px = inv * inv * a.sx + 2 * inv * t * mx + t * t * b.sx;
          const py = inv * inv * a.sy + 2 * inv * t * my + t * t * b.sy;
          ctx.fillStyle = isDark ? '#FFFFFF' : '#0866FF';
          ctx.beginPath();
          ctx.arc(px, py, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Global hub markers
      for (const hub of projectedHubs) {
        if (hub.rot.z > 0.05) {
          ctx.fillStyle = isDark ? 'rgba(0, 217, 255, 0.26)' : 'rgba(8, 102, 255, 0.2)';
          ctx.beginPath();
          ctx.arc(hub.sx, hub.sy, 6.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = isDark ? '#00D9FF' : '#0866FF';
          ctx.beginPath();
          ctx.arc(hub.sx, hub.sy, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Subtle orbital particles
      for (const pt of particles) {
        if (!reducedMotion) {
          pt.angle += pt.speed;
        }
        const px = cx + Math.cos(pt.angle) * radius * pt.radiusFactor;
        const py = cy + Math.sin(pt.angle + pt.tilt) * radius * pt.radiusFactor * 0.42;
        ctx.fillStyle = isDark
          ? 'rgba(170, 182, 204, 0.45)'
          : 'rgba(8, 102, 255, 0.35)';
        ctx.beginPath();
        ctx.arc(px, py, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (isVisible) {
        if (!reducedMotion && !dragRef.current.active) {
          rotationRef.current.y += 0.0032;
          pulsePhase += 0.016;
        }
        drawFrame();
      }
      if (!reducedMotion) {
        animationId = requestAnimationFrame(tick);
      }
    };

    drawFrame();
    if (!reducedMotion) {
      animationId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [theme]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    rotationRef.current.y += dx * 0.007;
    rotationRef.current.x = Math.max(-0.65, Math.min(0.65, rotationRef.current.x + dy * 0.005));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center w-full max-w-[520px] mx-auto aspect-square select-none"
    >
      <canvas
        ref={canvasRef}
        data-testid="digital-earth-canvas"
        aria-label="Interactive 3D digital Earth showing global network connections"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`touch-none rounded-full transition-transform duration-200 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      />
      <p className="mt-2 font-mono-tech text-xs text-slate-500 dark:text-[#AAB6CC] tracking-wide">
        Drag to rotate global network view
      </p>
    </div>
  );
}
