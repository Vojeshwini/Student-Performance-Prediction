import { useState, useCallback, useRef, useEffect } from 'react';
import ForceGraph2D from 'react-force-graph-2d';

export default function NetworkGraph({ graphData }) {
  const fgRef = useRef();
  
  useEffect(() => {
    // Make graph fit bounds
    if (fgRef.current) {
      fgRef.current.d3Force('charge').strength(-200);
      fgRef.current.d3Force('link').distance(70);
    }
  }, []);

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ForceGraph2D
        ref={fgRef}
        graphData={graphData}
        nodeLabel={node => `
          <div class="node-tooltip">
            <strong>${node.name}</strong><br/>
            Activation: ${(node.activation * 100).toFixed(1)}%
          </div>
        `}
        nodeColor={node => node.color}
        nodeRelSize={4}
        linkColor={link => link.color}
        linkWidth={link => Math.abs(link.weight) * 3}
        linkDirectionalArrowLength={3.5}
        linkDirectionalArrowRelPos={1}
        enableNodeDrag={false}
        backgroundColor="rgba(0,0,0,0)"
        cooldownTicks={100}
      />
    </div>
  );
}
