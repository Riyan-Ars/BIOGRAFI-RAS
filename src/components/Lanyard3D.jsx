import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { PROFILE } from '../data/portfolioData';

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function renderStrapCanvas(canvas, logoLightImg) {
  canvas.width = 1024;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  // Deep matte obsidian woven lanyard base
  ctx.fillStyle = '#090608';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle woven fabric diagonal micro-ribs
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 2;
  for (let x = -160; x < canvas.width + 160; x += 10) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 80, canvas.height);
    ctx.stroke();
  }

  // Subtle edge stitching
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 6]);
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.lineTo(canvas.width, 14);
  ctx.moveTo(0, canvas.height - 14);
  ctx.lineTo(canvas.width, canvas.height - 14);
  ctx.stroke();
  ctx.setLineDash([]);

  // Repeating Official RA Logo + "@ Riyan Ars" along strap
  const segments = [70, 555];
  segments.forEach((sx) => {
    if (logoLightImg) {
      ctx.drawImage(logoLightImg, sx, canvas.height / 2 - 28, 56, 56);
    } else {
      ctx.save();
      ctx.beginPath();
      ctx.arc(sx + 26, canvas.height / 2, 24, 0, Math.PI * 2);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = '#f1f5f9';
    ctx.font = '700 40px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('@ Riyan Ars', sx + 74, canvas.height / 2 + 2);
  });
}

