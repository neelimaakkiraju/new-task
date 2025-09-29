import { FlowNode, FlowEdge } from "../types";

export function canConnectNodes(source: FlowNode, target: FlowNode) {
  // Example rule: DecisionNode cannot target DecisionNode (demo rule)
  if (source.data.type === "Decision" && target.data.type === "Decision") {
    return { ok: false, reason: "Decision nodes cannot connect to Decision nodes." };
  }
  return { ok: true };
}

export function isDuplicateEdge(edges: FlowEdge[], source: string | undefined, target: string | undefined) {
  return edges.some((e) => e.source === source && e.target === target);
}
