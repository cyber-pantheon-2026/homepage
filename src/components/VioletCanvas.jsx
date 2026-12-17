import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { fullscreenVert, inkBgFrag, moteFrag, moteVert } from './violetShaders';

function createBrassButterflyTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.translate(size / 2, size / 2);

  const drawWing = (dir) => {
    ctx.save();
    ctx.scale(dir, 1);
    const grad = ctx.createRadialGradient(10, -4, 2, 12, 0, 26);
    grad.addColorStop(0, 'rgba(236, 215, 166, 0.96)');
    grad.addColorStop(0.5, 'rgba(195, 157, 87, 0.78)');
    grad.addColorStop(0.88, 'rgba(158, 122, 60, 0.28)');
    grad.addColorStop(1, 'rgba(158, 122, 60, 0)');
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(10, -24, 28, -22, 24, -2);
    ctx.bezierCurveTo(20, 6, 8, 4, 0, 0);
    ctx.fill();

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

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lowPower =
      (navigator.hardwareConcurrency || 8) <= 4 ||
      (navigator.deviceMemory || 8) <= 4 ||
      Boolean(navigator.connection?.saveData);

    let animationId = 0;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: false,
        antialias: false,
        powerPreference: 'low-power',
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.5));
    renderer.autoClear = false;
    container.appendChild(renderer.domElement);

    const LIGHT = new THREE.Vector2(-0.9, 0.65);
    const RAY_DIR = -0.6;

    // Pass 1: Ink-in-water & upper-left window god-rays background
    const bgScene = new THREE.Scene();
    const bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const bgGeo = new THREE.PlaneGeometry(2, 2);
    const bgMat = new THREE.ShaderMaterial({
      vertexShader: fullscreenVert,
      fragmentShader: inkBgFrag,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        uRes: { value: new THREE.Vector2() },
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2() },
        uLight: { value: LIGHT },
        uRayDir: { value: RAY_DIR },
      },
    });
    const bgMesh = new THREE.Mesh(bgGeo, bgMat);
    bgMesh.frustumCulled = false;
    bgScene.add(bgMesh);

    // Foreground scene (motes + scarce brass butterflies)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.z = 26;

    // Pass 2: GPU-drifted dust motes illuminated inside light shafts
    const MOTES = lowPower ? 90 : 180;
    const mGeo = new THREE.BufferGeometry();
    const mPos = new Float32Array(MOTES * 3);
    const mSeed = new Float32Array(MOTES);
    for (let i = 0; i < MOTES; i += 1) {
      mPos[i * 3] = (Math.random() - 0.5) * 50;
      mPos[i * 3 + 1] = (Math.random() - 0.5) * 32;
      mPos[i * 3 + 2] = (Math.random() - 0.5) * 16;
      mSeed[i] = Math.random();
    }
    mGeo.setAttribute('position', new THREE.BufferAttribute(mPos, 3));
    mGeo.setAttribute('aSeed', new THREE.BufferAttribute(mSeed, 1));
    const mMat = new THREE.ShaderMaterial({
      vertexShader: moteVert,
      fragmentShader: moteFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
        uAspect: { value: window.innerWidth / window.innerHeight },
        uLight: { value: LIGHT },
        uRayDir: { value: RAY_DIR },
        uColor: { value: new THREE.Color(1.0, 0.86, 0.62) },
      },
    });
    const motePoints = new THREE.Points(mGeo, mMat);
    scene.add(motePoints);

    // Pass 3: Scarce brass butterflies (NormalBlending, subtle & slow)
    const butterflyTex = createBrassButterflyTexture();
    const butterflyGeo = new THREE.PlaneGeometry(0.9, 0.9);
    const butterflyGroup = new THREE.Group();
    const butterflies = [];
    const butterflyCount = lowPower ? 4 : 7;

    for (let i = 0; i < butterflyCount; i += 1) {
      const mat = new THREE.MeshBasicMaterial({
        map: butterflyTex,
        transparent: true,
        opacity: 0.35 + Math.random() * 0.2,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });
      const mesh = new THREE.Mesh(butterflyGeo, mat);
      const scale = 0.65 + Math.random() * 0.55;
      mesh.scale.set(scale, scale, scale);
      mesh.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 26,
        (Math.random() - 0.5) * 12
      );
      butterflyGroup.add(mesh);
      butterflies.push({
        mesh,
        phase: Math.random() * Math.PI * 2,
        speedY: (0.01 + Math.random() * 0.015) * 0.6,
        swayAmp: 0.012 + Math.random() * 0.018,
        flapSpeed: 3.4 + Math.random() * 2.4,
      });
    }
    scene.add(butterflyGroup);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const renderFrame = (t) => {
      bgMat.uniforms.uTime.value = t;
      mMat.uniforms.uTime.value = t;
      bgMat.uniforms.uMouse.value.set(mouse.x, mouse.y);
      renderer.clear();
      renderer.render(bgScene, bgCam);
      renderer.render(scene, camera);
    };

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.getDrawingBufferSize(bgMat.uniforms.uRes.value);
      mMat.uniforms.uAspect.value = w / h;
      if (reduceMotion.matches) {
        renderFrame(42.0);
      }
    };
    resize();
    window.addEventListener('resize', resize);

    if (reduceMotion.matches) {
      renderFrame(42.0);
    } else {
      let last = 0;
      const minDt = lowPower ? 1000 / 30 : 0;
      const loop = (now) => {
        animationId = requestAnimationFrame(loop);
        if (document.hidden || now - last < minDt) return;
        last = now;
        const elapsed = now / 1000;

        mouse.x += (mouse.targetX - mouse.x) * 0.035;
        mouse.y += (mouse.targetY - mouse.y) * 0.035;
        camera.position.x = mouse.x * 0.8;
        camera.position.y = mouse.y * 0.5;
        camera.lookAt(0, 0, 0);

        for (let i = 0; i < butterflies.length; i += 1) {
          const b = butterflies[i];
          b.mesh.position.y += b.speedY;
          b.mesh.position.x += Math.sin(elapsed * 0.8 + b.phase) * b.swayAmp;
          b.mesh.rotation.z = Math.sin(elapsed * 1.1 + b.phase) * 0.22;
          b.mesh.rotation.y = Math.sin(elapsed * b.flapSpeed + b.phase) * 0.58;
          if (b.mesh.position.y > 15) {
            b.mesh.position.y = -15;
            b.mesh.position.x = (Math.random() - 0.5) * 40;
          }
        }

        renderFrame(elapsed);
      };
      animationId = requestAnimationFrame(loop);
    }

    const onMotionChange = () => window.location.reload();
    reduceMotion.addEventListener?.('change', onMotionChange);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resize);
      reduceMotion.removeEventListener?.('change', onMotionChange);
      bgGeo.dispose();
      bgMat.dispose();
      mGeo.dispose();
      mMat.dispose();
      butterflyGeo.dispose();
      butterflies.forEach((b) => b.mesh.material.dispose());
      butterflyTex.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="violet-canvas-layer" aria-hidden="true" />;
}
