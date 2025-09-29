import React from "react";
import { Button } from "./Button";

export const NodeToolbar: React.FC<{ onEdit: () => void; onDelete: () => void; onStatusChange: (s: string) => void }> = ({ onEdit, onDelete, onStatusChange }) => {
  return (
    <div className="absolute top-0 right-0 bg-white/90 p-1 rounded border flex gap-1 text-xs z-20">
      <button onClick={onEdit} title="Edit">✎</button>
      <button onClick={onDelete} title="Delete">🗑</button>
      <select onChange={(e) => onStatusChange(e.target.value)} defaultValue="">
        <option value="">Status</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>
    </div>
  );
};
