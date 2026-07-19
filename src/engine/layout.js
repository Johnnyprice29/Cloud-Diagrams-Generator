/* ═══════════════════════════════════════════════════════════
   CloudSketch AI — Layout Engine (Dagre-based)
   ═══════════════════════════════════════════════════════════ */

/**
 * Compute layout positions for a diagram using a hierarchical algorithm.
 * Falls back to a simple grid layout if dagre is not available.
 * 
 * @param {object} diagram - The diagram data (nodes, edges, groups)
 * @returns {object} Layout data with positions for nodes and groups
 */
export function computeLayout(diagram) {
  const { nodes = [], edges = [], groups = [] } = diagram;

  // Build group hierarchy
  const groupMap = new Map();
  groups.forEach((g) => groupMap.set(g.id, { ...g, children: [], nodeIds: [] }));

  // Assign nodes to groups
  nodes.forEach((node) => {
    if (node.group && groupMap.has(node.group)) {
      groupMap.get(node.group).nodeIds.push(node.id);
    }
  });

  // Build parent-child relationships for groups
  groups.forEach((g) => {
    if (g.parentGroup && groupMap.has(g.parentGroup)) {
      groupMap.get(g.parentGroup).children.push(g.id);
    }
  });

  // Use a simple but effective hierarchical layout
  const layout = hierarchicalLayout(nodes, edges, groups, groupMap);

  return layout;
}

/**
 * Hierarchical layout algorithm.
 * Assigns nodes to layers based on topological order, then positions them.
 */
