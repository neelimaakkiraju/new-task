import { Node, Edge } from "reactflow";

export type FlowNode = Node & { data: { label: string; status: string; type?: string; highlight?: boolean } };
export type FlowEdge = Edge;
