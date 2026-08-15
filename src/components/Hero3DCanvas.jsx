import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3DCanvas({ photoUrl = '/surendra.jpg' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 500;

    // Scene setup
    const scene = new THREE.Scene();

    // Camera setup
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 1000);
    camera.position.z = 6.8;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Studio & Cyberpunk Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambientLight);

    const cyanPointLight = new THREE.PointLight(0x00d2ff, 3.0, 30);
    cyanPointLight.position.set(4, 5, 5);
    scene.add(cyanPointLight);

    const magentaPointLight = new THREE.PointLight(0xff00e5, 2.5, 30);
    magentaPointLight.position.set(-4, -4, 4);
    scene.add(magentaPointLight);

    const greenBackLight = new THREE.PointLight(0x38ff13, 1.5, 25);
    greenBackLight.position.set(0, 3, -4);
    scene.add(greenBackLight);

    // Master Group for 3D card and satellites
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // Create Composite Texture: User Portrait + Cyberpunk Glass HUD
    const compositeCanvas = document.createElement('canvas');
    compositeCanvas.width = 600;
    compositeCanvas.height = 800;
    const ctx = compositeCanvas.getContext('2d');

    // Load User Portrait
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = photoUrl;

    const dynamicTexture = new THREE.CanvasTexture(compositeCanvas);
    dynamicTexture.minFilter = THREE.LinearFilter;
    dynamicTexture.magFilter = THREE.LinearFilter;

    img.onload = () => {
      // 1. Fill base dark gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, 800);
      bgGrad.addColorStop(0, '#0c0e12');
      bgGrad.addColorStop(1, '#111318');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 600, 800);

      // 2. Draw user photo (aspect fit/cover nicely in frame)
      const photoWidth = 540;
      const photoHeight = 620;
      const photoX = 30;
      const photoY = 70;

      // Rounded rectangle clipping path for photo
      ctx.save();
      ctx.beginPath();
      const radius = 24;
      ctx.moveTo(photoX + radius, photoY);
      ctx.lineTo(photoX + photoWidth - radius, photoY);
      ctx.quadraticCurveTo(photoX + photoWidth, photoY, photoX + photoWidth, photoY + radius);
      ctx.lineTo(photoX + photoWidth, photoY + photoHeight - radius);
      ctx.quadraticCurveTo(photoX + photoWidth, photoY + photoHeight, photoX + photoWidth - radius, photoY + photoHeight);
      ctx.lineTo(photoX + radius, photoY + photoHeight);
      ctx.quadraticCurveTo(photoX, photoY + photoHeight, photoX, photoY + photoHeight - radius);
      ctx.lineTo(photoX, photoY + radius);
      ctx.quadraticCurveTo(photoX, photoY, photoX + radius, photoY);
      ctx.closePath();
      ctx.clip();

      ctx.drawImage(img, photoX, photoY, photoWidth, photoHeight);

      // Subtle cybernetic gradient overlay on bottom of photo
      const overlayGrad = ctx.createLinearGradient(0, photoY + 300, 0, photoY + photoHeight);
      overlayGrad.addColorStop(0, 'rgba(12, 14, 18, 0)');
      overlayGrad.addColorStop(0.7, 'rgba(12, 14, 18, 0.7)');
      overlayGrad.addColorStop(1, 'rgba(12, 14, 18, 0.95)');
      ctx.fillStyle = overlayGrad;
      ctx.fillRect(photoX, photoY, photoWidth, photoHeight);

      ctx.restore();

      // 3. Cyber HUD Frame & Corner Brackets
      ctx.strokeStyle = '#00d2ff';
      ctx.lineWidth = 4;
      ctx.strokeRect(20, 20, 560, 760);

      // Corner Tech Accents
      const cornerSize = 40;
      ctx.fillStyle = '#00d2ff';
      // Top-Left
      ctx.fillRect(16, 16, cornerSize, 8);
      ctx.fillRect(16, 16, 8, cornerSize);
      // Top-Right
      ctx.fillRect(584 - cornerSize, 16, cornerSize, 8);
      ctx.fillRect(576, 16, 8, cornerSize);
      // Bottom-Left
      ctx.fillRect(16, 776, cornerSize, 8);
      ctx.fillRect(16, 784 - cornerSize, 8, cornerSize);
      // Bottom-Right
      ctx.fillRect(584 - cornerSize, 776, cornerSize, 8);
      ctx.fillRect(576, 784 - cornerSize, 8, cornerSize);

      // 4. Header Badge
      ctx.fillStyle = '#a5e7ff';
      ctx.font = 'bold 20px "JetBrains Mono", monospace';
      ctx.fillText('> SURENDRA_DEV // ID_NODE', 40, 52);

      // Top Status Pill
      ctx.fillStyle = '#38ff13';
      ctx.beginPath();
      ctx.arc(525, 46, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = 'bold 15px "JetBrains Mono", monospace';
      ctx.fillText('ONLINE', 540, 51);

      // 5. Bottom Cyber Info Overlay
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 30px "Lexend", sans-serif';
      ctx.fillText('Surendra Appanagiri', 44, 690);

      ctx.fillStyle = '#fface8';
      ctx.font = 'bold 18px "JetBrains Mono", monospace';
      ctx.fillText('PYTHON FULL STACK & AI ENGINEER', 44, 725);

      // Mini Tech Badges
      ctx.fillStyle = '#00d2ff';
      ctx.font = '14px "JetBrains Mono", monospace';
      ctx.fillText('[DJANGO] [REACT] [AWS] [AI/ML]', 44, 755);

      dynamicTexture.needsUpdate = true;
    };

    // Card Back Texture (Cyber Grid)
    const backCanvas = document.createElement('canvas');
    backCanvas.width = 512;
    backCanvas.height = 700;
    const bCtx = backCanvas.getContext('2d');
    bCtx.fillStyle = '#0c0e12';
    bCtx.fillRect(0, 0, 512, 700);

    bCtx.strokeStyle = 'rgba(0, 210, 255, 0.2)';
    bCtx.lineWidth = 1.5;
    for (let i = 30; i < 512; i += 30) {
      bCtx.beginPath();
      bCtx.moveTo(i, 0);
      bCtx.lineTo(i, 700);
      bCtx.stroke();
    }
    for (let j = 30; j < 700; j += 30) {
      bCtx.beginPath();
      bCtx.moveTo(0, j);
      bCtx.lineTo(512, j);
      bCtx.stroke();
    }

    bCtx.fillStyle = '#a5e7ff';
    bCtx.font = 'bold 24px "JetBrains Mono", monospace';
    bCtx.fillText('// ARCHITECTURE CORE', 40, 80);

    bCtx.fillStyle = '#e2e2e8';
    bCtx.font = '16px "JetBrains Mono", monospace';
    bCtx.fillText('• Python & Django REST Framework', 40, 140);
    bCtx.fillText('• React JS & Three.js 3D', 40, 190);
    bCtx.fillText('• Machine Learning & NLP', 40, 240);
    bCtx.fillText('• AWS Cloud & Brevo CRM', 40, 290);
    bCtx.fillText('• MySQL, MongoDB, PostgreSQL', 40, 340);

    bCtx.fillStyle = '#38ff13';
    bCtx.fillText('> STATUS: READY FOR NEW MISSIONS', 40, 420);

    const backTexture = new THREE.CanvasTexture(backCanvas);

    // 3D Card Geometry (Sleek Beveled proportions)
    const cardGeometry = new THREE.BoxGeometry(3.1, 4.2, 0.12);
    const cardMaterials = [
      new THREE.MeshPhysicalMaterial({ color: 0x1a1c20, metalness: 0.8, roughness: 0.2 }),
      new THREE.MeshPhysicalMaterial({ color: 0x1a1c20, metalness: 0.8, roughness: 0.2 }),
      new THREE.MeshPhysicalMaterial({ color: 0x1a1c20, metalness: 0.8, roughness: 0.2 }),
      new THREE.MeshPhysicalMaterial({ color: 0x1a1c20, metalness: 0.8, roughness: 0.2 }),
      new THREE.MeshPhysicalMaterial({
        map: dynamicTexture,
        metalness: 0.35,
        roughness: 0.25,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
      }), // Front (Surendra's photo + HUD)
      new THREE.MeshPhysicalMaterial({
        map: backTexture,
        metalness: 0.7,
        roughness: 0.3,
      }), // Back
    ];

    const cardMesh = new THREE.Mesh(cardGeometry, cardMaterials);
    masterGroup.add(cardMesh);

    // Holographic Orbiting Cyber Ring 1 (Electric Blue)
    const ringGeo1 = new THREE.TorusGeometry(2.7, 0.02, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x00d2ff, transparent: true, opacity: 0.65 });
    const ringMesh1 = new THREE.Mesh(ringGeo1, ringMat1);
    ringMesh1.rotation.x = Math.PI / 3.2;
    masterGroup.add(ringMesh1);

    // Holographic Orbiting Cyber Ring 2 (Vivid Magenta)
    const ringGeo2 = new THREE.TorusGeometry(3.0, 0.018, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xff00e5, transparent: true, opacity: 0.5 });
    const ringMesh2 = new THREE.Mesh(ringGeo2, ringMat2);
    ringMesh2.rotation.y = Math.PI / 3.5;
    masterGroup.add(ringMesh2);

    // Glowing Holographic Particle Cloud
    const particleCount = 60;
    const particleGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 8.5;
      posArray[i + 1] = (Math.random() - 0.5) * 8.5;
      posArray[i + 2] = (Math.random() - 0.5) * 4.5;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.08,
      color: 0x00d2ff,
      transparent: true,
      opacity: 0.8,
    });
    const particlePoints = new THREE.Points(particleGeo, particleMat);
    masterGroup.add(particlePoints);

    // Mouse Interaction Tracking
    let targetRotationX = 0;
    let targetRotationY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      mouseX = (x / rect.width) * 2 - 1;
      mouseY = -(y / rect.height) * 2 + 1;
      targetRotationY = mouseX * 0.45;
      targetRotationX = -mouseY * 0.45;
    };

    container.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    const clock = new THREE.Clock();

    function animate() {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth floating oscillation
      cardMesh.position.y = Math.sin(elapsedTime * 1.6) * 0.14;

      // Smooth mouse tilt interpolation + subtle idle wobble
      masterGroup.rotation.y += (targetRotationY - masterGroup.rotation.y + Math.sin(elapsedTime * 0.6) * 0.08) * 0.05;
      masterGroup.rotation.x += (targetRotationX - masterGroup.rotation.x) * 0.05;

      // Rotate cyber rings
      ringMesh1.rotation.z += 0.009;
      ringMesh2.rotation.x += 0.007;

      // Rotate particle cloud
      particlePoints.rotation.y = elapsedTime * 0.035;

      renderer.render(scene, camera);
    }

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [photoUrl]);

  return (
    <div className="w-full h-full relative flex items-center justify-center">
      <div
        ref={containerRef}
        className="w-full h-full min-h-[420px] md:min-h-[520px] cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}
