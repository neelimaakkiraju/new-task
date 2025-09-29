import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import undoable, { includeAction } from "redux-undo";
import { Node, Edge, addEdge as rfAddEdge } from "reactflow";

export type FlowState = {
  nodes: Node[];
  edges: Edge[];
};

const initialState: FlowState = {
  nodes: [
    { id: "1", position: { x: 50, y: 50 }, data: { label: "Task A", status: "Pending", type: "Task" } },
    { id: "2", position: { x: 300, y: 80 }, data: { label: "Decision 1", status: "Pending", type: "Decision" } },
    { id: "3", position: { x: 200, y: 250 }, data: { label: "Task B", status: "In Progress", type: "Task" } },
  ],
  edges: [{ id: "e1-2", source: "1", target: "2", animated: true }],
};

const slice = createSlice({
  name: "flow",
  initialState,
  reducers: {
    setNodes(state, action: PayloadAction<Node[]>) {
      state.nodes = action.payload;
    },
    setEdges(state, action: PayloadAction<Edge[]>) {
      state.edges = action.payload;
    },
    addNode(state, action: PayloadAction<Node>) {
      state.nodes.push(action.payload);
    },
    updateNode(state, action: PayloadAction<{ id: string; data: Partial<Node["data"]> }>) {
      const { id, data } = action.payload;
      state.nodes = state.nodes.map((n) => (n.id === id ? { ...n, data: { ...(n.data ?? {}), ...data } } : n));
    },
    deleteNode(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.nodes = state.nodes.filter((n) => n.id !== id);
      state.edges = state.edges.filter((e) => e.source !== id && e.target !== id);
    },
    addEdge(state, action: PayloadAction<Edge>) {
      // protect duplicates
      const e = action.payload;
      if (!state.edges.find((x) => x.source === e.source && x.target === e.target)) {
        state.edges.push(e);
      }
    },
    deleteEdge(state, action: PayloadAction<string>) {
      state.edges = state.edges.filter((e) => e.id !== action.payload);
    },
    reset(state) {
      state.nodes = [];
      state.edges = [];
    },
    loadFlow(state, action: PayloadAction<FlowState>) {
      state.nodes = action.payload.nodes;
      state.edges = action.payload.edges;
    },
  },
});

export const {
  setNodes,
  setEdges,
  addNode,
  updateNode,
  deleteNode,
  addEdge,
  deleteEdge,
  reset,
  loadFlow,
} = slice.actions;

// Wrap in undoable to get history
const undoableFlow = undoable(slice.reducer, {
  filter: includeAction([
    addNode.type,
    deleteNode.type,
    addEdge.type,
    deleteEdge.type,
    setNodes.type,
    setEdges.type,
  ]),
});

export default undoableFlow;