function hierarchicalLayout(nodes, edges, groups, groupMap) {
  const NODE_WIDTH = 160;
  const NODE_HEIGHT = 72;
  const HORIZONTAL_GAP = 60;
  const VERTICAL_GAP = 80;
  const GROUP_PADDING = 40;
  const GROUP_HEADER = 32;

  // Build adjacency list
  const nodeIds = new Set(nodes.map((n) => n.id));
  const adj = new Map();
  const inDegree = new Map();

  nodes.forEach((n) => {
    adj.set(n.id, []);
    inDegree.set(n.id, 0);
  });

  edges.forEach((e) => {
    if (nodeIds.has(e.from) && nodeIds.has(e.to)) {
      adj.get(e.from).push(e.to);
      inDegree.set(e.to, (inDegree.get(e.to) || 0) + 1);
    }
  });

  // Topological sort (Kahn's algorithm) to assign layers
  const queue = [];
  const layers = new Map();
  let maxLayer = 0;

  nodes.forEach((n) => {
    if ((inDegree.get(n.id) || 0) === 0) {
      queue.push(n.id);
      layers.set(n.id, 0);
    }
  });

  while (queue.length > 0) {
    const current = queue.shift();
    const currentLayer = layers.get(current);

    (adj.get(current) || []).forEach((neighbor) => {
      const newLayer = currentLayer + 1;
      if (!layers.has(neighbor) || layers.get(neighbor) < newLayer) {
        layers.set(neighbor, newLayer);
        maxLayer = Math.max(maxLayer, newLayer);
      }
      inDegree.set(neighbor, inDegree.get(neighbor) - 1);
      if (inDegree.get(neighbor) === 0) {
        queue.push(neighbor);
      }
    });
  }

  // Assign any unvisited nodes (cycles or disconnected) to layer 0
  nodes.forEach((n) => {
    if (!layers.has(n.id)) {
      layers.set(n.id, 0);
    }
  });

  // Group nodes by layer
  const layerNodes = new Map();
  for (let i = 0; i <= maxLayer; i++) {
    layerNodes.set(i, []);
  }
  nodes.forEach((n) => {
    const layer = layers.get(n.id);
    layerNodes.get(layer).push(n);
  });

  // Position nodes
  const nodePositions = new Map();
  let globalMaxX = 0;
  let globalMaxY = 0;

  for (let layer = 0; layer <= maxLayer; layer++) {
    const nodesInLayer = layerNodes.get(layer);
    const y = layer * (NODE_HEIGHT + VERTICAL_GAP) + GROUP_PADDING + GROUP_HEADER;

    nodesInLayer.forEach((node, index) => {
      const x = index * (NODE_WIDTH + HORIZONTAL_GAP) + GROUP_PADDING;
      nodePositions.set(node.id, {
        x,
        y,
        width: NODE_WIDTH,
        height: NODE_HEIGHT,
      });
      globalMaxX = Math.max(globalMaxX, x + NODE_WIDTH);
      globalMaxY = Math.max(globalMaxY, y + NODE_HEIGHT);
    });
  }

  // Center the layout
  const centerOffsetX = 80;
  const centerOffsetY = 60;
  nodePositions.forEach((pos) => {
    pos.x += centerOffsetX;
    pos.y += centerOffsetY;
  });

  // Compute group boundaries
  const groupPositions = new Map();
  
  // Process groups from leaf to root
  const rootGroups = groups.filter((g) => !g.parentGroup);
  const processedGroups = new Set();

  function processGroup(groupId) {
    if (processedGroups.has(groupId)) return;
    const group = groupMap.get(groupId);
    if (!group) return;

    // Process child groups first
    group.children.forEach((childId) => processGroup(childId));

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    let hasContent = false;

    // Include node positions
    group.nodeIds.forEach((nodeId) => {
      const pos = nodePositions.get(nodeId);
      if (pos) {
        minX = Math.min(minX, pos.x);
        minY = Math.min(minY, pos.y);
        maxX = Math.max(maxX, pos.x + pos.width);
        maxY = Math.max(maxY, pos.y + pos.height);
        hasContent = true;
      }
    });

    // Include child group boundaries
    group.children.forEach((childId) => {
      const childPos = groupPositions.get(childId);
      if (childPos) {
        minX = Math.min(minX, childPos.x);
        minY = Math.min(minY, childPos.y);
        maxX = Math.max(maxX, childPos.x + childPos.width);
        maxY = Math.max(maxY, childPos.y + childPos.height);
        hasContent = true;
      }
    });

    if (!hasContent) {
      // Empty group — give it a default size
      const idx = groups.indexOf(groups.find((g) => g.id === groupId));
      minX = centerOffsetX + idx * 200;
      minY = centerOffsetY;
      maxX = minX + 180;
      maxY = minY + 100;
    }

    groupPositions.set(groupId, {
      x: minX - GROUP_PADDING,
      y: minY - GROUP_PADDING - GROUP_HEADER,
      width: (maxX - minX) + GROUP_PADDING * 2,
      height: (maxY - minY) + GROUP_PADDING * 2 + GROUP_HEADER,
    });

    processedGroups.add(groupId);
  }

  rootGroups.forEach((g) => processGroup(g.id));
  // Process any remaining groups
  groups.forEach((g) => processGroup(g.id));

  // Compute edge paths
  const edgePaths = edges
    .filter((e) => nodePositions.has(e.from) && nodePositions.has(e.to))
    .map((e) => {
      const fromPos = nodePositions.get(e.from);
      const toPos = nodePositions.get(e.to);

      const fromCX = fromPos.x + fromPos.width / 2;
      const fromCY = fromPos.y + fromPos.height / 2;
      const toCX = toPos.x + toPos.width / 2;
      const toCY = toPos.y + toPos.height / 2;

      // Connect from bottom of source to top of target (vertical layout)
      let x1, y1, x2, y2;
      if (Math.abs(toCY - fromCY) > Math.abs(toCX - fromCX)) {
        // Vertical connection
        if (toCY > fromCY) {
          x1 = fromCX; y1 = fromPos.y + fromPos.height;
          x2 = toCX; y2 = toPos.y;
        } else {
          x1 = fromCX; y1 = fromPos.y;
          x2 = toCX; y2 = toPos.y + toPos.height;
        }
      } else {
        // Horizontal connection
        if (toCX > fromCX) {
          x1 = fromPos.x + fromPos.width; y1 = fromCY;
          x2 = toPos.x; y2 = toCY;
        } else {
          x1 = fromPos.x; y1 = fromCY;
          x2 = toPos.x + toPos.width; y2 = toCY;
        }
      }

      // Create bezier control points
      const midX = (x1 + x2) / 2;
      const midY = (y1 + y2) / 2;
      let cp1x, cp1y, cp2x, cp2y;

      if (Math.abs(y2 - y1) > Math.abs(x2 - x1)) {
        cp1x = x1; cp1y = midY;
        cp2x = x2; cp2y = midY;
      } else {
        cp1x = midX; cp1y = y1;
        cp2x = midX; cp2y = y2;
      }

      return {
        ...e,
        path: `M ${x1} ${y1} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x2} ${y2}`,
        labelX: midX,
        labelY: midY,
        endX: x2,
        endY: y2,
        startX: x1,
        startY: y1,
      };
    });

  // Calculate total bounds
  let totalWidth = globalMaxX + centerOffsetX + GROUP_PADDING * 2;
  let totalHeight = globalMaxY + centerOffsetY + GROUP_PADDING * 2;

  groupPositions.forEach((pos) => {
    totalWidth = Math.max(totalWidth, pos.x + pos.width + GROUP_PADDING);
    totalHeight = Math.max(totalHeight, pos.y + pos.height + GROUP_PADDING);
  });

  return {
    nodePositions,
    groupPositions,
    edgePaths,
    totalWidth,
    totalHeight,
  };
}
