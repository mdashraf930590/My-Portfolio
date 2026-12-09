"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function NeuralCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = 0;
    let isVisible = true;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 100);
      camera.position.z = 11.5;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);

      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      const isCompact = width < 768;
      const nodeCount = isCompact ? 42 : 68;
      const positions = new Float32Array(nodeCount * 3);
      const colors = new Float32Array(nodeCount * 3);
      const baseNodes: THREE.Vector3[] = [];

      const cobalt = new THREE.Color("#2563eb");
      const indigo = new THREE.Color("#4f46e5");
      const sky = new THREE.Color("#0284c7");

      for (let i = 0; i < nodeCount; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const radius = 3.8 + (i % 5) * 0.72;

        const x = radius * Math.sin(phi) * Math.cos(theta) * 1.45;
        const y = radius * Math.sin(phi) * Math.sin(theta) * 0.92;
        const z = radius * Math.cos(phi) * 0.85;

        baseNodes.push(new THREE.Vector3(x, y, z));
        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        const paletteColor = i % 3 === 0 ? sky : i % 3 === 1 ? indigo : cobalt;
        colors[i * 3] = paletteColor.r;
        colors[i * 3 + 1] = paletteColor.g;
        colors[i * 3 + 2] = paletteColor.b;
      }

      const pointsGeo = new THREE.BufferGeometry();
      pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      pointsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      const pointsMat = new THREE.PointsMaterial({
        size: isCompact ? 0.11 : 0.125,
        vertexColors: true,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      });

      const points = new THREE.Points(pointsGeo, pointsMat);
      group.add(points);

      const linePositions: number[] = [];
      const lineColors: number[] = [];
      const maxDist = 2.85;

      for (let i = 0; i < nodeCount; i++) {
        let connections = 0;
        for (let j = i + 1; j < nodeCount; j++) {
          const dist = baseNodes[i].distanceTo(baseNodes[j]);
          if (dist < maxDist && connections < 4) {
            connections++;
            linePositions.push(
              baseNodes[i].x,
              baseNodes[i].y,
              baseNodes[i].z,
              baseNodes[j].x,
              baseNodes[j].y,
              baseNodes[j].z
            );
            const alpha = Math.max(0.25, 1 - dist / maxDist);
            lineColors.push(
              0.15 * alpha,
              0.39 * alpha,
              0.92 * alpha,
              0.31 * alpha,
              0.27 * alpha,
              0.9 * alpha
            );
          }
        }
      }

      const linesGeo = new THREE.BufferGeometry();
      linesGeo.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(linePositions, 3)
      );
      linesGeo.setAttribute(
        "color",
        new THREE.Float32BufferAttribute(lineColors, 3)
      );

      const linesMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.2,
        depthWrite: false,
      });

      const lines = new THREE.LineSegments(linesGeo, linesMat);
      group.add(lines);

      const coreGeo = new THREE.IcosahedronGeometry(2.1, 1);
      const coreEdges = new THREE.EdgesGeometry(coreGeo);
      const coreMat = new THREE.LineBasicMaterial({
        color: "#4f46e5",
        transparent: true,
        opacity: 0.12,
      });
      const coreMesh = new THREE.LineSegments(coreEdges, coreMat);
      group.add(coreMesh);

      let targetX = 0;
      let targetY = 0;
      const handlePointerMove = (e: PointerEvent) => {
        if (prefersReducedMotion) return;
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
        const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
        targetX = nx * 0.22;
        targetY = -ny * 0.16;
      };

      window.addEventListener("pointermove", handlePointerMove, { passive: true });

      const handleResize = () => {
        if (!renderer || !container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (prefersReducedMotion) {
          renderer.render(scene, camera);
        }
      };

      window.addEventListener("resize", handleResize);

      const observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
        },
        { threshold: 0.01 }
      );
      observer.observe(container);

      group.rotation.y = 0.35;
      group.rotation.x = 0.14;
      renderer.render(scene, camera);

      const clock = new THREE.Clock();
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        if (!isVisible || prefersReducedMotion || !renderer) return;

        const elapsed = clock.getElapsedTime();
        group.rotation.y = 0.35 + elapsed * 0.055 + (targetX - group.rotation.y * 0.08) * 0.25;
        group.rotation.x = 0.14 + Math.sin(elapsed * 0.25) * 0.06 + targetY * 0.35;
        coreMesh.rotation.y = -elapsed * 0.09;
        coreMesh.rotation.z = elapsed * 0.04;

        renderer.render(scene, camera);
      };

      if (!prefersReducedMotion) {
        animate();
      }

      return () => {
        cancelAnimationFrame(animationFrameId);
        observer.disconnect();
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("resize", handleResize);
        pointsGeo.dispose();
        pointsMat.dispose();
        linesGeo.dispose();
        linesMat.dispose();
        coreGeo.dispose();
        coreEdges.dispose();
        coreMat.dispose();
        renderer?.dispose();
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-75"
    />
  );
}
