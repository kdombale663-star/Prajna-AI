import { useEffect, useRef, useState } from 'react';
import { SCENE_BUILDERS } from '../three/scenes.js';
import { createStudioRenderer, detectSoftwareWebGL, disposeSceneGraph } from '../three/threeUtils.js';
import { usePrajna } from '../context/PrajnaContext.jsx';

export default function ThreeCanvas({
  variant = 'book',
  options = {},
  className = '',
  backgroundHex = 0x0b1426,
  ariaLabel = 'Interactive 3D educational visualization',
}) {
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const { settings } = usePrajna();
  const [fallback, setFallback] = useState(false);

  const reducedMotion =
    settings.reducedMotion ||
    (typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const { supported, isSoftwareGl } = detectSoftwareWebGL();
    if (!supported) {
      setFallback(true);
      return undefined;
    }

    setFallback(false);
    const { renderer, scene, camera, envTexture } = createStudioRenderer(
      container,
      isSoftwareGl,
      backgroundHex
    );

    const builder = SCENE_BUILDERS[variant] || SCENE_BUILDERS.book;
    const animateFn = builder(scene, camera, renderer, optionsRef.current);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute('aria-label', ariaLabel);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(160, container.clientWidth);
      const h = Math.max(140, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reducedMotion) renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerRef.current.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerRef.current.targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const onPointerLeave = () => {
      pointerRef.current.targetX = 0;
      pointerRef.current.targetY = 0;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    let frameId = 0;
    let disposed = false;
    const startTime = performance.now();

    function afterDraw(cb) {
      const gl = renderer.getContext();
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function tick() {
      if (disposed) return;
      const elapsed = (performance.now() - startTime) * 0.001;
      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.08;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.08;

      if (animateFn) animateFn(elapsed, pointerRef.current);
      renderer.render(scene, camera);

      if (reducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      disposeSceneGraph(scene, renderer, envTexture);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant, backgroundHex, reducedMotion, ariaLabel, JSON.stringify(options)]);

  if (fallback) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1426] via-[#102145] to-[#1D4ED8]/60 ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        <div className="h-28 w-28 rounded-full border border-sky-300/40 bg-sky-400/10" />
        <div className="absolute h-44 w-44 rounded-full border border-indigo-300/25" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden select-none ${className}`}
      style={{ backgroundColor: '#0B1426' }}
    />
  );
}
