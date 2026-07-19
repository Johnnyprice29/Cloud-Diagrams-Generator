/* ═══════════════════════════════════════════════════════════
   CloudSketch AI — Canvas Interactions (Pan, Zoom, Drag)
   ═══════════════════════════════════════════════════════════ */

/**
 * Set up pan and zoom interactions on the canvas.
 * @param {HTMLElement} canvasContainer - The canvas wrapper element
 * @param {SVGElement} svgEl - The SVG element
 * @param {object} viewState - Mutable view state { panX, panY, zoom }
 * @param {Function} onViewChange - Callback when view changes
 * @returns {Function} Cleanup function
 */
export function setupInteractions(canvasContainer, svgEl, viewState, onViewChange) {
  let isPanning = false;
  let startX = 0;
  let startY = 0;
  let startPanX = 0;
  let startPanY = 0;

  const MIN_ZOOM = 0.2;
  const MAX_ZOOM = 3;
  const ZOOM_SPEED = 0.001;

  // ── Mouse wheel zoom ──
  function handleWheel(e) {
    e.preventDefault();

    const rect = canvasContainer.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const oldZoom = viewState.zoom;
    const delta = -e.deltaY * ZOOM_SPEED;
    const newZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, oldZoom * (1 + delta)));

    // Zoom toward mouse position
    const scale = newZoom / oldZoom;
    viewState.panX = mouseX - scale * (mouseX - viewState.panX);
    viewState.panY = mouseY - scale * (mouseY - viewState.panY);
    viewState.zoom = newZoom;

    updateTransform();
    onViewChange(viewState);
  }

  // ── Pan via mouse drag ──
  function handleMouseDown(e) {
    // Only pan on middle-click or left-click on background
    if (e.button === 1 || (e.button === 0 && !e.target.closest('.diagram-node'))) {
      isPanning = true;
      startX = e.clientX;
      startY = e.clientY;
      startPanX = viewState.panX;
      startPanY = viewState.panY;
      canvasContainer.style.cursor = 'grabbing';
      e.preventDefault();
    }
  }

  function handleMouseMove(e) {
    if (!isPanning) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    viewState.panX = startPanX + dx;
    viewState.panY = startPanY + dy;

    updateTransform();
  }

  function handleMouseUp() {
    if (isPanning) {
      isPanning = false;
      canvasContainer.style.cursor = '';
      onViewChange(viewState);
    }
  }

  // ── Touch support ──
  let lastTouchDist = 0;
  let lastTouchMidX = 0;
  let lastTouchMidY = 0;

  function handleTouchStart(e) {
    if (e.touches.length === 1) {
      isPanning = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startPanX = viewState.panX;
      startPanY = viewState.panY;
    } else if (e.touches.length === 2) {
      isPanning = false;
      lastTouchDist = getTouchDistance(e.touches);
      lastTouchMidX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      lastTouchMidY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
    }
  }

  function handleTouchMove(e) {
    e.preventDefault();

    if (e.touches.length === 1 && isPanning) {
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      viewState.panX = startPanX + dx;
      viewState.panY = startPanY + dy;
      updateTransform();
    } else if (e.touches.length === 2) {
      const dist = getTouchDistance(e.touches);
      const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;

      const scale = dist / lastTouchDist;
      const newZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, viewState.zoom * scale));

      const rect = canvasContainer.getBoundingClientRect();
      const mx = midX - rect.left;
      const my = midY - rect.top;

      const s = newZoom / viewState.zoom;
      viewState.panX = mx - s * (mx - viewState.panX) + (midX - lastTouchMidX);
      viewState.panY = my - s * (my - viewState.panY) + (midY - lastTouchMidY);
      viewState.zoom = newZoom;

      lastTouchDist = dist;
      lastTouchMidX = midX;
      lastTouchMidY = midY;

      updateTransform();
      onViewChange(viewState);
    }
  }

  function handleTouchEnd() {
    isPanning = false;
    onViewChange(viewState);
  }

  function getTouchDistance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // ── Update SVG transform ──
  function updateTransform() {
    const root = svgEl.querySelector('.diagram-root');
    if (root) {
      root.setAttribute(
        'transform',
        `translate(${viewState.panX}, ${viewState.panY}) scale(${viewState.zoom})`
      );
    }
  }

  // ── Attach listeners ──
  canvasContainer.addEventListener('wheel', handleWheel, { passive: false });
  canvasContainer.addEventListener('mousedown', handleMouseDown);
  window.addEventListener('mousemove', handleMouseMove);
  window.addEventListener('mouseup', handleMouseUp);
  canvasContainer.addEventListener('touchstart', handleTouchStart, { passive: false });
  canvasContainer.addEventListener('touchmove', handleTouchMove, { passive: false });
  canvasContainer.addEventListener('touchend', handleTouchEnd);

  // ── Return cleanup function ──
  return () => {
    canvasContainer.removeEventListener('wheel', handleWheel);
    canvasContainer.removeEventListener('mousedown', handleMouseDown);
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleMouseUp);
    canvasContainer.removeEventListener('touchstart', handleTouchStart);
    canvasContainer.removeEventListener('touchmove', handleTouchMove);
    canvasContainer.removeEventListener('touchend', handleTouchEnd);
  };
}

/**
 * Zoom to fit the entire diagram within the canvas.
 */
export function zoomToFit(canvasContainer, svgEl, viewState, onViewChange) {
  const svgRect = svgEl.getBBox?.() || { width: 1000, height: 800 };
  const containerRect = canvasContainer.getBoundingClientRect();

  const scaleX = containerRect.width / (svgRect.width + 100);
  const scaleY = containerRect.height / (svgRect.height + 100);
  const scale = Math.min(scaleX, scaleY, 1.5);

  viewState.zoom = scale;
  viewState.panX = (containerRect.width - svgRect.width * scale) / 2;
  viewState.panY = (containerRect.height - svgRect.height * scale) / 2;

  const root = svgEl.querySelector('.diagram-root');
  if (root) {
    root.style.transition = 'transform 0.3s ease-out';
    root.setAttribute(
      'transform',
      `translate(${viewState.panX}, ${viewState.panY}) scale(${viewState.zoom})`
    );
    setTimeout(() => {
      root.style.transition = '';
    }, 300);
  }

  onViewChange(viewState);
}
