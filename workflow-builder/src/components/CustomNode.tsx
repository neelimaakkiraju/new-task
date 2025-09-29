import React, { useCallback, useMemo } from "react";
import { Handle, Position } from "reactflow";
import { useFlowManager } from "../hooks/useFlowManager";
import classNames from "classnames";

type Status = "Pending" | "In Progress" | "Done";

const statusClass: Record<Status, string> = {
  Pending: "bg-gray-100",
  "In Progress": "bg-yellow-100",
  Done: "bg-green-100",
};

export const CustomNode = React.memo(
  ({
    id,
    data,
  }: {
    id: string;
    data: { label: string; status: Status; type?: string; highlight?: boolean };
  }) => {
    const { updateExistingNode, deleteExistingNode } = useFlowManager();

    const onChangeLabel = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        updateExistingNode(id, { label: e.target.value });
      },
      [id, updateExistingNode]
    );

    const onStatus = useCallback(
      (e: React.ChangeEvent<HTMLSelectElement>) => {
        updateExistingNode(id, { status: e.target.value });
      },
      [id, updateExistingNode]
    );

    const rootClass = useMemo(() => {
      return classNames(
        "p-2 rounded border relative min-w-[160px]",
        statusClass[data.status] || "bg-white",
        { "node-highlight": !!data.highlight }
      );
    }, [data.status, data.highlight]);

    return (
      <div className={rootClass}>
        <div className="text-xs text-gray-600 mb-1">{data.type || "Task"}</div>
        <input
          className="w-full border rounded px-1 text-sm"
          value={data.label}
          onChange={onChangeLabel}
        />
        <div className="mt-1 flex items-center gap-2">
          <select
            value={data.status}
            onChange={onStatus}
            className="text-sm border rounded px-1"
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
          <button
            className="text-red-500 text-xs"
            onClick={() => deleteExistingNode(id)}
          >
            Delete
          </button>
        </div>
        <Handle type="target" position={Position.Left} />
        <Handle type="source" position={Position.Right} />
      </div>
    );
  }
);
