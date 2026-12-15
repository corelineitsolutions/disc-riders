"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function SpinningDisc3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState<boolean>(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isSmallScreen = window.innerWidth < 768;

    if (prefersReduced || isSmallScreen) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 7.2);

    // Arena Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const blueLight = new THREE.PointLight(0x00d4ff, 18, 18);
    blueLight.position.set(-3.5, 2.2, 3);
    scene.add(blueLight);

    const orangeLight = new THREE.PointLight(0xff6b00, 18, 18);
    orangeLight.position.set(3.5, -1.8, 3);
    scene.add(orangeLight);

    const purpleLight = new THREE.PointLight(0x7c3aed, 10, 16);
    purpleLight.position.set(0, 3.5, -2);
    scene.add(purpleLight);

    // Helper to build a futuristic beveled battle disc
    const createBattleDisc = (colorHex: number, rimHex: number) => {
      const group = new THREE.Group();

      const outerRingGeo = new THREE.TorusGeometry(1.15, 0.11, 20, 64);
      const outerRingMat = new THREE.MeshStandardMaterial({
        color: rimHex,
        emissive: rimHex,
        emissiveIntensity: 0.75,
        metalness: 0.85,
        roughness: 0.2,
      });
      const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
      group.add(outerRing);

      const bladeGeo = new THREE.CylinderGeometry(1.06, 1.06, 0.09, 48);
      bladeGeo.rotateX(Math.PI / 2);
      const bladeMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.9,
        roughness: 0.25,
      });
      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      group.add(blade);

      const innerRingGeo = new THREE.TorusGeometry(0.62, 0.045, 16, 48);
      const innerRingMat = new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 1.1,
        metalness: 0.5,
        roughness: 0.2,
      });
      const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
      group.add(innerRing);

      const coreGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.14, 32);
      coreGeo.rotateX(Math.PI / 2);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: colorHex,
        emissiveIntensity: 1.4,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      group.add(core);

      return {
        group,
        geometries: [outerRingGeo, bladeGeo, innerRingGeo, coreGeo],
        materials: [outerRingMat, bladeMat, innerRingMat, coreMat],
      };
    };

    const arenaGroup = new THREE.Group();
    scene.add(arenaGroup);

    const blueDisc = createBattleDisc(0x00d4ff, 0x00d4ff);
    blueDisc.group.position.set(-1.55, 0.45, 0.2);
    blueDisc.group.rotation.set(0.45, 0.35, 0.1);
    arenaGroup.add(blueDisc.group);

    const orangeDisc = createBattleDisc(0xff6b00, 0xff6b00);
    orangeDisc.group.position.set(1.55, -0.4, -0.3);
    orangeDisc.group.rotation.set(-0.42, -0.35, -0.1);
    arenaGroup.add(orangeDisc.group);

    // Floating Neon Particles
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cBlue = new THREE.Color(0x00d4ff);
    const cOrange = new THREE.Color(0xff6b00);
    const cPurple = new THREE.Color(0x7c3aed);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;

      const palette = i % 3 === 0 ? cBlue : i % 3 === 1 ? cOrange : cPurple;
      colors[i * 3] = palette.r;
      colors[i * 3 + 1] = palette.g;
      colors[i * 3 + 2] = palette.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    const handlePointerMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      blueDisc.group.rotation.z = t * 2.1;
      blueDisc.group.position.y = 0.45 + Math.sin(t * 1.4) * 0.18;

      orangeDisc.group.rotation.z = -t * 2.25;
      orangeDisc.group.position.y = -0.4 + Math.cos(t * 1.35) * 0.18;

      arenaGroup.rotation.y += (mouseX * 0.22 - arenaGroup.rotation.y) * 0.05;
      arenaGroup.rotation.x += (-mouseY * 0.16 - arenaGroup.rotation.x) * 0.05;

      particles.rotation.y = t * 0.04;
      particles.rotation.x = Math.sin(t * 0.2) * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      [...blueDisc.geometries, ...orangeDisc.geometries, particleGeo].forEach(
        (g) => g.dispose()
      );
      [...blueDisc.materials, ...orangeDisc.materials, particleMat].forEach(
        (m) => m.dispose()
      );
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div
        className="relative w-full h-full flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <div className="relative h-64 w-64 sm:h-80 sm:w-80">
          <div className="absolute -left-6 top-6 h-40 w-40 rounded-full border-4 border-[#00D4FF]/60 shadow-[0_0_40px_rgba(0,212,255,0.45)] animate-disc-cw" />
          <div className="absolute -right-6 bottom-6 h-40 w-40 rounded-full border-4 border-[#FF6B00]/60 shadow-[0_0_40px_rgba(255,107,0,0.45)] animate-disc-ccw" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}
