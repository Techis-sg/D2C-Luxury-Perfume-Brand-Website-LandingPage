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

    // Multi-layer organic fluid waves simulating swirling dark perfume extrait
    let time = 0;

    const render = () => {
      time += 0.006;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Base deep noir fill
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, width, height);

      // 1. Primary Swirling Amber Nebula Core
      const grad1 = ctx.createRadialGradient(
        width * 0.5 + Math.sin(time * 0.8) * 120 + (mouseX - width / 2) * 0.1,
        height * 0.48 + Math.cos(time * 0.6) * 90 + (mouseY - height / 2) * 0.1,
        60,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.75
      );
      grad1.addColorStop(0, 'rgba(197, 154, 88, 0.18)');
      grad1.addColorStop(0.3, 'rgba(139, 85, 25, 0.12)');
      grad1.addColorStop(0.65, 'rgba(38, 24, 12, 0.08)');
      grad1.addColorStop(1, 'rgba(9, 9, 11, 0)');

      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      // 2. Secondary Smoked Violet/Charcoal Mist Flow
      const grad2 = ctx.createRadialGradient(
        width * 0.3 + Math.cos(time * 0.5) * 180,
        height * 0.7 + Math.sin(time * 0.7) * 140,
        30,
        width * 0.4,
        height * 0.6,
        width * 0.6
      );
      grad2.addColorStop(0, 'rgba(88, 70, 110, 0.11)');
      grad2.addColorStop(0.5, 'rgba(35, 28, 48, 0.06)');
      grad2.addColorStop(1, 'rgba(9, 9, 11, 0)');

      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // 3. Fluid Wave Ribbons
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      const numWaves = 4;
      for (let w = 0; w < numWaves; w++) {
        ctx.beginPath();
        const baseOffset = (w * Math.PI) / 2;
        const waveSpeed = time * (0.8 + w * 0.2);
        
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 25) {
          const nx = x / width;
          const y =
            height * 0.65 +
            Math.sin(nx * 4 + waveSpeed + baseOffset) * 60 +
            Math.cos(nx * 2 - waveSpeed * 0.5) * 45 +
            Math.sin((x + mouseX) * 0.003) * 30;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();

        const alpha = 0.03 + (w === 0 ? 0.04 : 0.015);
        ctx.fillStyle = w % 2 === 0 ? `rgba(229, 195, 136, ${alpha})` : `rgba(180, 140, 80, ${alpha})`;
        ctx.fill();
      }

      // 4. Subtle Golden Filament Streams
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const speed = time * (1.2 + i * 0.3);
        const yStart = height * (0.3 + i * 0.2);
        
        for (let x = 0; x <= width; x += 40) {
          const y = yStart + Math.sin(x * 0.004 + speed) * 80 + Math.cos(speed * 0.8 + x * 0.002) * 50;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(229, 195, 136, ${0.04 + i * 0.02})`;
        ctx.lineWidth = 1.5;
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
