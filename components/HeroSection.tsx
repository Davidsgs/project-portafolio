"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    camera.position.z = 25;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    const size = 60;
    const divisions = 150;

    const geometry = new THREE.PlaneGeometry(size, size, divisions, divisions);

    const material = new THREE.PointsMaterial({
      size: 0.1, // Increased from 0.05
      vertexColors: true,
      transparent: true,
      opacity: 1.0, // Solid particle strength, blending handles glow
      blending: THREE.AdditiveBlending,
    });

    const positions = geometry.attributes.position;
    const colors = [];

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);

      const mix = (x + size / 2) / size;

      // Color interpolation: Cyan on left to Purple on right exactly like the image
      const r = 0.0 + mix * 0.3;     // 0.0 (Cyan) -> 0.3 (Purple)
      const g = 0.95 - mix * 0.95;   // 0.95 (Cyan) -> 0.0 (Purple)
      const b = 1.0 - mix * 0.2;     // 1.0 (Cyan) -> 0.8 (Purple)

      colors.push(r, g, b);
    }

    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

    const mesh = new THREE.Points(geometry, material);

    // Tilt the mesh backwards to give it that 3D ocean-wave perspective
    mesh.rotation.x = -Math.PI / 3;
    mesh.position.y = -5; // Move down a bit so the waves rise from the bottom

    scene.add(mesh);

    const mouse = { x: 0, y: 0 };

    const onMouseMove = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", onMouseMove);

    let time = 0;
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const pos = geometry.attributes.position;

      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);

        // Smoother, taller waves matching the fluid look of the image
        const wave = Math.sin(x * 0.2 + time * 0.8) + Math.cos(y * 0.2 + time * 0.8);

        const dx = x - mouse.x * 30;
        const dy = y - mouse.y * 30;

        const dist = Math.sqrt(dx * dx + dy * dy);

        const mouseForce = Math.exp(-dist * 0.15) * 4;

        pos.setZ(i, wave * 1.5 + mouseForce);
      }

      pos.needsUpdate = true;
      time += 0.015;

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(animationFrameId);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section id="hero" style={{ height: "100vh", position: "relative", alignItems: "center", padding: 0, overflow: "hidden" }}>
      {/* Background Canvas */}
      <canvas id="bg" ref={canvasRef}></canvas>

      {/* Hero Content */}
      <div className="content">
        <h1>Mi Portfolio</h1>
        <p style={{ fontSize: "20px", opacity: 0.8, marginTop: "10px" }}>Software Developer</p>
      </div>
    </section>
  );
}