function renderCardFrontCanvas(canvas, portraitImg, logoLightImg) {
  const w = (canvas.width = 900);
  const h = (canvas.height = 1280);
  const ctx = canvas.getContext('2d');

  // 1. Brushed Obsidian-Crimson Matte Metal Card Base
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, '#0f080b');
  bgGrad.addColorStop(0.46, '#1a0a10');
  bgGrad.addColorStop(1, '#080406');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle Dark Side crimson atmospheric halo behind portrait
  const halo = ctx.createRadialGradient(w * 0.52, h * 0.44, 40, w * 0.52, h * 0.44, 460);
  halo.addColorStop(0, 'rgba(220, 38, 38, 0.46)');
  halo.addColorStop(0.48, 'rgba(185, 28, 28, 0.16)');
  halo.addColorStop(1, 'rgba(10, 4, 7, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);

  // Faint ember-amber rim accent from top-left
  const emberHalo = ctx.createRadialGradient(w * 0.18, h * 0.22, 10, w * 0.18, h * 0.22, 300);
  emberHalo.addColorStop(0, 'rgba(251, 146, 60, 0.18)');
  emberHalo.addColorStop(1, 'rgba(251, 146, 60, 0)');
  ctx.fillStyle = emberHalo;
  ctx.fillRect(0, 0, w, h);

  // Subtle cyber micro-grid lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 1.5;
  for (let x = 0; x < w; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Diagonal Dark Side geometric crimson slash behind the figure
  ctx.save();
  ctx.fillStyle = 'rgba(220, 38, 38, 0.16)';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.72);
  ctx.lineTo(w, h * 0.34);
  ctx.lineTo(w, h * 0.46);
  ctx.lineTo(0, h * 0.84);
  ctx.closePath();
  ctx.fill();

  // Thin crisp Mustafar ember accent line paralleling slash
  ctx.strokeStyle = 'rgba(251, 146, 60, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.715);
  ctx.lineTo(w, h * 0.335);
  ctx.stroke();
  ctx.restore();

  // Fine inner metallic border frame
  drawRoundedRect(ctx, 26, 26, w - 52, h - 52, 26);
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = 'rgba(248, 113, 113, 0.24)';
  ctx.stroke();

  // Top lanyard punch slot
  drawRoundedRect(ctx, w / 2 - 84, 42, 168, 24, 12);
  ctx.fillStyle = '#030102';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.stroke();

  // Top Micro Access Tag
  ctx.fillStyle = 'rgba(248, 113, 113, 0.9)';
  ctx.font = '700 22px "Space Grotesk", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('●  SITH // CREATIVE ACCESS', 58, 126);

  // Official Dark Side RA Logo top-right
  const logoSize = 98;
  const lx = w - 58 - logoSize;
  const ly = 96;
  if (logoLightImg) {
    ctx.drawImage(logoLightImg, lx, ly, logoSize, logoSize);
  }

  // 2. LAYER BEHIND PORTRAIT: Giant Editorial Poster Typography (true pop-out overlay!)
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.font = '900 132px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('DEVE', 52, 278);

  ctx.fillStyle = 'rgba(239, 68, 68, 0.88)';
  ctx.font = '900 132px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('LOPER', 52, 398);

  // Huge subtle hollow "RAS" watermark behind torso
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 3;
  ctx.font = '900 245px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
  ctx.fillText('RAS', w * 0.48, 690);
  ctx.strokeText('RAS', w * 0.48, 690);
  ctx.restore();

  // Vertical right-side typography behind subject edge
  ctx.save();
  ctx.translate(826, 670);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = 'rgba(248, 244, 246, 0.42)';
  ctx.font = '800 50px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(PROFILE.badgeSideLabel, 0, 0);
  ctx.restore();

  // 3. OVERLAY LAYER: Transparent Cutout Photo (`about-user.png`) popping IN FRONT of the typography!
  if (portraitImg) {
    ctx.save();
    // Subtle dark drop shadow behind cutout figure for genuine layered 3D card depth
    ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
    ctx.shadowBlur = 34;
    ctx.shadowOffsetX = -10;
    ctx.shadowOffsetY = 14;

    const targetH = 980;
    const scale = targetH / portraitImg.height;
    const dw = portraitImg.width * scale;
    const dh = targetH;
    const dx = w * 0.5 - dw * 0.52;
    const dy = h - dh - 44;

    ctx.drawImage(portraitImg, dx, dy, dw, dh);
    ctx.restore();
  }

  // 4. FOREGROUND LAYER: Soft Obsidian Bottom Fade + Glass Name Plate + Barcode
  const botVig = ctx.createLinearGradient(0, h * 0.68, 0, h);
  botVig.addColorStop(0, 'rgba(9, 4, 6, 0)');
  botVig.addColorStop(0.55, 'rgba(9, 4, 6, 0.78)');
  botVig.addColorStop(1, 'rgba(7, 3, 5, 0.98)');
  ctx.fillStyle = botVig;
  ctx.fillRect(0, h * 0.68, w, h * 0.32);

  // Slanted Glass Crimson-Bordered Name Plate overlapping lower torso
  ctx.save();
  ctx.translate(w / 2, 1024);
  ctx.rotate(-0.028);
  drawRoundedRect(ctx, -352, -46, 704, 92, 14);
  ctx.fillStyle = 'rgba(18, 8, 12, 0.92)';
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)';
  ctx.stroke();

  // Left glowing crimson bar accent on nameplate
  drawRoundedRect(ctx, -334, -26, 8, 52, 4);
  ctx.fillStyle = '#ef4444';
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 38px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(PROFILE.fullName, 10, 2);
  ctx.restore();

  // Bottom Footer: "PORTFOLIO" + ID Serial & Clean Light Barcode
  ctx.fillStyle = '#f8fafc';
  ctx.font = '900 66px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(PROFILE.badgeBottomLabel, 58, 1176);

  ctx.fillStyle = '#fca5a5';
  ctx.font = '700 22px "Space Grotesk", sans-serif';
  ctx.fillText('ID // RAS-012 · BANDA ACEH', 62, 1216);

  // Crisp platinum-crimson mini barcode bottom-right
  const bxStart = 616;
  const byStart = 1126;
  const bars = [5, 3, 8, 3, 4, 10, 3, 6, 4, 8, 3, 5, 9, 3, 6, 4, 7, 3, 5];
  let bx = bxStart;
  bars.forEach((bw, idx) => {
    if (idx % 2 === 0) {
      ctx.fillStyle = idx === 4 || idx === 12 ? '#ef4444' : 'rgba(248, 250, 252, 0.88)';
      ctx.fillRect(bx, byStart, bw, 88);
    }
    bx += bw + 4;
  });

  // Subtle corner tech registration marks
  ctx.strokeStyle = 'rgba(248, 113, 113, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(54, 84);
  ctx.lineTo(54, 58);
  ctx.lineTo(80, 58);
  ctx.moveTo(w - 54, 84);
  ctx.lineTo(w - 54, 58);
  ctx.lineTo(w - 80, 58);
  ctx.stroke();
}

