/* ═══════════════════════════════════════════════════════════
   CloudSketch AI — SVG Diagram Renderer
   Renders structured diagram data as interactive SVG
   ═══════════════════════════════════════════════════════════ */

import { computeLayout } from './layout.js';
import { getServiceIcon, getServiceColor, getGroupStyle } from '../icons/registry.js';

/**
 * Render a diagram into the given SVG element.
 * @param {SVGElement} svgEl - The SVG container element
 * @param {object} diagram - Structured diagram data
 * @param {object} viewState - Pan/zoom state { panX, panY, zoom }
 */
export function renderDiagram(svgEl, diagram, viewState = { panX: 0, panY: 0, zoom: 1 }) {
  if (!diagram || !diagram.nodes || diagram.nodes.length === 0) {
    svgEl.innerHTML = '';
    return;
  }

  const layout = computeLayout(diagram);
  const { nodePositions, groupPositions, edgePaths, totalWidth, totalHeight } = layout;

  // Set viewBox to fit content
  svgEl.setAttribute('viewBox', `0 0 ${totalWidth + 100} ${totalHeight + 100}`);

  let svgContent = '';

  // ── Definitions (arrowheads, filters) ──
  svgContent += `
    <defs>
      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto" markerUnits="strokeWidth">
        <polygon points="0 0, 10 3.5, 0 7" fill="#5c6bc0" opacity="0.8"/>
      </marker>
      <marker id="arrowhead-highlight" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto" markerUnits="strokeWidth">
        <polygon points="0 0, 10 3.5, 0 7" fill="#7c8dff"/>
      </marker>
      <filter id="node-shadow" x="-10%" y="-10%" width="120%" height="130%">
        <feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="#000000" flood-opacity="0.3"/>
      </filter>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feComposite in="SourceGraphic" in2="blur" operator="over"/>
      </filter>
    </defs>
  `;

  // ── Transform group for pan/zoom ──
  svgContent += `<g transform="translate(${viewState.panX}, ${viewState.panY}) scale(${viewState.zoom})" class="diagram-root">`;

  // ── Render Groups (background containers) ──
  // Sort so parent groups render first (behind children)
  const sortedGroups = [...(diagram.groups || [])].sort((a, b) => {
    if (a.parentGroup && !b.parentGroup) return 1;
    if (!a.parentGroup && b.parentGroup) return -1;
    return 0;
  });

  sortedGroups.forEach((group) => {
    const pos = groupPositions.get(group.id);
    if (!pos) return;

    const style = getGroupStyle(group.type);
    const dashAttr = style.dash ? 'stroke-dasharray="6 3"' : '';

    svgContent += `
      <g class="diagram-group" data-group-id="${group.id}">
        <rect
          x="${pos.x}" y="${pos.y}"
          width="${pos.width}" height="${pos.height}"
          rx="12"
          fill="${style.color}08"
          stroke="${style.color}"
          stroke-width="1.5"
          stroke-opacity="0.3"
          ${dashAttr}
        />
        <rect
          x="${pos.x}" y="${pos.y}"
          width="${pos.width}" height="28"
          rx="12"
          fill="${style.color}15"
        />
        <text
          x="${pos.x + 16}" y="${pos.y + 18}"
          font-size="11"
          font-weight="600"
          fill="${style.color}"
          opacity="0.8"
          font-family="Inter, sans-serif"
        >${escapeXml(group.label)}</text>
      </g>
    `;
  });

  // ── Render Edges ──
  edgePaths.forEach((edge) => {
    const dashAttr = edge.style === 'dashed' ? 'stroke-dasharray="6 3"' : '';

    svgContent += `
      <g class="diagram-edge" data-edge-from="${edge.from}" data-edge-to="${edge.to}">
        <path
          d="${edge.path}"
          fill="none"
          stroke="#5c6bc0"
          stroke-width="1.5"
          stroke-opacity="0.5"
          marker-end="url(#arrowhead)"
          ${dashAttr}
        />
    `;

    if (edge.label) {
      svgContent += `
        <rect
          x="${edge.labelX - edge.label.length * 3.5 - 6}" y="${edge.labelY - 9}"
          width="${edge.label.length * 7 + 12}" height="18"
          rx="4"
          fill="#111638"
          stroke="#1e254d"
          stroke-width="1"
        />
        <text
          x="${edge.labelX}" y="${edge.labelY + 4}"
          text-anchor="middle"
          font-size="9"
          fill="#9fa8da"
          font-family="JetBrains Mono, monospace"
          font-weight="500"
        >${escapeXml(edge.label)}</text>
      `;
    }

    svgContent += `</g>`;
  });

  // ── Render Nodes ──
  diagram.nodes.forEach((node) => {
    const pos = nodePositions.get(node.id);
    if (!pos) return;

    const iconColor = getServiceColor(node.service, diagram.provider);
    const iconSvg = getServiceIcon(node.service, 28, diagram.provider);

    svgContent += `
      <g class="diagram-node" data-node-id="${node.id}" style="cursor: pointer;" filter="url(#node-shadow)">
        <!-- Node background -->
        <rect
          x="${pos.x}" y="${pos.y}"
          width="${pos.width}" height="${pos.height}"
          rx="10"
          fill="#151a3a"
          stroke="#1e254d"
          stroke-width="1.5"
        />
        <!-- Accent top bar -->
        <rect
          x="${pos.x}" y="${pos.y}"
          width="${pos.width}" height="4"
          rx="10"
          fill="${iconColor}"
          opacity="0.6"
        />
        <rect
          x="${pos.x}" y="${pos.y + 2}"
          width="${pos.width}" height="2"
          fill="#151a3a"
        />
        
        <!-- Icon -->
        <g transform="translate(${pos.x + 12}, ${pos.y + 14})">
          ${iconSvg}
        </g>
        
        <!-- Label -->
        <text
          x="${pos.x + 48}" y="${pos.y + 30}"
          font-size="11"
          font-weight="600"
          fill="#e8eaf6"
          font-family="Inter, sans-serif"
        >${escapeXml(truncate(node.label, 16))}</text>
        
        <!-- Service type -->
        <text
          x="${pos.x + 48}" y="${pos.y + 46}"
          font-size="9"
          fill="#5c6bc0"
          font-family="JetBrains Mono, monospace"
        >${escapeXml(node.service)}</text>

        <!-- Hover overlay (invisible) -->
        <rect
          x="${pos.x}" y="${pos.y}"
          width="${pos.width}" height="${pos.height}"
          rx="10"
          fill="transparent"
          class="node-hover-target"
        />
      </g>
    `;
  });

  // ── Title ──
  if (diagram.title) {
    svgContent += `
      <text
        x="40" y="35"
        font-size="16"
        font-weight="700"
        fill="#e8eaf6"
        font-family="Inter, sans-serif"
        opacity="0.7"
      >${escapeXml(diagram.title)}</text>
    `;
  }

  svgContent += `</g>`; // Close transform group

  svgEl.innerHTML = svgContent;

  // Add hover effects via JS
  addNodeInteractions(svgEl);
}

/**
 * Add hover and click interactions to rendered nodes.
 */
function addNodeInteractions(svgEl) {
  const nodeGroups = svgEl.querySelectorAll('.diagram-node');

  nodeGroups.forEach((nodeEl) => {
    nodeEl.addEventListener('mouseenter', () => {
      const rect = nodeEl.querySelector('rect');
      if (rect) {
        rect.setAttribute('stroke', '#3b82f6');
        rect.setAttribute('stroke-width', '2');
      }
    });

    nodeEl.addEventListener('mouseleave', () => {
      const rect = nodeEl.querySelector('rect');
      if (rect) {
        rect.setAttribute('stroke', '#1e254d');
        rect.setAttribute('stroke-width', '1.5');
      }
    });
  });
}

/**
 * Escape XML special characters.
 */
function escapeXml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Truncate text to a max length.
 */
function truncate(str, maxLen) {
  if (!str) return '';
  return str.length > maxLen ? str.substring(0, maxLen - 1) + '…' : str;
}
