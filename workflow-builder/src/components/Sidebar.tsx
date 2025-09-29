import React, { useCallback } from "react";
import { Button } from "./Button";
import { Node } from "reactflow";

export const Sidebar: React.FC<{ onAddEmpty?: (type?: string) => void }> = ({ onAddEmpty }) => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="w-56 p-2 border-r">
      <div className="mb-3">
        <Button onClick={() => onAddEmpty && onAddEmpty("Task")}>+ Add Task</Button>
      </div>
      <div className="mb-2">
        <div className="text-sm font-semibold mb-1">Drag to add</div>
        <div className="flex flex-col gap-2">
          <div draggable onDragStart={(e) => onDragStart(e, "Task")} className="p-2 border rounded cursor-grab">Task Node</div>
          <div draggable onDragStart={(e) => onDragStart(e, "Decision")} className="p-2 border rounded cursor-grab">Decision Node</div>
        </div>
      </div>
    </aside>
  );
};
