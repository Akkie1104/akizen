import {
  BoxGeometry, EdgesGeometry, Group, LineBasicMaterial, LineSegments, Mesh,
  MeshBasicMaterial, OrthographicCamera, Scene, WebGLRenderer,
} from 'three';

// Small, decorative browser stack. Render only while the pose is changing.
export function mountBrowserStack(host) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) return;
  const renderer = new WebGLRenderer({ canvas, context: gl });
  const scene = new Scene();
  const camera = new OrthographicCamera();
  camera.position.set(0, 0, 12);
  const stack = new Group();
  scene.add(stack);
  const geometries = [];
  const materials = [];
  const material = (options, lines = false) => {
    const value = lines ? new LineBasicMaterial(options) : new MeshBasicMaterial(options);
    materials.push(value);
    return value;
  };
  const surface = material({ polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 });
  const rearSurface = material({ polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 });
  const frontEdge = material({}, true);
  const rearEdge = material({}, true);
  const accent = material({});
  const purple = material({});
  const muted = material({});
  const frame = (x, y, z, fill, edge) => {
    const cube = new BoxGeometry(3.05, 2.16, .07);
    const outline = new EdgesGeometry(cube);
    geometries.push(cube, outline);
    const group = new Group();
    group.add(new Mesh(cube, fill), new LineSegments(outline, edge));
    group.position.set(x, y, z);
    stack.add(group);
    return group;
  };
  frame(.42, .35, -.54, rearSurface, rearEdge);
  frame(.21, .17, -.27, rearSurface, rearEdge);
  const front = frame(0, 0, 0, surface, frontEdge);
  const bar = (w, h, x, y, fill) => {
    const g = new BoxGeometry(w, h, .006);
    geometries.push(g);
    const mesh = new Mesh(g, fill);
    mesh.position.set(x, y, .041);
    front.add(mesh);
  };
  for (let i = 0; i < 3; i++) bar(.065, .065, -1.27 + i * .15, .85, i === 0 ? accent : muted);
  bar(3.04, .012, 0, .66, muted);
  bar(.47, .056, -.99, .35, purple);
  bar(1.12, .095, -.66, .08, accent);
  bar(1.39, .046, -.525, -.18, muted);
  bar(.91, .046, -.765, -.33, muted);
  bar(.53, .135, -.96, -.68, purple);
  bar(.72, .90, .79, -.22, rearSurface);
  bar(.46, .032, .79, -.45, muted);
  bar(.44, .048, .79, -.28, accent);
  bar(.33, .032, .735, -.12, muted);
  bar(.092, .09, .60, .09, purple);

  const root = document.documentElement;
  let raf = 0, visible = true, disposed = false;
  let targetX = -.18, targetY = -.38;
  stack.rotation.set(-.03, -.77, -.08);
  stack.position.x = -.16;
  const render = () => renderer.render(scene, camera);
  const tick = () => {
    raf = 0;
    if (disposed || !visible || document.hidden) return;
    const dx = targetX - stack.rotation.x, dy = targetY - stack.rotation.y;
    stack.rotation.x += dx * .14;
    stack.rotation.y += dy * .14;
    render();
    if (Math.abs(dx) + Math.abs(dy) > .002) raf = requestAnimationFrame(tick);
  };
  const wake = () => {
    if (!raf && !disposed && visible && !document.hidden) raf = requestAnimationFrame(tick);
  };
  const resize = () => {
    const width = host.clientWidth, height = host.clientHeight;
    if (!width || !height || disposed) return;
    const aspect = width / height;
    const halfHeight = Math.max(1.58, 2.05 / aspect);
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.near = .1;
    camera.far = 40;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
    wake();
  };
  const palette = () => {
    const dark = root.classList.contains('dark');
    for (const [mat, a, b] of [
      [surface, 0x151c24, 0xf5f5e6], [rearSurface, 0x202633, 0xe5e4db],
      [frontEdge, 0x00e5ff, 0x0891b2], [rearEdge, 0x596176, 0x8382a2],
      [accent, 0x00e5ff, 0x0891b2], [purple, 0xa855f7, 0x7e22ce], [muted, 0x495467, 0x777c8b],
    ]) mat.color.setHex(dark ? a : b);
    wake();
  };
  const move = (event) => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    const rect = host.getBoundingClientRect();
    targetX = -.18 + ((event.clientY - rect.y) / rect.height - .5) * .37;
    targetY = -.38 + ((event.clientX - rect.x) / rect.width - .5) * .55;
    wake();
  };
  const reset = () => { targetX = -.18; targetY = -.38; wake(); };
  const dimensions = new ResizeObserver(resize);
  const theme = new MutationObserver(palette);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  const stop = () => {
    if (disposed) return;
    disposed = true;
    delete host.dataset.sceneReady;
    cancelAnimationFrame(raf);
    dimensions.disconnect();
    theme.disconnect();
    visibility.disconnect();
    document.removeEventListener('visibilitychange', wake);
    host.removeEventListener('pointermove', move);
    host.removeEventListener('pointerleave', reset);
    canvas.removeEventListener('webglcontextlost', stop, true);
    canvas.remove();
    for (const geometry of geometries) geometry.dispose();
    for (const mat of materials) mat.dispose();
    renderer.dispose();
    if (!gl.isContextLost()) renderer.forceContextLoss();
  };
  palette();
  resize();
  try { render(); } catch (error) { stop(); throw error; }
  // A lost or unavailable context leaves the inline static illustration intact.
  if (gl.isContextLost()) { stop(); return; }
  canvas.addEventListener('webglcontextlost', stop, true);
  host.append(canvas);
  host.dataset.sceneReady = 'true';
  dimensions.observe(host);
  theme.observe(root, { attributeFilter: ['class'] });
  visibility.observe(host);
  document.addEventListener('visibilitychange', wake);
  host.addEventListener('pointermove', move, { passive: true });
  host.addEventListener('pointerleave', reset);
  return stop;
}
