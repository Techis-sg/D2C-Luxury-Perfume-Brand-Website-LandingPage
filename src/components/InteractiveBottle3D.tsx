import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface InteractiveBottle3DProps {
  className?: string;
  autoRotateSpeed?: number;
  interactive?: boolean;
  scrollRotationFactor?: number;
  highlightAngle?: number;
  accentColor?: string;
  onRotationChange?: (degrees: number) => void;
  mode?: 'showcase' | 'hero' | 'minimal' | 'finale';
}

export const InteractiveBottle3D: React.FC<InteractiveBottle3DProps> = ({
  className = '',
  autoRotateSpeed = 0.5,
  interactive = true,
  scrollRotationFactor = 1,
  highlightAngle = 0,
  accentColor = '#BC9B6A',
  onRotationChange,
  mode = 'showcase',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const prevMouseXRef = useRef(0);
  const targetRotationYRef = useRef(0);
  const currentRotationYRef = useRef(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene Setup
    const scene = new THREE.Scene();
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.2, mode === 'hero' ? 4.8 : mode === 'finale' ? 4.2 : 4.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    // Group for entire bottle assembly
    const bottleGroup = new THREE.Group();
    scene.add(bottleGroup);

    // Create realistic procedural label texture
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Off-black luxury matte textured paper
      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(0, 0, 1024, 1024);

      // Fine gold frame line
      ctx.strokeStyle = '#BC9B6A';
      ctx.lineWidth = 6;
      ctx.strokeRect(40, 40, 944, 944);

      ctx.strokeStyle = 'rgba(188, 155, 106, 0.3)';
      ctx.lineWidth = 2;
      ctx.strokeRect(55, 55, 914, 914);

      // Typography
      ctx.textAlign = 'center';
      
      // Brand Title
      ctx.fillStyle = '#BC9B6A';
      ctx.font = 'bold 58px "Cinzel", Georgia, serif';
      ctx.letterSpacing = '12px';
      ctx.fillText('AURA NOIR', 512, 280);

      // Subtitle
      ctx.fillStyle = '#F0F0F0';
      ctx.font = '32px "Cinzel", Georgia, serif';
      ctx.letterSpacing = '6px';
      ctx.fillText('MAISON DE PARFUM', 512, 350);

      // Divider Line
      ctx.strokeStyle = '#BC9B6A';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(360, 410);
      ctx.lineTo(664, 410);
      ctx.stroke();

      // Fragrance Name
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'italic 76px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Fumée de Cyprès', 512, 530);

      // Details
      ctx.fillStyle = '#A0A0A0';
      ctx.font = '26px "JetBrains Mono", monospace';
      ctx.fillText('EXTRAIT DE PARFUM — 32% VOL', 512, 630);
      ctx.fillText('100 ML — 3.4 FL. OZ.', 512, 680);

      // Origin seal
      ctx.fillStyle = '#BC9B6A';
      ctx.font = '22px "Cinzel", serif';
      ctx.letterSpacing = '4px';
      ctx.fillText('GRASSE  ·  PARIS  ·  NEW YORK', 512, 790);

      // Edition Serial
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.font = '20px "JetBrains Mono", monospace';
      ctx.fillText('BATCH N° 01/2026 — FORMULE N° 87', 512, 860);
    }
    const labelTexture = new THREE.CanvasTexture(canvas);
    labelTexture.anisotropy = 16;

    // 1. OUTER CRYSTAL GLASS FLACON (Heavy luxury glass)
    const glassGeometry = new THREE.CylinderGeometry(0.82, 0.82, 1.9, 48, 1, false);
    // Bevel/soften edges mathematically
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.94,
      opacity: 1,
      transparent: true,
      roughness: 0.04,
      ior: 1.54, // High refractive index crystal
      thickness: 0.85,
      specularIntensity: 1.0,
      specularColor: 0xffffff,
      reflectivity: 0.95,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      side: THREE.FrontSide,
    });
    const glassMesh = new THREE.Mesh(glassGeometry, glassMaterial);
    glassMesh.position.y = 0;
    bottleGroup.add(glassMesh);

    // 2. INNER AMBER/SMOKE LIQUID COLUMN
    const liquidGeometry = new THREE.CylinderGeometry(0.72, 0.72, 1.62, 36);
    const liquidMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(accentColor),
      transmission: 0.75,
      opacity: 0.95,
      transparent: true,
      roughness: 0.08,
      ior: 1.42,
      thickness: 1.1,
      attenuationColor: new THREE.Color('#381e05'),
      attenuationDistance: 0.6,
    });
    const liquidMesh = new THREE.Mesh(liquidGeometry, liquidMaterial);
    liquidMesh.position.y = -0.06;
    bottleGroup.add(liquidMesh);

    // 3. FRONT LABEL PLATE
    // Subtle curved front label
    const labelGeo = new THREE.CylinderGeometry(0.825, 0.825, 1.25, 32, 1, true, -Math.PI / 3.4, (2 * Math.PI) / 3.4);
    const labelMat = new THREE.MeshBasicMaterial({
      map: labelTexture,
      transparent: true,
      side: THREE.FrontSide,
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = 0;
    bottleGroup.add(labelMesh);

    // 4. BOTTLE SHOULDER & NOZZLE BASE
    const shoulderGeo = new THREE.CylinderGeometry(0.35, 0.82, 0.28, 48);
    const shoulderMesh = new THREE.Mesh(shoulderGeo, glassMaterial);
    shoulderMesh.position.y = 1.09;
    bottleGroup.add(shoulderMesh);

    // 5. METALLIC BRASS SPRAY COLLAR / CRIMPER
    const collarGeo = new THREE.CylinderGeometry(0.34, 0.35, 0.32, 36);
    const goldMetallicMat = new THREE.MeshStandardMaterial({
      color: 0xc59a58,
      metalness: 0.95,
      roughness: 0.18,
    });
    const collarMesh = new THREE.Mesh(collarGeo, goldMetallicMat);
    collarMesh.position.y = 1.35;
    bottleGroup.add(collarMesh);

    // 6. ARCHITECTURAL MATTE NOIR & BRASS CAP
    const capGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.75, 48);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x141418,
      metalness: 0.4,
      roughness: 0.22,
    });
    const capMesh = new THREE.Mesh(capGeo, capMat);
    capMesh.position.y = 1.78;
    bottleGroup.add(capMesh);

    // Cap brass ring detail
    const capRingGeo = new THREE.TorusGeometry(0.485, 0.02, 16, 48);
    const capRingMesh = new THREE.Mesh(capRingGeo, goldMetallicMat);
    capRingMesh.rotation.x = Math.PI / 2;
    capRingMesh.position.y = 1.48;
    bottleGroup.add(capRingMesh);

    // Top gold coin embossed seal on cap
    const coinGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.02, 32);
    const coinMesh = new THREE.Mesh(coinGeo, goldMetallicMat);
    coinMesh.position.y = 2.16;
    bottleGroup.add(coinMesh);

    // 7. FLOATING AMBIENT GOLD SPARK/PARTICLE AURA
    const particleCount = 45;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const radius = 1.2 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 3.5;
      particlePos[i * 3] = radius * Math.cos(theta);
      particlePos[i * 3 + 1] = y;
      particlePos[i * 3 + 2] = radius * Math.sin(theta);
      particleSpeeds[i] = 0.003 + Math.random() * 0.007;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0xe5c388,
      size: 0.035,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // Studio Lighting setup (Dramatic high contrast editorial illumination)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    // Key Light (Warm Amber Gold)
    const keyLight = new THREE.DirectionalLight(0xffecd1, 3.2);
    keyLight.position.set(3, 4, 3.5);
    scene.add(keyLight);

    // Fill Light (Cool Midnight Violet/Slate)
    const fillLight = new THREE.DirectionalLight(0x7888a0, 1.8);
    fillLight.position.set(-3.5, 2, -2);
    scene.add(fillLight);

    // Rim/Back Light (Razor sharp gold rim reflection)
    const rimLight = new THREE.DirectionalLight(0xc59a58, 4.5);
    rimLight.position.set(0, 3, -4);
    scene.add(rimLight);

    // Bottom soft uplight for the amber liquid glow
    const bottomLight = new THREE.PointLight(0xc59a58, 2.0, 5);
    bottomLight.position.set(0, -1.8, 1);
    scene.add(bottomLight);

    // Position entire group nicely
    bottleGroup.position.y = -0.3;
    bottleGroup.rotation.x = 0.08;

    // Scroll-based rotation listener
    const handleScroll = () => {
      if (!isDraggingRef.current) {
        const scrollY = window.scrollY;
        const scrollPercent = scrollY / (document.documentElement.scrollHeight - window.innerHeight || 1);
        targetRotationYRef.current = scrollPercent * Math.PI * 4 * scrollRotationFactor;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Pointer / Drag interactions
    const handleMouseDown = (e: MouseEvent) => {
      if (!interactive) return;
      isDraggingRef.current = true;
      prevMouseXRef.current = e.clientX;
      setHasInteracted(true);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - prevMouseXRef.current;
      prevMouseXRef.current = e.clientX;
      targetRotationYRef.current += deltaX * 0.012;
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (!interactive || e.touches.length === 0) return;
      isDraggingRef.current = true;
      prevMouseXRef.current = e.touches[0].clientX;
      setHasInteracted(true);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current || e.touches.length === 0) return;
      const deltaX = e.touches[0].clientX - prevMouseXRef.current;
      prevMouseXRef.current = e.touches[0].clientX;
      targetRotationYRef.current += deltaX * 0.015;
    };

    const handleTouchEnd = () => {
      isDraggingRef.current = false;
    };

    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    // Resize Observer for robust responsive layout
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const newWidth = entry.contentRect.width;
        const newHeight = entry.contentRect.height;
        if (newWidth > 0 && newHeight > 0) {
          camera.aspect = newWidth / newHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(newWidth, newHeight);
        }
      }
    });
    resizeObserver.observe(container);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Idle auto-rotation when user is not actively dragging
      if (!isDraggingRef.current) {
        targetRotationYRef.current += autoRotateSpeed * 0.008;
      }

      // Smooth dampening interpolation (Lerp)
      currentRotationYRef.current += (targetRotationYRef.current - currentRotationYRef.current) * 0.065;
      bottleGroup.rotation.y = currentRotationYRef.current;

      // Subtle breathing float on Y
      bottleGroup.position.y = -0.3 + Math.sin(elapsedTime * 1.5) * 0.04;

      // Animate floating particles
      const positions = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += particleSpeeds[i];
        if (positions[i * 3 + 1] > 2.2) {
          positions[i * 3 + 1] = -1.8;
        }
      }
      particleGeo.attributes.position.needsUpdate = true;
      particleSystem.rotation.y = elapsedTime * 0.05;

      // Report rotation in degrees to parent for synchronous callout synchronization
      if (onRotationChange) {
        const normalizedDeg = (((bottleGroup.rotation.y * 180) / Math.PI) % 360 + 360) % 360;
        onRotationChange(normalizedDeg);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('scroll', handleScroll);
      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      container.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      resizeObserver.disconnect();
      
      // Dispose Geometries and Materials
      scene.clear();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode, autoRotateSpeed, interactive, scrollRotationFactor, accentColor]);

  return (
    <div
      ref={mountRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative cursor-grab active:cursor-grabbing select-none ${className}`}
      id="three-perfume-bottle-canvas"
    >
      {/* Interactive Drag Hint */}
      {interactive && !hasInteracted && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none z-10">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121216]/80 border border-white/10 backdrop-blur-md text-[11px] font-mono tracking-widest text-[#e5c388] uppercase shadow-xl animate-pulse">
            <span>‹ 360° Drag to Inspect ›</span>
          </div>
        </div>
      )}
    </div>
  );
};
