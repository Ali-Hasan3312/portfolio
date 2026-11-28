"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute vec2 aUv;
  attribute vec3 aRand;
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    float u = aUv.x;
    float v = aUv.y;
    float t = uTime * 0.22;

    float y = (u - 0.5) * 7.2;
    float bend = sin(u * 3.1416 * 1.5 + t) * 1.05 + sin(u * 7.0 - t * 1.4) * 0.22;
    float twist = u * 6.2832 * 0.85 + t * 0.9 + uScroll * 4.0;
    float width = 0.62 * (0.35 + sin(u * 3.1416)) * (1.0 + uScroll * 0.6);

    vec3 p = vec3(bend + cos(twist) * v * width, y, sin(twist) * v * width);

    // organic drift + scroll dispersion
    vec3 drift = (aRand - 0.5);
    p += drift * (0.06 + uScroll * 2.2);
    p.x += sin(uTime * 0.8 + aRand.x * 20.0) * 0.015;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float edge = abs(v);
    gl_PointSize = uSize * (0.45 + aRand.y * 0.9) * (0.7 + edge * 0.6) * uPixelRatio * (1.0 / -mv.z);

    vec3 violet = vec3(0.545, 0.361, 0.965);
    vec3 azure  = vec3(0.231, 0.510, 0.965);
    vec3 cyan   = vec3(0.133, 0.827, 0.933);
    vec3 c = mix(violet, azure, smoothstep(0.0, 0.5, u));
    c = mix(c, cyan, smoothstep(0.45, 1.0, u) * 0.8 + edge * 0.25);
    vColor = c;

    float twinkle = 0.55 + 0.45 * sin(uTime * 2.0 + aRand.z * 40.0);
    float ends = smoothstep(0.0, 0.08, u) * smoothstep(1.0, 0.9, u);
    vAlpha = (0.35 + edge * 0.65) * twinkle * ends * (1.0 - uScroll * 0.9);
  }
`;

const fragmentShader = /* glsl */ `
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;

export default function ParticleRibbon() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    const pixelRatio = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 11);

    // Ribbon particles
    const U = isMobile ? 220 : 340;
    const V = isMobile ? 34 : 56;
    const count = U * V;
    const positions = new Float32Array(count * 3);
    const uvs = new Float32Array(count * 2);
    const rands = new Float32Array(count * 3);
    let i = 0;
    for (let a = 0; a < U; a++) {
      for (let b = 0; b < V; b++) {
        uvs[i * 2] = a / (U - 1) + (Math.random() - 0.5) * 0.004;
        uvs[i * 2 + 1] = (b / (V - 1)) * 2 - 1;
        rands[i * 3] = Math.random();
        rands[i * 3 + 1] = Math.random();
        rands[i * 3 + 2] = Math.random();
        i++;
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aUv", new THREE.BufferAttribute(uvs, 2));
    geometry.setAttribute("aRand", new THREE.BufferAttribute(rands, 3));

    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uSize: { value: isMobile ? 60 : 72 },
      uPixelRatio: { value: pixelRatio },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const ribbon = new THREE.Points(geometry, material);
    ribbon.frustumCulled = false;

    const group = new THREE.Group();
    group.add(ribbon);
    group.rotation.z = -0.28;
    scene.add(group);

    // Ambient dust
    const dustCount = isMobile ? 250 : 600;
    const dustPos = new Float32Array(dustCount * 3);
    for (let d = 0; d < dustCount; d++) {
      dustPos[d * 3] = (Math.random() - 0.5) * 24;
      dustPos[d * 3 + 1] = (Math.random() - 0.5) * 14;
      dustPos[d * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.025,
      color: 0x6d8bff,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    const layout = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      // Offset to the right on wide screens so the headline stays readable.
      group.position.x = w >= 1024 ? 1.1 : 0;
      group.position.y = w >= 1024 ? -0.25 : 0.6;
      const s = w < 768 ? 0.78 : 0.86;
      group.scale.setScalar(s);
    };
    layout();

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      const p = Math.min(window.scrollY / (window.innerHeight * 0.9), 1);
      uniforms.uScroll.value = p;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    onScroll();

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(mount);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();
      uniforms.uTime.value = t;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      group.rotation.y = mouse.x * 0.35 + Math.sin(t * 0.15) * 0.15;
      group.rotation.x = mouse.y * 0.18;
      dust.rotation.y = t * 0.01 + mouse.x * 0.05;
      renderer.render(scene, camera);
    };

    if (reduced) {
      uniforms.uTime.value = 4;
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      geometry.dispose();
      material.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 opacity-60 md:opacity-100" aria-hidden="true" />;
}
