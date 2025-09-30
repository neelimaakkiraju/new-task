import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Node, Edge } from "reactflow";

type FlowState = { nodes: Node[]; edges: Edge[] };

const initialState: FlowState = {
  nodes: [
    { id: "1", position: { x: 100, y: 100 }, data: { label: "Start", status: "Pending" }, type: "custom" },
    { id: "2", position: { x: 300, y: 200 }, data: { label: "Task", status: "In Progress" }, type: "custom" },
  ],
  edges: [{ id: "e1-2", source: "1", target: "2" }],
};

const slice = createSlice({
  name: "flow",
  initialState,
  reducers: {
    setNodes: (s, a: PayloadAction<Node[]>) => { s.nodes = a.payload; },
    setEdges: (s, a: PayloadAction<Edge[]>) => { s.edges = a.payload; },
    addNode: (s, a: PayloadAction<Node>) => { s.nodes.push(a.payload); },
    updateNode: (s, a: PayloadAction<{ id: string; data: any }>) => {
      s.nodes = s.nodes.map(n => n.id === a.payload.id ? { ...n, data: { ...n.data, ...a.payload.data } } : n);
    },
    deleteNode: (s, a: PayloadAction<string>) => {
      s.nodes = s.nodes.filter(n => n.id !== a.payload);
      s.edges = s.edges.filter(e => e.source !== a.payload && e.target !== a.payload);
    },
    addEdge: (s, a: PayloadAction<Edge>) => {
      if (!s.edges.find(e => e.source === a.payload.source && e.target === a.payload.target)) {
        s.edges.push(a.payload);
      }
    },
    deleteEdge: (s, a: PayloadAction<string>) => {
      s.edges = s.edges.filter(e => e.id !== a.payload);
    },
    loadFlow: (s, a: PayloadAction<FlowState>) => {
      s.nodes = a.payload.nodes; s.edges = a.payload.edges;
    },
  }
});

export const { setNodes, setEdges, addNode, updateNode, deleteNode, addEdge, deleteEdge, loadFlow } = slice.actions;
export default slice.reducer;
