import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface InteractiveBottle3DProps {
  className?: string;
  autoRotateSpeed?: number;
  interactive?: boolean;
  scrollRotationFactor?: number;
  highlightAngle?: number;
  accentColor?: string;
  fragranceName?: string;
  engravedText?: string;
  sprayTrigger?: number; // increments to trigger spray mist
  onRotationChange?: (degrees: number) => void;
  mode?: 'showcase' | 'hero' | 'minimal' | 'finale';
}

export const InteractiveBottle3D: React.FC<InteractiveBottle3DProps> = ({
  className = '',
  autoRotateSpeed = 0.5,
  interactive = true,
  scrollRotationFactor = 1,
  highlightAngle = 0,
  accentColor = '#E29578',
  fragranceName = 'ROSE SOLAIRE',
  engravedText = '',
  sprayTrigger = 0,
  onRotationChange,
  mode = 'showcase',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const prevMouseXRef = useRef(0);
  const targetRotationYRef = useRef(0);
  const currentRotationYRef = useRef(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const sprayBurstRef = useRef<(() => void) | null>(null);

  // Trigger spray mist whenever sprayTrigger prop increments
  useEffect(() => {
    if (sprayTrigger > 0 && sprayBurstRef.current) {
      sprayBurstRef.current();
    }
  }, [sprayTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene Setup
    const scene = new THREE.Scene();
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, mode === 'hero' ? 4.6 : mode === 'finale' ? 4.0 : 4.3);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Group for entire bottle assembly
    const bottleGroup = new THREE.Group();
    scene.add(bottleGroup);

    // Create high-resolution procedural label texture on warm ivory paper with 24k gold foil
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Warm ivory luxury handmade cotton rag paper
      ctx.fillStyle = '#FAF7F2';
      ctx.fillRect(0, 0, 1024, 1024);

      // Delicate gold foil outer border
      ctx.strokeStyle = '#C9A86A';
      ctx.lineWidth = 6;
      ctx.strokeRect(40, 40, 944, 944);

      ctx.strokeStyle = 'rgba(201, 168, 106, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(52, 52, 920, 920);

      // Corner flourishes
      ctx.fillStyle = '#C9A86A';
      ctx.fillRect(40, 40, 20, 20);
      ctx.fillRect(964, 40, 20, 20);
      ctx.fillRect(40, 964, 20, 20);
      ctx.fillRect(964, 964, 20, 20);

      // Typography
      ctx.textAlign = 'center';
      
      // Brand Title
      ctx.fillStyle = '#9F7E44';
      ctx.font = 'bold 54px "Cinzel", "Playfair Display", Georgia, serif';
      ctx.letterSpacing = '14px';
      ctx.fillText('MAISON D’ORPHÉE', 512, 270);

      // Subtitle
      ctx.fillStyle = '#6B6358';
      ctx.font = '30px "Cinzel", Georgia, serif';
      ctx.letterSpacing = '7px';
      ctx.fillText('HAUTE PARFUMERIE · GRASSE', 512, 340);

      // Fine Gold Divider Line
      ctx.strokeStyle = '#C9A86A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(340, 400);
      ctx.lineTo(684, 400);
      ctx.stroke();

      // Diamond ornament in divider center
      ctx.fillStyle = '#C9A86A';
      ctx.beginPath();
      ctx.moveTo(512, 394);
      ctx.lineTo(518, 400);
      ctx.lineTo(512, 406);
      ctx.lineTo(506, 400);
      ctx.fill();

      // Fragrance Name
      ctx.fillStyle = '#1C1917';
      ctx.font = 'italic 70px "Cormorant Garamond", "Playfair Display", Georgia, serif';
      ctx.fillText(fragranceName, 512, 510);

      // Engraved Monogram / Custom Plate if present
      if (engravedText && engravedText.trim()) {
        ctx.fillStyle = 'rgba(201, 168, 106, 0.18)';
        ctx.fillRect(280, 560, 464, 70);
        ctx.strokeStyle = '#C9A86A';
        ctx.lineWidth = 2;
        ctx.strokeRect(280, 560, 464, 70);

        ctx.fillStyle = '#9F7E44';
        ctx.font = 'bold 32px "Cinzel", serif';
        ctx.letterSpacing = '6px';
        ctx.fillText(`BESPOKE: ${engravedText.toUpperCase()}`, 512, 606);
      } else {
        ctx.fillStyle = '#8C827A';
        ctx.font = '24px "JetBrains Mono", monospace';
        ctx.fillText('EXTRAIT DE PARFUM · 32% VOL', 512, 600);
        ctx.fillText('100 ML · 3.4 FL. OZ.', 512, 645);
      }

      // Origin seal
      ctx.fillStyle = '#9F7E44';
      ctx.font = '22px "Cinzel", serif';
      ctx.letterSpacing = '5px';
      ctx.fillText('GRASSE  ·  PARIS  ·  GENEVA', 512, 760);

      // Edition Serial
      ctx.fillStyle = '#A89F95';
      ctx.font = '19px "JetBrains Mono", monospace';
      ctx.fillText('RÉSERVE PRIVÉE 2026 — FLACON N° 084', 512, 830);
    }
    const labelTexture = new THREE.CanvasTexture(canvas);
    labelTexture.anisotropy = 16;

    // 1. OUTER CRYSTAL GLASS FLACON (Diamond polished heavy crystal)
    const glassGeometry = new THREE.CylinderGeometry(0.84, 0.84, 1.95, 48, 1, false);
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.96,
      opacity: 1,
      transparent: true,
      roughness: 0.02,
      ior: 1.58, // High refractive index crystal
      thickness: 0.9,
      specularIntensity: 1.0,
      specularColor: 0xffffff,
      reflectivity: 0.98,
      clearcoat: 1.0,
      clearcoatRoughness: 0.01,
      side: THREE.FrontSide,
    });
    const glassMesh = new THREE.Mesh(glassGeometry, glassMaterial);
    glassMesh.position.y = 0;
    bottleGroup.add(glassMesh);

    // 2. INNER GLOWING LIQUID COLUMN
    const liquidGeometry = new THREE.CylinderGeometry(0.74, 0.74, 1.66, 36);
    const liquidMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(accentColor),
      transmission: 0.78,
      opacity: 0.96,
      transparent: true,
      roughness: 0.05,
      ior: 1.45,
      thickness: 1.2,
      attenuationColor: new THREE.Color(accentColor),
      attenuationDistance: 0.8,
    });
    const liquidMesh = new THREE.Mesh(liquidGeometry, liquidMaterial);
    liquidMesh.position.y = -0.06;
    bottleGroup.add(liquidMesh);

    // 3. FRONT LUXURY LABEL PLATE
    const labelGeo = new THREE.CylinderGeometry(0.845, 0.845, 1.28, 32, 1, true, -Math.PI / 3.2, (2 * Math.PI) / 3.2);
    const labelMat = new THREE.MeshBasicMaterial({
      map: labelTexture,
      transparent: true,
      side: THREE.FrontSide,
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = 0;
    bottleGroup.add(labelMesh);

    // 4. BOTTLE SHOULDER & BEVELED NECK
    const shoulderGeo = new THREE.CylinderGeometry(0.36, 0.84, 0.30, 48);
    const shoulderMesh = new THREE.Mesh(shoulderGeo, glassMaterial);
    shoulderMesh.position.y = 1.12;
    bottleGroup.add(shoulderMesh);

    // 5. METALLIC 24K GOLD SPRAY COLLAR
    const collarGeo = new THREE.CylinderGeometry(0.35, 0.36, 0.34, 36);
    const goldMetallicMat = new THREE.MeshStandardMaterial({
      color: 0xE5C78B,
      metalness: 0.95,
      roughness: 0.15,
    });
    const collarMesh = new THREE.Mesh(collarGeo, goldMetallicMat);
    collarMesh.position.y = 1.40;
    bottleGroup.add(collarMesh);

    // 6. ARCHITECTURAL CAP (Warm Brushed Gold & Ivory Ring)
    const capGeo = new THREE.CylinderGeometry(0.50, 0.50, 0.78, 48);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x24201D,
      metalness: 0.3,
      roughness: 0.18,
    });
    const capMesh = new THREE.Mesh(capGeo, capMat);
    capMesh.position.y = 1.84;
    bottleGroup.add(capMesh);

    // Cap gold ring detail
    const capRingGeo = new THREE.TorusGeometry(0.505, 0.025, 16, 48);
    const capRingMesh = new THREE.Mesh(capRingGeo, goldMetallicMat);
    capRingMesh.rotation.x = Math.PI / 2;
    capRingMesh.position.y = 1.52;
    bottleGroup.add(capRingMesh);

    // Top gold coin engraved seal on cap
    const coinGeo = new THREE.CylinderGeometry(0.44, 0.44, 0.03, 32);
    const coinMesh = new THREE.Mesh(coinGeo, goldMetallicMat);
    coinMesh.position.y = 2.24;
    bottleGroup.add(coinMesh);

    // 7. AMBIENT GOLDEN SUNLIGHT PARTICLES
    const particleCount = 40;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const radius = 1.2 + Math.random() * 1.6;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 3.6;
      particlePos[i * 3] = radius * Math.cos(theta);
      particlePos[i * 3 + 1] = y;
      particlePos[i * 3 + 2] = radius * Math.sin(theta);
      particleSpeeds[i] = 0.003 + Math.random() * 0.006;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0xC9A86A,
      size: 0.04,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // 8. INTERACTIVE SPRAY MIST PARTICLES (BURST SYSTEM)
    const mistCount = 120;
    const mistGeo = new THREE.BufferGeometry();
    const mistPos = new Float32Array(mistCount * 3);
    const mistVels = new Float32Array(mistCount * 3);
    const mistAlphas = new Float32Array(mistCount);

    for (let i = 0; i < mistCount; i++) {
      mistPos[i * 3] = 0;
      mistPos[i * 3 + 1] = -10; // offscreen
      mistPos[i * 3 + 2] = 0;
      mistAlphas[i] = 0;
    }
    mistGeo.setAttribute('position', new THREE.BufferAttribute(mistPos, 3));
    const mistMat = new THREE.PointsMaterial({
      color: 0xFFF8EE,
      size: 0.06,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    const mistPoints = new THREE.Points(mistGeo, mistMat);
    scene.add(mistPoints);

    sprayBurstRef.current = () => {
      const mPos = mistGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < mistCount; i++) {
        // Start from nozzle top
        mPos[i * 3] = (Math.random() - 0.5) * 0.1;
        mPos[i * 3 + 1] = 2.2;
        mPos[i * 3 + 2] = (Math.random() - 0.5) * 0.1;

        // Radiate upwards and outwards
        const speed = 0.04 + Math.random() * 0.08;
        const angle = Math.random() * Math.PI * 2;
        const upwardSpeed = 0.03 + Math.random() * 0.06;
        mistVels[i * 3] = Math.cos(angle) * speed;
        mistVels[i * 3 + 1] = upwardSpeed;
        mistVels[i * 3 + 2] = Math.sin(angle) * speed;
        mistAlphas[i] = 1.0;
      }
      mistMat.opacity = 0.85;
      mistGeo.attributes.position.needsUpdate = true;
    };

    // STUDIO LIGHTING SETUP (Luminous, sunlit French Mediterranean ambiance)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    // Warm Sun Key Light
    const sunLight = new THREE.DirectionalLight(0xfffaed, 3.4);
    sunLight.position.set(3.5, 4.5, 3.5);
    scene.add(sunLight);

    // Soft Champagne Fill
    const fillLight = new THREE.DirectionalLight(0xf5e8d5, 2.0);
    fillLight.position.set(-3.5, 2, 2.5);
    scene.add(fillLight);

    // Golden Rim Reflection from behind
    const rimLight = new THREE.DirectionalLight(0xC9A86A, 4.0);
    rimLight.position.set(0, 3.5, -4);
    scene.add(rimLight);

    // Liquid Uplight
    const bottomLight = new THREE.PointLight(new THREE.Color(accentColor), 2.5, 6);
    bottomLight.position.set(0, -1.6, 1.2);
    scene.add(bottomLight);

    bottleGroup.position.y = -0.28;
    bottleGroup.rotation.x = 0.06;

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

    // Resize Observer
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

      // Idle auto-rotation when user is not dragging
      if (!isDraggingRef.current) {
        targetRotationYRef.current += autoRotateSpeed * 0.008;
      }

      // Smooth Lerp
      currentRotationYRef.current += (targetRotationYRef.current - currentRotationYRef.current) * 0.065;
      bottleGroup.rotation.y = currentRotationYRef.current;

      // Subtle breathing float on Y
      bottleGroup.position.y = -0.28 + Math.sin(elapsedTime * 1.6) * 0.035;

      // Animate floating gold particles
      const positions = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += particleSpeeds[i];
        if (positions[i * 3 + 1] > 2.2) {
          positions[i * 3 + 1] = -1.8;
        }
      }
      particleGeo.attributes.position.needsUpdate = true;
      particleSystem.rotation.y = elapsedTime * 0.04;

      // Animate mist burst if active
      if (mistMat.opacity > 0.01) {
        const mPos = mistGeo.attributes.position.array as Float32Array;
        for (let i = 0; i < mistCount; i++) {
          mPos[i * 3] += mistVels[i * 3];
          mPos[i * 3 + 1] += mistVels[i * 3 + 1];
          mPos[i * 3 + 2] += mistVels[i * 3 + 2];
        }
        mistGeo.attributes.position.needsUpdate = true;
        mistMat.opacity *= 0.94; // fade out smoothly
      }

      // Report rotation in degrees to parent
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
      
      scene.clear();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode, autoRotateSpeed, interactive, scrollRotationFactor, accentColor, fragranceName, engravedText]);

  return (
    <div
      ref={mountRef}
      className={`relative cursor-grab active:cursor-grabbing select-none ${className}`}
      id="three-perfume-bottle-canvas"
    >
      {/* Interactive Drag Hint */}
      {interactive && !hasInteracted && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none z-10">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#C9A86A]/40 backdrop-blur-md text-[11px] font-mono tracking-widest text-[#9F7E44] uppercase shadow-lg animate-bounce">
            <span>‹ 360° Drag to Inspect ›</span>
          </div>
        </div>
      )}
    </div>
  );
};

