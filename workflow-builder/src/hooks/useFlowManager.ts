import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import {
  addNode,
  updateNode,
  deleteNode,
  addEdge,
  deleteEdge,
  setNodes,
  setEdges,
  loadFlow,
} from "../store/flowSlice";
import { Node, Edge, Connection } from "reactflow";
import { canConnectNodes, isDuplicateEdge } from "../utils/validators";

export const useFlowManager = () => {
  const dispatch = useDispatch();
  const flow = useSelector((s: RootState) => s.flow.present); // present due to redux-undo

  const addNewNode = useCallback(
    (node: Node) => {
      dispatch(addNode(node));
    },
    [dispatch]
  );

  const updateExistingNode = useCallback(
    (id: string, data: Partial<Node["data"]>) => {
      dispatch(updateNode({ id, data }));
    },
    [dispatch]
  );

  const deleteExistingNode = useCallback(
    (id: string) => {
      dispatch(deleteNode(id));
    },
    [dispatch]
  );

  const addNewEdge = useCallback(
    (params: Edge | Connection) => {
      const sourceId = (params as any).source;
      const targetId = (params as any).target;
      // validations
      const source = flow.nodes.find((n) => n.id === sourceId);
      const target = flow.nodes.find((n) => n.id === targetId);
      if (!source || !target) return { ok: false, reason: "Source/Target not found" };

      const can = canConnectNodes(source as any, target as any);
      if (!can.ok) return { ok: false, reason: can.reason };

      if (isDuplicateEdge(flow.edges, sourceId, targetId)) return { ok: false, reason: "Duplicate edge" };

      const newEdge: Edge = { id: `e${sourceId}-${targetId}-${Date.now()}`, source: sourceId!, target: targetId! };
      dispatch(addEdge(newEdge));
      return { ok: true };
    },
    [dispatch, flow]
  );

  const deleteExistingEdge = useCallback(
    (id: string) => {
      dispatch(deleteEdge(id));
    },
    [dispatch]
  );

  const setAllNodes = useCallback(
    (nodes: Node[]) => {
      dispatch(setNodes(nodes));
    },
    [dispatch]
  );

  const setAllEdges = useCallback(
    (edges: Edge[]) => {
      dispatch(setEdges(edges));
    },
    [dispatch]
  );

  const saveToLocal = useCallback(() => {
    const payload = { nodes: flow.nodes, edges: flow.edges };
    if (!flow.nodes.length && !flow.edges.length) return { ok: false, reason: "Cannot save empty flow" };
    localStorage.setItem("savedFlow", JSON.stringify(payload));
    return { ok: true };
  }, [flow]);

  const loadFromLocal = useCallback(() => {
    const raw = localStorage.getItem("savedFlow");
    if (!raw) return { ok: false, reason: "No saved flow" };
    const parsed = JSON.parse(raw);
    dispatch(loadFlow(parsed));
    return { ok: true };
  }, [dispatch]);

  const importFlow = useCallback(
    (payload: { nodes: Node[]; edges: Edge[] }) => {
      dispatch(loadFlow(payload));
    },
    [dispatch]
  );

  return {
    nodes: flow.nodes,
    edges: flow.edges,
    addNewNode,
    updateExistingNode,
    deleteExistingNode,
    addNewEdge,
    deleteExistingEdge,
    setAllNodes,
    setAllEdges,
    saveToLocal,
    loadFromLocal,
    importFlow,
  };
};
