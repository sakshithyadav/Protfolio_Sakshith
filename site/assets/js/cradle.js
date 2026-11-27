/* Newton's Cradle — three.js, 5 balls, real physics-like animation.
   No external physics engine; simple constraint solver for 5 balls. */
import * as THREE from 'three';

export function initCradle(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio || 1);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera();
  camera.position.z = 100;
  camera.lookAt(0, 0, 0);

  // --- sizes based on container ---
  function computeGeometry(w, h) {
    const d = Math.max(9, Math.min(13, (w - 24) / (5 * 2.2))); // ball radius
    const g = (w - 5 * d * 2) / 2 + d;
    const anchorY = d + 8;
    const v = Math.min(h - anchorY - d - 24, 105);
    return { d, g, anchorY, v };
  }

  let geo = computeGeometry(canvas.clientWidth, canvas.clientHeight);

  // --- three.js objects ---
  const balls = [];
  const strings = [];
  const ballMaterial = new THREE.MeshStandardMaterial({ color: 0x241811, roughness: 0.8, metalness: 0.1 });
  const stringMaterial = new THREE.LineBasicMaterial({ color: 0x1d130c, opacity: 0.35, transparent: true });
  const stringLineWidth = 1.25;

  const light1 = new THREE.DirectionalLight(0xffffff, 1.2);
  light1.position.set(0, 100, 100);
  scene.add(light1);
  const light2 = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(light2);

  function rebuild() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    geo = computeGeometry(w, h);

    camera.left = -w / 2;
    camera.right = w / 2;
    camera.top = h / 2;
    camera.bottom = -h / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);

    // dispose old
    balls.forEach(b => { scene.remove(b.mesh); b.mesh.geometry.dispose(); });
    strings.forEach(s => { scene.remove(s); s.geometry.dispose(); });
    balls.length = 0;
    strings.length = 0;

    // anchor bar
    const barX = geo.g + 4 * geo.d;
    const barW = 4 * geo.d * 2 + geo.d;
    const barGeom = new THREE.BoxGeometry(barW, 2.5, 10);
    const barMesh = new THREE.Mesh(barGeom, new THREE.MeshBasicMaterial({ color: 0x1d130c }));
    barMesh.position.set(barX, geo.anchorY, 0);
    scene.add(barMesh);
    strings.push(barMesh); // reuse array for disposal

    // balls + strings
    for (let i = 0; i < 5; i++) {
      const x = geo.g + i * geo.d * 2;
      const ballGeom = new THREE.SphereGeometry(geo.d, 32, 32);
      const mesh = new THREE.Mesh(ballGeom, ballMaterial);
      mesh.position.set(x, geo.anchorY - geo.v, 0);
      mesh.userData = { x0: x, y0: geo.anchorY - geo.v, vx: 0, vy: 0, dragging: false };
      scene.add(mesh);
      balls.push({ mesh, x0: x, y0: geo.anchorY - geo.v });

      // string line
      const pts = [new THREE.Vector3(x, geo.anchorY, 0), new THREE.Vector3(x, geo.anchorY - geo.v, 0)];
      const strGeom = new THREE.BufferGeometry().setFromPoints(pts);
      const str = new THREE.Line(strGeom, stringMaterial);
      str.userData = { ballIndex: i };
      scene.add(str);
      strings.push(str);
    }
  }

  // --- physics (simple spring constraint) ---
  const g = 0;
  const k = 0.02; // spring stiffness
  const damping = 0.998;
  const restLen = geo.v;

  function stepPhysics(dt) {
    for (const b of balls) {
      if (b.mesh.userData.dragging) continue;
      // gravity (none)
      // spring toward rest position
      const dy = b.mesh.position.y - b.y0;
      b.mesh.userData.vy -= dy * k * dt;
      b.mesh.userData.vy *= damping;
      b.mesh.position.y += b.mesh.userData.vy * dt;
      b.mesh.position.x += b.mesh.userData.vx * dt;
      // horizontal spring back to x0
      const dx = b.mesh.position.x - b.x0;
      b.mesh.userData.vx -= dx * k * dt;
      b.mesh.userData.vx *= damping;
    }
    // simple ball-to-ball collision (elastic, equal mass)
    for (let i = 0; i < 4; i++) {
      const a = balls[i].mesh; const b = balls[i+1].mesh;
      const dist = a.position.x - b.position.x;
      const minDist = (a.geometry.parameters.radius || geo.d) * 2;
      if (Math.abs(dist) < minDist && dist !== 0) {
        const overlap = (minDist - Math.abs(dist)) * 0.5;
        const dir = dist > 0 ? 1 : -1;
        a.position.x += dir * overlap;
        b.position.x -= dir * overlap;
        const vx1 = a.userData.vx;
        a.userData.vx = b.userData.vx;
        b.userData.vx = vx1;
      }
    }
    // update string endpoints
    strings.slice(5).forEach((str, idx) => {
      const b = balls[idx].mesh;
      str.geometry.attributes.position.array[0] = b.position.x;
      str.geometry.attributes.position.array[1] = geo.anchorY;
      str.geometry.attributes.position.array[3] = b.position.x;
      str.geometry.attributes.position.array[4] = b.position.y;
      str.geometry.attributes.position.needsUpdate = true;
    });
  }

  // --- drag ---
  let dragged = null;
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();

  function onPointerDown(e) {
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(balls.map(b => b.mesh));
    if (intersects.length) {
      dragged = intersects[0].object;
      dragged.userData.dragging = true;
      canvas.style.cursor = 'grabbing';
    }
  }
  function onPointerMove(e) {
    if (!dragged) return;
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const intersect = new THREE.Vector3();
    raycaster.ray.intersectPlane(plane, intersect);
    dragged.position.x = intersect.x;
    dragged.position.y = intersect.y;
    dragged.userData.vx = 0;
    dragged.userData.vy = 0;
  }
  function onPointerUp() {
    if (dragged) { dragged.userData.dragging = false; dragged = null; }
    canvas.style.cursor = '';
  }
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointerleave', onPointerUp);

  // --- resize ---
  const ro = new ResizeObserver(() => {
    rebuild();
  });
  ro.observe(canvas);

  // --- animation loop ---
  let last = performance.now();
  function animate(t) {
    const dt = Math.min(32, t - last); // cap dt
    last = t;
    stepPhysics(dt / 16.67);
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);

  rebuild();

  return { dispose: () => { ro.disconnect(); renderer.dispose(); } };
}