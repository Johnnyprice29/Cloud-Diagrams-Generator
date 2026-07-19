import { computeLayout } from '../engine/layout.js';

// Escape XML strings
function escapeXml(unsafe) {
  return (unsafe || '').toString()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Export a diagram to mxGraph XML format used by draw.io
 */
export function exportToDrawio(diagram) {
  if (!diagram || !diagram.nodes) {
    throw new Error('Invalid diagram data');
  }

  // Compute the layout to get absolute positions
  const layout = computeLayout(diagram);
  const { nodePositions, groupPositions } = layout;

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<mxfile host="cloudsketch.ai" modified="2026-07-19T12:00:00.000Z" agent="CloudSketch AI" version="21.0.0" type="device">\n';
  xml += '  <diagram id="cloudsketch-diagram" name="Page-1">\n';
  xml += '    <mxGraphModel dx="1000" dy="1000" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1169" pageHeight="827" background="#ffffff" math="0" shadow="0">\n';
  xml += '      <root>\n';
  xml += '        <mxCell id="0" />\n';
  xml += '        <mxCell id="1" parent="0" />\n';

  // 1. Render Groups
  const sortedGroups = [...(diagram.groups || [])].sort((a, b) => {
    if (a.parentGroup && !b.parentGroup) return 1;
    if (!a.parentGroup && b.parentGroup) return -1;
    return 0;
  });

  sortedGroups.forEach(group => {
    const pos = groupPositions.get(group.id);
    if (!pos) return;

    let parentId = group.parentGroup || '1';
    
    // Relative coordinates
    let rx = pos.x;
    let ry = pos.y;
    if (parentId !== '1') {
      const parentPos = groupPositions.get(parentId);
      if (parentPos) {
        rx -= parentPos.x;
        ry -= parentPos.y;
      }
    }

    // A light transparent group style
    const style = 'swimlane;whiteSpace=wrap;html=1;fillColor=#f5f5f5;strokeColor=#666666;fontColor=#333333;dashed=1;opacity=50;';
    
    xml += `        <mxCell id="${escapeXml(group.id)}" value="${escapeXml(group.label || group.type)}" style="${style}" vertex="1" parent="${escapeXml(parentId)}">\n`;
    xml += `          <mxGeometry x="${rx}" y="${ry}" width="${pos.width}" height="${pos.height}" as="geometry" />\n`;
    xml += `        </mxCell>\n`;
  });

  // 2. Render Nodes
  diagram.nodes.forEach(node => {
    const pos = nodePositions.get(node.id);
    if (!pos) return;

    let parentId = node.group || '1';
    let rx = pos.x;
    let ry = pos.y;
    
    // Absolute -> Relative coordinate conversion
    if (parentId !== '1') {
      const parentPos = groupPositions.get(parentId);
      if (parentPos) {
        rx -= parentPos.x;
        ry -= parentPos.y;
      }
    }

    // Render nodes as rounded rects with AWS-like colors if possible
    const style = 'rounded=1;whiteSpace=wrap;html=1;fillColor=#dae8fc;strokeColor=#6c8ebf;fontColor=#000000;';
    
    // The value could include the service type as bold text
    const label = `<b>${escapeXml(node.label)}</b><br/><font size="1">${escapeXml(node.service)}</font>`;
    
    xml += `        <mxCell id="${escapeXml(node.id)}" value="${escapeXml(label)}" style="${style}" vertex="1" parent="${escapeXml(parentId)}">\n`;
    xml += `          <mxGeometry x="${rx}" y="${ry}" width="${pos.width}" height="${pos.height}" as="geometry" />\n`;
    xml += `        </mxCell>\n`;
  });

  // 3. Render Edges
  if (diagram.edges) {
    diagram.edges.forEach((edge, index) => {
      const edgeId = `edge_${index}`;
      const style = 'edgeStyle=orthogonalEdgeStyle;rounded=1;orthogonalLoop=1;jettySize=auto;html=1;strokeColor=#333333;strokeWidth=2;';
      const source = escapeXml(edge.from);
      const target = escapeXml(edge.to);
      const label = escapeXml(edge.label || '');
      
      xml += `        <mxCell id="${edgeId}" value="${label}" style="${style}" edge="1" parent="1" source="${source}" target="${target}">\n`;
      xml += `          <mxGeometry relative="1" as="geometry" />\n`;
      xml += `        </mxCell>\n`;
    });
  }

  xml += '      </root>\n';
  xml += '    </mxGraphModel>\n';
  xml += '  </diagram>\n';
  xml += '</mxfile>';

  return xml;
}
