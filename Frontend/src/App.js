import React, { useCallback } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
} from 'reactflow';
import 'reactflow/dist/style.css';

import useStore from './store';
import Toolbar from './toolbar';
import SubmitButton from './submit';

// Import node components
import InputNode from './nodes/inputNode';
import OutputNode from './nodes/outputNode';
import LLMNode from './nodes/llmNode';
import TextNode from './nodes/textNode';
import TransformNode from './nodes/transformNode';
import FilterNode from './nodes/filterNode';
import AggregateNode from './nodes/aggregateNode';
import ConditionNode from './nodes/conditionNode';
import MergeNode from './nodes/mergeNode';

const nodeTypes = {
  input: InputNode,
  output: OutputNode,
  llm: LLMNode,
  text: TextNode,
  transform: TransformNode,
  filter: FilterNode,
  aggregate: AggregateNode,
  condition: ConditionNode,
  merge: MergeNode,
};

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  
  const addNode = useStore((state) => state.addNode);
  const setStoreNodes = useStore((state) => state.setNodes);
  const setStoreEdges = useStore((state) => state.setEdges);
  const storeNodes = useStore((state) => state.nodes);
  const storeEdges = useStore((state) => state.edges);

  // Track if we're updating from store to prevent circular updates
  const isUpdatingFromStore = React.useRef(false);
  const lastSyncedNodeIds = React.useRef(new Set());
  const lastSyncedEdgeIds = React.useRef(new Set());

  // Sync ReactFlow nodes/edges to store (only when ReactFlow state changes)
  React.useEffect(() => {
    // Skip if we're currently updating from store
    if (isUpdatingFromStore.current) {
      return;
    }

    // Check if nodes/edges actually changed by comparing IDs
    const currentNodeIds = new Set(nodes.map(n => n.id));
    const currentEdgeIds = new Set(edges.map(e => e.id));
    
    const nodesChanged = 
      currentNodeIds.size !== lastSyncedNodeIds.current.size ||
      [...currentNodeIds].some(id => !lastSyncedNodeIds.current.has(id)) ||
      [...lastSyncedNodeIds.current].some(id => !currentNodeIds.has(id));
    
    const edgesChanged = 
      currentEdgeIds.size !== lastSyncedEdgeIds.current.size ||
      [...currentEdgeIds].some(id => !lastSyncedEdgeIds.current.has(id)) ||
      [...lastSyncedEdgeIds.current].some(id => !currentEdgeIds.has(id));

    if (nodesChanged || edgesChanged) {
      setStoreNodes(nodes);
      setStoreEdges(edges);
      lastSyncedNodeIds.current = currentNodeIds;
      lastSyncedEdgeIds.current = currentEdgeIds;
    }
  }, [nodes, edges, setStoreNodes, setStoreEdges]);

  // Listen for new nodes from toolbar and add them to ReactFlow
  React.useEffect(() => {
    const nodeIds = new Set(nodes.map(n => n.id));
    const newNodes = storeNodes.filter(n => !nodeIds.has(n.id));
    
    if (newNodes.length > 0) {
      isUpdatingFromStore.current = true;
      setNodes((prevNodes) => {
        const updated = [...prevNodes, ...newNodes];
        // Update the synced IDs to prevent triggering the sync effect
        lastSyncedNodeIds.current = new Set(updated.map(n => n.id));
        return updated;
      });
      // Reset flag after a microtask
      Promise.resolve().then(() => {
        isUpdatingFromStore.current = false;
      });
    }
  }, [storeNodes, nodes, setNodes]);

  // Sync edges from store to ReactFlow
  React.useEffect(() => {
    const edgeIds = new Set(edges.map(e => e.id));
    const newEdges = storeEdges.filter(e => !edgeIds.has(e.id));
    
    if (newEdges.length > 0) {
      isUpdatingFromStore.current = true;
      setEdges((prevEdges) => {
        const updated = [...prevEdges, ...newEdges];
        lastSyncedEdgeIds.current = new Set(updated.map(e => e.id));
        return updated;
      });
      Promise.resolve().then(() => {
        isUpdatingFromStore.current = false;
      });
    }
  }, [storeEdges, edges, setEdges]);

  const onConnect = useCallback(
    (params) => {
      setEdges((eds) => addEdge(params, eds));
    },
    [setEdges]
  );

  return (
    <div className="app h-screen w-screen flex flex-col bg-gray-50">
      <Toolbar />
      <div className="flex-1 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          className="bg-gray-50"
        >
          <Controls className="bg-white border border-gray-300 rounded-lg shadow-md" />
          <MiniMap 
            className="bg-white border border-gray-300 rounded-lg shadow-md"
            nodeColor={(node) => {
              const colors = {
                input: '#10b981',
                output: '#ef4444',
                llm: '#a855f7',
                text: '#3b82f6',
                transform: '#eab308',
                filter: '#f97316',
                aggregate: '#6366f1',
                condition: '#ec4899',
                merge: '#14b8a6',
              };
              return colors[node.type] || '#6b7280';
            }}
          />
          <Background variant="dots" gap={12} size={1} />
        </ReactFlow>
      </div>
      <SubmitButton />
    </div>
  );
}

export default App;

