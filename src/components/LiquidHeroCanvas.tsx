import React, { useEffect, useRef } from 'react';

export const LiquidHeroCanvas: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Multi-layer organic fluid watercolor waves simulating sunlit botanical rose extraits & gold essence
    let time = 0;

    const render = () => {
      time += 0.005;
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      // Base warm French alabaster/ivory fill
      ctx.fillStyle = '#FAF8F5';
      ctx.fillRect(0, 0, width, height);

      // 1. Primary Warm Rose Amber Solar Halo
      const grad1 = ctx.createRadialGradient(
        width * 0.52 + Math.sin(time * 0.7) * 90 + (mouseX - width / 2) * 0.08,
        height * 0.42 + Math.cos(time * 0.5) * 70 + (mouseY - height / 2) * 0.08,
        40,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.65
      );
      grad1.addColorStop(0, 'rgba(238, 175, 150, 0.28)'); // warm rose-peach
      grad1.addColorStop(0.35, 'rgba(226, 197, 143, 0.20)'); // golden honey
      grad1.addColorStop(0.7, 'rgba(245, 238, 227, 0.12)');
      grad1.addColorStop(1, 'rgba(250, 248, 245, 0)');

      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      // 2. Secondary Luminous Provence Lavender/Citron Aura
      const grad2 = ctx.createRadialGradient(
        width * 0.25 + Math.cos(time * 0.4) * 120,
        height * 0.65 + Math.sin(time * 0.6) * 90,
        30,
        width * 0.35,
        height * 0.6,
        width * 0.55
      );
      grad2.addColorStop(0, 'rgba(215, 185, 213, 0.18)'); // soft Grasse Iris
      grad2.addColorStop(0.5, 'rgba(240, 220, 180, 0.10)'); // neroli blossom
      grad2.addColorStop(1, 'rgba(250, 248, 245, 0)');

      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // 3. Fluid Silk Watercolor Waves
      ctx.save();
      const numWaves = 4;
      for (let w = 0; w < numWaves; w++) {
        ctx.beginPath();
        const baseOffset = (w * Math.PI) / 2.2;
        const waveSpeed = time * (0.7 + w * 0.15);
        
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 25) {
          const nx = x / width;
          const y =
            height * 0.68 +
            Math.sin(nx * 3.5 + waveSpeed + baseOffset) * 45 +
            Math.cos(nx * 2 - waveSpeed * 0.4) * 35 +
            Math.sin((x + mouseX) * 0.002) * 20;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();

        const alpha = 0.04 + (w === 0 ? 0.03 : 0.015);
        ctx.fillStyle = w % 2 === 0 ? `rgba(201, 168, 106, ${alpha})` : `rgba(226, 149, 120, ${alpha})`;
        ctx.fill();
      }

      // 4. Subtle Golden Sunlight Filament Streams
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const speed = time * (0.9 + i * 0.25);
        const yStart = height * (0.28 + i * 0.22);
        
        for (let x = 0; x <= width; x += 35) {
          const y = yStart + Math.sin(x * 0.003 + speed) * 60 + Math.cos(speed * 0.7 + x * 0.0018) * 35;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(201, 168, 106, ${0.12 + i * 0.04})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      ctx.restore();

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full opacity-90 ${className}`}
      id="hero-liquid-canvas"
    />
  );
};