function renderCardBackCanvas(canvas, logoLightImg) {
  const w = (canvas.width = 900);
  const h = (canvas.height = 1280);
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#070406');
  grad.addColorStop(1, '#1a070b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Glowing crimson halo ring center
  ctx.beginPath();
  ctx.arc(w / 2, h / 2 - 80, 180, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.42)';
  ctx.lineWidth = 4;
  ctx.stroke();

  if (logoLightImg) {
    const s = 230;
    ctx.drawImage(logoLightImg, w / 2 - s / 2, h / 2 - 80 - s / 2, s, s);
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 105px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('RAS', w / 2, h / 2 - 80);
  }

  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 38px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(PROFILE.fullName, w / 2, h / 2 + 165);

  ctx.fillStyle = '#f87171';
  ctx.font = '700 30px "Space Grotesk", sans-serif';
  ctx.fillText('CREATIVE TECHNOLOGIST', w / 2, h / 2 + 218);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('"Engineering Logic. Creating Emotion."', w / 2, h / 2 + 275);
}

export default function Lanyard3D({ dropNow = true }) {
  const mountRef = useRef(null);
  const dropActiveRef = useRef(dropNow);

  useEffect(() => {
    if (dropNow) {
      dropActiveRef.current = true;
    }
  }, [dropNow]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0, 9.4);

    const computeRestAnchor = (w, h) => {
      const aspect = w / Math.max(h, 1);
      const halfH =
        Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const isDesktop = w > 1024;
      const ax = isDesktop ? Math.min(2.4, halfH * aspect * 0.45) : 0;
      const ay = halfH + 0.28;
      return new THREE.Vector3(ax, ay, 0);
    };

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio Lighting (Crimson rim + subtle ember fill for Dark Side vibe)
    scene.add(new THREE.AmbientLight(0xf3e8ea, 1.25));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(3.5, 4.5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xef4444, 3.8, 16);
    rimLight.position.set(-3.5, 1.5, 3.5);
    scene.add(rimLight);

    const bottomFill = new THREE.DirectionalLight(0xfb923c, 0.72);
    bottomFill.position.set(1.5, -4, 4);
    scene.add(bottomFill);

    // Build Badge Group
    const badgeGroup = new THREE.Group();
    scene.add(badgeGroup);

    const cardW = 2.08;
    const cardH = 2.96;

    // Front, Back & Strap Dynamic Canvas Textures (updated when Portrait & Official RA Logos load)
    const frontCanvas = document.createElement('canvas');
    renderCardFrontCanvas(frontCanvas, null, null);
    const maxAniso = Math.min(16, renderer.capabilities.getMaxAnisotropy() || 8);
    const frontTexture = new THREE.CanvasTexture(frontCanvas);
    frontTexture.anisotropy = maxAniso;
    frontTexture.colorSpace = THREE.SRGBColorSpace;

    const backCanvas = document.createElement('canvas');
    renderCardBackCanvas(backCanvas, null);
    const backTexture = new THREE.CanvasTexture(backCanvas);
    backTexture.anisotropy = maxAniso;
    backTexture.colorSpace = THREE.SRGBColorSpace;

    const strapCanvas = document.createElement('canvas');
    renderStrapCanvas(strapCanvas, null);
    const strapTexture = new THREE.CanvasTexture(strapCanvas);
    strapTexture.wrapS = THREE.RepeatWrapping;
    strapTexture.wrapT = THREE.ClampToEdgeWrapping;
    strapTexture.repeat.set(1.8, 1);
    strapTexture.anisotropy = 8;
    strapTexture.colorSpace = THREE.SRGBColorSpace;

    let loadedPortrait = null;
    let loadedLogoLight = null;

    const portraitImg = new Image();
    portraitImg.crossOrigin = 'anonymous';
    portraitImg.onload = () => {
      loadedPortrait = portraitImg;
      renderCardFrontCanvas(frontCanvas, loadedPortrait, loadedLogoLight);
      frontTexture.needsUpdate = true;
    };
    portraitImg.src = './images/about-user.png';

    const logoLightImg = new Image();
    logoLightImg.crossOrigin = 'anonymous';
    logoLightImg.onload = () => {
      loadedLogoLight = logoLightImg;
      renderCardFrontCanvas(frontCanvas, loadedPortrait, loadedLogoLight);
      frontTexture.needsUpdate = true;
      renderCardBackCanvas(backCanvas, logoLightImg);
      backTexture.needsUpdate = true;
      renderStrapCanvas(strapCanvas, logoLightImg);
      strapTexture.needsUpdate = true;
    };
    logoLightImg.src = './images/logo-light.png';

    // Inner Printed ID Card
    const cardCenterY = -cardH / 2 - 0.16;
    const innerGeo = new THREE.PlaneGeometry(cardW, cardH);
    const frontMat = new THREE.MeshPhysicalMaterial({
      map: frontTexture,
      roughness: 0.09,
      metalness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
    });
    const frontMesh = new THREE.Mesh(innerGeo, frontMat);
    frontMesh.position.set(0, cardCenterY, 0.026);
    badgeGroup.add(frontMesh);

    const backMat = new THREE.MeshPhysicalMaterial({
      map: backTexture,
      roughness: 0.11,
      metalness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 1.0,
    });
    const backMesh = new THREE.Mesh(innerGeo, backMat);
    backMesh.rotation.y = Math.PI;
    backMesh.position.set(0, cardCenterY, -0.026);
    badgeGroup.add(backMesh);

    // Outer Clear Glossy Polycarbonate Badge Holder Sleeve
    const sleeveW = cardW + 0.16;
    const sleeveH = cardH + 0.24;
    const r = 0.13;
    const shape = new THREE.Shape();
    const hw = sleeveW / 2;
    const hh = sleeveH / 2;
    shape.moveTo(-hw + r, -hh);
    shape.lineTo(hw - r, -hh);
    shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
    shape.lineTo(hw, hh - r);
    shape.quadraticCurveTo(hw, hh, hw - r, hh);
    shape.lineTo(-hw + r, hh);
    shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
    shape.lineTo(-hw, -hh + r);
    shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

    const sleeveGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.044,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.018,
      bevelThickness: 0.018,
    });
    sleeveGeo.center();

    const sleeveMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.06,
      roughness: 0.02,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      reflectivity: 1.0,
      depthWrite: false,
    });
    const sleeveMesh = new THREE.Mesh(sleeveGeo, sleeveMat);
    sleeveMesh.position.set(0, cardCenterY + 0.02, 0);
    badgeGroup.add(sleeveMesh);

    const edgesGeo = new THREE.EdgesGeometry(sleeveGeo, 25);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0xf87171,
      transparent: true,
      opacity: 0.42,
    });
    const sleeveEdges = new THREE.LineSegments(edgesGeo, edgesMat);
    sleeveEdges.position.copy(sleeveMesh.position);
    badgeGroup.add(sleeveEdges);

    // Seamless Hardware Connector Assembly (Card Slot -> Clip -> Bridge -> Ring -> Swivel Pin -> Strap Clasp)
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.92,
      roughness: 0.18,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1a1316,
      metalness: 0.65,
      roughness: 0.32,
    });

    // Lower clamp gripping right into the card sleeve's top punch slot (no gap!)
    const clampBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.26, 0.13),
      darkMetalMat
    );
    clampBody.position.set(0, -0.09, 0);
    badgeGroup.add(clampBody);

    // Metallic neck collar joining clip seamlessly to ring
    const lowerCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.068, 0.12, 16),
      metalMat
    );
    lowerCollar.position.set(0, 0.04, 0);
    badgeGroup.add(lowerCollar);

    // Solid swivel D-ring oriented cleanly
    const swivelRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.095, 0.028, 14, 32),
      metalMat
    );
    swivelRing.position.set(0, 0.13, 0);
    badgeGroup.add(swivelRing);

    // Upper swivel pin connecting ring straight into the strap crimp clasp
    const upperPin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.12, 16),
      metalMat
    );
    upperPin.position.set(0, 0.22, 0);
    badgeGroup.add(upperPin);

    // Wide metallic crimp clasp gripping the bottom edge of the dual V-lanyard strap
    const strapClamp = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.15, 0.11),
      metalMat
    );
    strapClamp.position.set(0, 0.28, 0);
    badgeGroup.add(strapClamp);

    // Subtle dark rubber grip seam at the top mouth of the clasp
    const claspLip = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.04, 0.12),
      darkMetalMat
    );
    claspLip.position.set(0, 0.34, 0);
    badgeGroup.add(claspLip);

    // Hit Target for Mouse/Touch Dragging
    const hitPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(sleeveW + 0.45, sleeveH + 0.45),
      new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
    );
    hitPlane.position.set(0, cardCenterY, 0.06);
    badgeGroup.add(hitPlane);

    // Post-Splash Elevated Drop Physics Setup!
    // Start the entire lanyard + Name Tag elevated +5.6 units ABOVE the top viewport edge
    // so it is 100% hidden above the ceiling while Splashscreen plays, then drops down under real gravity!
    const REST_ANCHOR = computeRestAnchor(width, height);
    const INITIAL_ELEVATION = 5.65;
    let currentAnchorY = REST_ANCHOR.y + INITIAL_ELEVATION;
    let anchorVelY = 0;

    const liveAnchor = new THREE.Vector3(REST_ANCHOR.x, currentAnchorY, 0);
    const NUM_NODES = 15;
    const ROPE_LENGTH = 1.72;
    const SEG_LEN = ROPE_LENGTH / (NUM_NODES - 1);

    const nodes = [];
    for (let i = 0; i < NUM_NODES; i++) {
      const t = i / (NUM_NODES - 1);
      // Slight lateral arc so when it drops & catches on the lanyard, it swings & twists naturally!
      const pos = new THREE.Vector3(
        liveAnchor.x + Math.sin(t * Math.PI * 0.5) * 0.62,
        liveAnchor.y - t * ROPE_LENGTH,
        Math.sin(t * 2.2) * 0.22
      );
      nodes.push({
        pos: pos.clone(),
        prev: pos.clone(),
      });
    }

    // Dual V-Lanyard Fabric Straps
    const strapMat = new THREE.MeshStandardMaterial({
      map: strapTexture,
      roughness: 0.72,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });

    const RIBBON_SAMPLES = 36;
    const buildRibbonGeo = () => {
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array((RIBBON_SAMPLES + 1) * 2 * 3);
      const uvs = new Float32Array((RIBBON_SAMPLES + 1) * 2 * 2);
      const indices = [];

      for (let i = 0; i <= RIBBON_SAMPLES; i++) {
        const u = i / RIBBON_SAMPLES;
        uvs[i * 4 + 0] = u;
        uvs[i * 4 + 1] = 0;
        uvs[i * 4 + 2] = u;
        uvs[i * 4 + 3] = 1;
      }
      for (let i = 0; i < RIBBON_SAMPLES; i++) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      return geo;
    };

    const leftStrapGeo = buildRibbonGeo();
    const rightStrapGeo = buildRibbonGeo();
    const leftStrapMesh = new THREE.Mesh(leftStrapGeo, strapMat);
    const rightStrapMesh = new THREE.Mesh(rightStrapGeo, strapMat);
    leftStrapMesh.frustumCulled = false;
    rightStrapMesh.frustumCulled = false;
    scene.add(leftStrapMesh);
    scene.add(rightStrapMesh);

    const updateStrapRibbon = (geo, topOffsetX, zOffset) => {
      // Anchor bottom of strap snugly INSIDE the metallic crimp clasp mouth
      const clampWorld = new THREE.Vector3(0, 0.32, 0);
      badgeGroup.localToWorld(clampWorld);

      // Compute the badge's true rotated local X axis so the strap twists cleanly when flipped!
      const badgeRight = new THREE.Vector3(1, 0, 0).applyQuaternion(
        badgeGroup.getWorldQuaternion(new THREE.Quaternion())
      ).normalize();

      const pts = nodes.map((n, idx) => {
        const t = idx / (NUM_NODES - 1);
        const spread = (1 - Math.pow(t, 1.35)) * topOffsetX;
        const p = new THREE.Vector3(
          n.pos.x + spread,
          n.pos.y,
          n.pos.z + zOffset * (1 - t * 0.72)
        );
        // Smoothly pull the bottom nodes directly over the clasp so there is zero kink
        if (t > 0.78) {
          const blend = Math.pow((t - 0.78) / 0.22, 1.8);
          p.lerp(
            new THREE.Vector3(clampWorld.x, p.y, clampWorld.z),
            blend * 0.85
          );
        }
        return p;
      });
      pts[pts.length - 1].copy(clampWorld);

      const curve = new THREE.CatmullRomCurve3(pts);
      const posAttr = geo.attributes.position;
      const halfWidth = 0.145;
      const camSideRef = new THREE.Vector3(0, 0, 1);

      for (let i = 0; i <= RIBBON_SAMPLES; i++) {
        const u = i / RIBBON_SAMPLES;
        const p = curve.getPoint(u);
        const tangent = curve.getTangent(u);
        const camSide = camSideRef.clone().cross(tangent).normalize();
        if (camSide.lengthSq() < 0.001) camSide.set(1, 0, 0);

        // Smoothly twist ribbon width axis into the clasp's real rotated orientation at bottom (u -> 1)
        const twistBlend = Math.pow(u, 2.0);
        // Keep shortest angular twist direction so strap doesn't pinch through itself sideways
        const alignedBadgeSide = badgeRight.clone();
        if (alignedBadgeSide.dot(camSide) < 0) alignedBadgeSide.negate();

        const side = camSide.lerp(alignedBadgeSide, twistBlend).normalize();
        const depthBias = (1 - twistBlend) * 0.025;

        posAttr.setXYZ(
          i * 2,
          p.x - side.x * halfWidth,
          p.y - side.y * halfWidth,
          p.z - side.z * halfWidth * (1 - twistBlend * 0.1) - depthBias
        );
        posAttr.setXYZ(
          i * 2 + 1,
          p.x + side.x * halfWidth,
          p.y + side.y * halfWidth,
          p.z + side.z * halfWidth * (1 - twistBlend * 0.1) + depthBias
        );
      }
      posAttr.needsUpdate = true;
      geo.computeVertexNormals();
      geo.computeBoundingSphere();
    };

    // Pointer / Drag Interaction State
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const intersectPt = new THREE.Vector3();
    const grabOffset = new THREE.Vector3();

    let isDragging = false;
    let isFlipped = false;
    let clickCandidate = false;
    let downX = 0;
    let downY = 0;
    let hoverNormalizedX = 0;
    let hoverNormalizedY = 0;
    let rotZ = 0.24; // Starts tilted opposite way so it swings dynamically on drop!
    let rotZVel = 0;
    let rotY = -0.82; // Starts slightly angled in 3D so it rotates smoothly forward as it drops!
    let rotYVel = 0;
    let rotX = 0.16;
    let rotXVel = 0;

    const getPointerNDC = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const isPointInsideHero = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      return (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      );
    };

    const onPointerDown = (e) => {
      if (!dropActiveRef.current) return;
      if (
        e.target &&
        e.target.closest &&
        e.target.closest('a, button, input, textarea, nav')
      ) {
        return;
      }
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      if (!isPointInsideHero(clientX, clientY)) return;

      getPointerNDC(clientX, clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(hitPlane, false);
      if (hits.length > 0) {
        if (e.cancelable && !e.touches) e.preventDefault();
        isDragging = true;
        clickCandidate = true;
        downX = clientX;
        downY = clientY;
        const endNode = nodes[NUM_NODES - 1];
        dragPlane.setFromNormalAndCoplanarPoint(
          new THREE.Vector3(0, 0, 1),
          endNode.pos
        );
        raycaster.ray.intersectPlane(dragPlane, intersectPt);
        grabOffset.copy(endNode.pos).sub(intersectPt);
        document.body.style.cursor = 'grabbing';
        document.body.style.userSelect = 'none';
      }
    };

    const onPointerMove = (e) => {
      if (!dropActiveRef.current) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      getPointerNDC(clientX, clientY);

      hoverNormalizedX = Math.max(-1.5, Math.min(1.5, pointer.x));
      hoverNormalizedY = Math.max(-1.5, Math.min(1.5, pointer.y));

      raycaster.setFromCamera(pointer, camera);

      if (isDragging) {
        if (e.cancelable) e.preventDefault();
        if (
          clickCandidate &&
          Math.hypot(clientX - downX, clientY - downY) > 6
        ) {
          clickCandidate = false;
        }
        if (raycaster.ray.intersectPlane(dragPlane, intersectPt)) {
          const target = intersectPt.clone().add(grabOffset);
          const fromAnchor = target.clone().sub(liveAnchor);
          const maxPull = ROPE_LENGTH * 2.35;
          if (fromAnchor.length() > maxPull) {
            fromAnchor.setLength(maxPull);
            target.copy(liveAnchor).add(fromAnchor);
          }
          const endNode = nodes[NUM_NODES - 1];
          const deltaX = target.x - endNode.pos.x;
          endNode.pos.lerp(target, 0.68);
          rotZVel += deltaX * 0.42;
          rotYVel += deltaX * 0.72;
        }
      } else if (isPointInsideHero(clientX, clientY)) {
        const overInteractive =
          e.target &&
          e.target.closest &&
          e.target.closest('a, button, input, textarea, nav');
        if (!overInteractive) {
          const hits = raycaster.intersectObject(hitPlane, false);
          document.body.style.cursor = hits.length > 0 ? 'grab' : '';
        } else {
          document.body.style.cursor = '';
        }
      }
    };

    const onPointerUp = (e) => {
      if (isDragging) {
        // A press without real movement counts as a click -> flip the card
        if (clickCandidate && e && e.type !== 'blur' && e.type !== 'touchcancel') {
          isFlipped = !isFlipped;
        }
        clickCandidate = false;
        isDragging = false;
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      }
    };

    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove, { passive: false });
    window.addEventListener('mouseup', onPointerUp);
    window.addEventListener('blur', onPointerUp);

    window.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: false });
    window.addEventListener('touchend', onPointerUp);
    window.addEventListener('touchcancel', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      const prevRestY = REST_ANCHOR.y;
      REST_ANCHOR.copy(computeRestAnchor(width, height));
      liveAnchor.x = REST_ANCHOR.x;
      if (currentAnchorY <= prevRestY + 0.01) {
        currentAnchorY = REST_ANCHOR.y;
        liveAnchor.y = currentAnchorY;
      }
    };
    window.addEventListener('resize', handleResize);

    // Animation & Post-Splash Drop Physics Loop
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      const time = clock.getElapsedTime();
      const endIdx = NUM_NODES - 1;

      if (!dropActiveRef.current) {
        // Hold poised above ceiling while Splashscreen plays (pre-warmed GPU!)
        badgeGroup.position.copy(nodes[endIdx].pos);
        badgeGroup.rotation.set(rotX, rotY, rotZ);
        badgeGroup.updateMatrixWorld();
        updateStrapRibbon(leftStrapGeo, -0.22, 0.03);
        updateStrapRibbon(rightStrapGeo, 0.22, -0.03);
        renderer.render(scene, camera);
        animId = requestAnimationFrame(animate);
        return;
      }

      // Drop top anchor rapidly from elevated start down to ceiling rest anchor with subtle elastic catch
      if (currentAnchorY > REST_ANCHOR.y || Math.abs(anchorVelY) > 0.0005) {
        if (currentAnchorY > REST_ANCHOR.y) {
          anchorVelY -= 0.019; // Free-fall acceleration
          currentAnchorY += anchorVelY;
          if (currentAnchorY <= REST_ANCHOR.y) {
            currentAnchorY = REST_ANCHOR.y;
            // Subtle elastic bounce when lanyard catches around neck/ceiling!
            anchorVelY = -anchorVelY * 0.24;
            if (Math.abs(anchorVelY) < 0.012) anchorVelY = 0;
          }
        } else {
          // Settle bounce back to REST_ANCHOR.y
          anchorVelY += (REST_ANCHOR.y - currentAnchorY) * 0.25;
          anchorVelY *= 0.72;
          currentAnchorY += anchorVelY;
          if (
            Math.abs(REST_ANCHOR.y - currentAnchorY) < 0.001 &&
            Math.abs(anchorVelY) < 0.001
          ) {
            currentAnchorY = REST_ANCHOR.y;
            anchorVelY = 0;
          }
        }
        liveAnchor.y = currentAnchorY;
      }

      // 1. Verlet Integration for Rope Nodes
      for (let i = 1; i < NUM_NODES; i++) {
        if (isDragging && i === endIdx) continue;
        const n = nodes[i];
        const vx = (n.pos.x - n.prev.x) * 0.974;
        const vy = (n.pos.y - n.prev.y) * 0.974;
        const vz = (n.pos.z - n.prev.z) * 0.965;

        n.prev.copy(n.pos);

        const gravity = i === endIdx ? -0.0155 : -0.0072;
        const breezeX = Math.sin(time * 1.45 + i * 0.25) * 0.00045;
        const breezeZ = Math.cos(time * 1.1 + i * 0.3) * 0.00035;

        n.pos.x += vx + breezeX;
        n.pos.y += vy + gravity;
        n.pos.z += vz + breezeZ;
      }

      // 2. Distance Constraints Solver
      for (let iter = 0; iter < 14; iter++) {
        nodes[0].pos.copy(liveAnchor);
        for (let i = 0; i < NUM_NODES - 1; i++) {
          const nA = nodes[i];
          const nB = nodes[i + 1];
          const diff = nB.pos.clone().sub(nA.pos);
          const dist = diff.length() || 0.0001;
          const err = (dist - SEG_LEN) / dist;

          if (i === 0) {
            if (!(isDragging && i + 1 === endIdx)) {
              nB.pos.sub(diff.multiplyScalar(err));
            }
          } else if (isDragging && i + 1 === endIdx) {
            nA.pos.add(diff.multiplyScalar(err));
          } else {
            const half = diff.multiplyScalar(err * 0.5);
            nA.pos.add(half);
            nB.pos.sub(half);
          }
        }
      }

      // 3. Position & Angular Physics of the Rigid ID Card
      const tip = nodes[endIdx];
      const prevNode = nodes[endIdx - 2];
      const ropeDir = tip.pos.clone().sub(prevNode.pos).normalize();

      badgeGroup.position.copy(tip.pos);

      const ropeAngleZ = Math.atan2(ropeDir.x, -ropeDir.y);
      const targetRotZ = -0.17 + ropeAngleZ * 0.88;
      rotZVel += (targetRotZ - rotZ) * 0.082;
      rotZVel *= 0.85;
      rotZ += rotZVel;

      const targetRotY =
        (isFlipped ? Math.PI : 0) +
        -0.16 +
        hoverNormalizedX * 0.28 +
        Math.sin(time * 0.9) * 0.05;
      rotYVel += (targetRotY - rotY) * 0.075;
      rotYVel *= 0.87;
      rotY += rotYVel;

      const targetRotX = -hoverNormalizedY * 0.12 + ropeDir.z * 0.45;
      rotXVel += (targetRotX - rotX) * 0.07;
      rotXVel *= 0.85;
      rotX += rotXVel;

      badgeGroup.rotation.set(rotX, rotY, rotZ);

      // 4. Update Dual V-Lanyard Fabric Straps
      badgeGroup.updateMatrixWorld();
      updateStrapRibbon(leftStrapGeo, -0.22, 0.03);
      updateStrapRibbon(rightStrapGeo, 0.22, -0.03);

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      window.removeEventListener('blur', onPointerUp);
      window.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      window.removeEventListener('touchcancel', onPointerUp);
      window.removeEventListener('resize', handleResize);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      renderer.dispose();
    };
  }, []);

  return (
    <div className="lanyard-stage">
      <div ref={mountRef} className="lanyard-canvas-mount" />
    </div>
  );
}
