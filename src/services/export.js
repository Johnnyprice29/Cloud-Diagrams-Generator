/* ═══════════════════════════════════════════════════════════
   CloudSketch AI — Export Service
   ═══════════════════════════════════════════════════════════ */

import { toPng, toSvg } from 'html-to-image';

/**
 * Helper to generate a safe filename from a title
 */
function getFilename(title, extension) {
  const safeTitle = (title || 'cloudsketch-diagram')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `${safeTitle || 'cloudsketch-diagram'}.${extension}`;
}

/**
 * Export the diagram canvas as PNG.
 */
export async function exportAsPng(canvasElement, title = '') {
  try {
    const dataUrl = await toPng(canvasElement, {
      backgroundColor: '#050816',
      pixelRatio: 2,
      style: {
        transform: 'none',
      },
    });
    downloadFile(dataUrl, getFilename(title, 'png'));
    return true;
  } catch (error) {
    console.error('PNG export failed:', error);
    throw new Error('Failed to export as PNG. Please try again.');
  }
}

/**
 * Export the diagram canvas as SVG.
 */
export async function exportAsSvg(canvasElement, title = '') {
  try {
    const dataUrl = await toSvg(canvasElement, {
      backgroundColor: '#050816',
      style: {
        transform: 'none',
      },
    });
    downloadFile(dataUrl, getFilename(title, 'svg'));
    return true;
  } catch (error) {
    console.error('SVG export failed:', error);
    throw new Error('Failed to export as SVG. Please try again.');
  }
}

import { exportToDrawio } from './drawio.js';

/**
 * Export the diagram data as Draw.io XML format.
 */
export function exportAsDrawio(diagram) {
  const xml = exportToDrawio(diagram);
  const blob = new Blob([xml], { type: 'application/xml' });
  const url = URL.createObjectURL(blob);
  downloadFile(url, getFilename(diagram.title, 'drawio'));
  URL.revokeObjectURL(url);
  return true;
}

/**
 * Export the diagram data as JSON.
 */
export function exportAsJson(diagramData) {
  const json = JSON.stringify(diagramData, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  downloadFile(url, getFilename(diagramData.title, 'json'));
  URL.revokeObjectURL(url);
  return true;
}

/**
 * Helper to trigger a file download.
 */
function downloadFile(dataUrl, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
