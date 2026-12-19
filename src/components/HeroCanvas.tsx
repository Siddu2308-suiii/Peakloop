"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 9.6);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Minimal Architectural Mountain Peak Wireframe
    const mountainGeo = new THREE.ConeGeometry(2.5, 3.1, 5, 3);
    const mountainEdges = new THREE.EdgesGeometry(mountainGeo);
    const mountainLines = new THREE.LineSegments(
      mountainEdges,
      new THREE.LineBasicMaterial({
        color: 0xe4e4e7,
        transparent: true,
        opacity: 0.16,
      })
    );
    mountainLines.position.set(0, -0.35, -0.6);
    rootGroup.add(mountainLines);

    // Subtle dark-slate inverted reflection peak
    const reflectionEdges = new THREE.EdgesGeometry(
      new THREE.ConeGeometry(2.1, 2.5, 5, 2)
    );
    const reflectionLines = new THREE.LineSegments(
      reflectionEdges,
      new THREE.LineBasicMaterial({
        color: 0x71717a,
        transparent: true,
        opacity: 0.2,
      })
    );
    reflectionLines.rotation.x = Math.PI;
    reflectionLines.position.set(0, -1.85, -0.6);
    rootGroup.add(reflectionLines);

    // 2. Parametric 3D Infinity Ribbon (brushed platinum + subtle sage tint)
    const curvePoints: THREE.Vector3[] = [];
    const segments = 120;
    for (let i = 0; i < segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      const scale = 3.0;
      const denom = 1 + Math.sin(angle) * Math.sin(angle);
      const x = (scale * Math.cos(angle)) / denom;
      const y = ((scale * Math.sin(angle) * Math.cos(angle)) / denom) * 1.15;
      const z = Math.sin(angle * 2) * 0.6;
      curvePoints.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(curvePoints, true);

    const tubeGeo = new THREE.TubeGeometry(curve, 180, 0.048, 12, true);
    const tubeMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      emissive: 0x3f6251,
      emissiveIntensity: 0.25,
      metalness: 0.65,
      roughness: 0.28,
      transparent: true,
      opacity: 0.88,
    });
    const infinityMesh = new THREE.Mesh(tubeGeo, tubeMat);
    infinityMesh.rotation.x = 0.22;
    infinityMesh.position.y = 0.1;
    rootGroup.add(infinityMesh);

    const haloGeo = new THREE.TubeGeometry(curve, 120, 0.12, 8, true);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xa1a1aa,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.rotation.x = 0.22;
    haloMesh.position.y = 0.1;
    rootGroup.add(haloMesh);

    // 3. Fine Graphite & Pearl Dust Particles
    const particleCount = 190;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      if (i < 100) {
        const pt = curve.getPoint((i / 100) % 1);
        positions[i * 3] = pt.x + (Math.random() - 0.5) * 0.4;
        positions[i * 3 + 1] = pt.y + (Math.random() - 0.5) * 0.4;
        positions[i * 3 + 2] = pt.z + (Math.random() - 0.5) * 0.4;
      } else {
        positions[i * 3] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
      }
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particlesMat = new THREE.PointsMaterial({
      color: 0xd4d4d8,
      size: 0.035,
      transparent: true,
      opacity: 0.45,
    });
    const particleField = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particleField);

    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);
    const keyLight = new THREE.PointLight(0xf4f4f5, 3.2, 22);
    keyLight.position.set(2.5, 2.5, 4.5);
    scene.add(keyLight);

    const updatePositionForViewport = () => {
      const w = container.clientWidth || window.innerWidth;
      rootGroup.position.x = w >= 1024 ? 2.15 : 0;
      rootGroup.scale.setScalar(w < 640 ? 0.65 : 0.92);
    };
    updatePositionForViewport();

    let targetMouseX = 0;
    let targetMouseY = 0;
    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.55;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updatePositionForViewport();
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        infinityMesh.rotation.y = Math.sin(t * 0.3) * 0.22;
        haloMesh.rotation.y = Math.sin(t * 0.3) * 0.22;
        mountainLines.rotation.y = t * 0.1;
        reflectionLines.rotation.y = -t * 0.1;
        particleField.rotation.z = t * 0.03;

        rootGroup.rotation.y +=
          (targetMouseX - rootGroup.rotation.y) * 0.04;
        rootGroup.rotation.x +=
          (-targetMouseY - rootGroup.rotation.x) * 0.04;
      }
      renderer?.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      mountainGeo.dispose();
      mountainEdges.dispose();
      reflectionEdges.dispose();
      tubeGeo.dispose();
      tubeMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-75"
    />
  );
}
