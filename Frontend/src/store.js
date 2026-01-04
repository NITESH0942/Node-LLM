import { create } from 'zustand';

const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  onNodesChange: (changes) => {
    set({
      nodes: get().nodes.map((node) => {
        const change = changes.find((c) => c.id === node.id);
        if (change) {
          if (change.type === 'position' && change.position) {
            return { ...node, position: change.position };
          }
          if (change.type === 'dimensions' && change.dimensions) {
            return { ...node, ...change.dimensions };
          }
        }
        return node;
      }),
    });
  },
  onEdgesChange: (changes) => {
    set({
      edges: get().edges.map((edge) => {
        const change = changes.find((c) => c.id === edge.id);
        if (change) {
          return { ...edge, ...change };
        }
        return edge;
      }),
    });
  },
  addNode: (node) => {
    set({ nodes: [...get().nodes, node] });
  },
  addEdge: (edge) => {
    set({ edges: [...get().edges, edge] });
  },
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  updateNode: (nodeId, data) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, ...data } } : node
      ),
    });
  },
}));

export default useStore;







