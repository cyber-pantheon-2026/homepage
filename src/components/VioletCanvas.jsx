import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createSoftGlowTexture(innerColor, midColor) {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.35, midColor);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createButterflyTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.translate(size / 2, size / 2);

  // Left & right golden luminous wings
  const drawWing = (dir) => {
    ctx.save();
    ctx.scale(dir, 1);
    const grad = ctx.createRadialGradient(10, -4, 2, 12, 0, 26);
    grad.addColorStop(0, 'rgba(255, 250, 224, 0.98)');
    grad.addColorStop(0.45, 'rgba(247, 223, 164, 0.85)');
    grad.addColorStop(0.85, 'rgba(223, 192, 123, 0.35)');
    grad.addColorStop(1, 'rgba(223, 192, 123, 0)');
    ctx.fillStyle = grad;

    // Upper wing
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(10, -24, 28, -22, 24, -2);
    ctx.bezierCurveTo(20, 6, 8, 4, 0, 0);
    ctx.fill();

    // Lower wing
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.bezierCurveTo(16, 4, 22, 20, 8, 22);
    ctx.bezierCurveTo(2, 22, 0, 10, 0, 2);
    ctx.fill();
    ctx.restore();
  };

  drawWing(1);
  drawWing(-1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function VioletCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let animationId = 0;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.z = 26;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const goldGlowTex = createSoftGlowTexture('rgba(255,250,232,1)', 'rgba(247,223,164,0.45)');
    const violetGlowTex = createSoftGlowTexture('rgba(237,229,255,0.95)', 'rgba(167,139,250,0.42)');
    const butterflyTex = createButterflyTexture();

    // Layer 1: Starlight & Violet Mist Particles
    const starCount = 260;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    const starSpeeds = new Float32Array(starCount);
    for (let i = 0; i < starCount; i += 1) {
      starPos[i * 3] = (Math.random() - 0.5) * 62;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 40;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 28 - 4;
      starSpeeds[i] = 0.25 + Math.random() * 0.7;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.65,
      map: violetGlowTex,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // Layer 2: Champagne-Gold Dust Motes
    const dustCount = 120;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      dustPos[i * 3] = (Math.random() - 0.5) * 52;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 34;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 18;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.82,
      map: goldGlowTex,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Layer 3: Golden Butterflies drifting gracefully upward
    const butterflyGroup = new THREE.Group();
    const butterflies = [];
    const butterflyGeo = new THREE.PlaneGeometry(0.95, 0.95);
    const butterflyCount = 22;

    for (let i = 0; i < butterflyCount; i += 1) {
      const mat = new THREE.MeshBasicMaterial({
        map: butterflyTex,
        transparent: true,
        opacity: 0.48 + Math.random() * 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const mesh = new THREE.Mesh(butterflyGeo, mat);
      const scale = 0.65 + Math.random() * 0.75;
      mesh.scale.set(scale, scale, scale);
      mesh.position.set(
        (Math.random() - 0.5) * 44,
        (Math.random() - 0.5) * 28,
        (Math.random() - 0.5) * 14
      );
      butterflyGroup.add(mesh);
      butterflies.push({
        mesh,
        phase: Math.random() * Math.PI * 2,
        speedY: 0.012 + Math.random() * 0.018,
        swayAmp: 0.015 + Math.random() * 0.025,
        flapSpeed: 4.5 + Math.random() * 3.5,
      });
    }
    scene.add(butterflyGroup);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      mouse.x += (mouse.targetX - mouse.x) * 0.035;
      mouse.y += (mouse.targetY - mouse.y) * 0.035;

      camera.position.x = mouse.x * 1.4;
      camera.position.y = mouse.y * 0.9;
      camera.lookAt(0, 0, 0);

      // Gentle starlight drift
      const sArr = starGeo.attributes.position.array;
      for (let i = 0; i < starCount; i += 1) {
        sArr[i * 3 + 1] += 0.005 * starSpeeds[i];
        if (sArr[i * 3 + 1] > 20) sArr[i * 3 + 1] = -20;
      }
      starGeo.attributes.position.needsUpdate = true;
      starPoints.rotation.y = elapsed * 0.015;

      // Golden dust orbit
      dustPoints.rotation.y = -elapsed * 0.022;
      dustPoints.position.y = Math.sin(elapsed * 0.4) * 0.45;

      // Golden butterflies flutter & ascent
      for (let i = 0; i < butterflies.length; i += 1) {
        const b = butterflies[i];
        b.mesh.position.y += b.speedY;
        b.mesh.position.x += Math.sin(elapsed * 0.9 + b.phase) * b.swayAmp;
        b.mesh.rotation.z = Math.sin(elapsed * 1.4 + b.phase) * 0.25;
        b.mesh.rotation.y = Math.sin(elapsed * b.flapSpeed + b.phase) * 0.65;
        if (b.mesh.position.y > 16) {
          b.mesh.position.y = -16;
          b.mesh.position.x = (Math.random() - 0.5) * 44;
        }
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      starGeo.dispose();
      starMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      butterflyGeo.dispose();
      butterflies.forEach((b) => b.mesh.material.dispose());
      goldGlowTex.dispose();
      violetGlowTex.dispose();
      butterflyTex.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="violet-canvas-layer" aria-hidden="true" />;
}
