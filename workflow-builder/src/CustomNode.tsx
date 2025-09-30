import React from "react";
import { Handle, Position } from "reactflow";
import { useDispatch } from "react-redux";
import { updateNode, deleteNode } from "./flowSlice";

const statusColors: Record<string, string> = {
  Pending: "bg-gray-200",
  "In Progress": "bg-yellow-200",
  Done: "bg-green-200",
};

export default function CustomNode({ id, data }: any) {
  const dispatch = useDispatch();

  return (
    <div className={`p-2 rounded shadow ${statusColors[data.status] || "bg-white"}`}>
      <input
        className="border rounded px-1 text-sm mb-1"
        value={data.label}
        onChange={e => dispatch(updateNode({ id, data: { label: e.target.value } }))}
      />
      <select
        className="border rounded px-1 text-sm mb-1"
        value={data.status}
        onChange={e => dispatch(updateNode({ id, data: { status: e.target.value } }))}
      >
        <option>Pending</option>
        <option>In Progress</option>
        <option>Done</option>
      </select>
      <button onClick={() => dispatch(deleteNode(id))} className="text-xs text-red-500">Delete</button>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
