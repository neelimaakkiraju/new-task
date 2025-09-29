import React, { useState, useCallback } from "react";
import { useFlowManager } from "../hooks/useFlowManager";

export const SearchBar: React.FC = () => {
  const [q, setQ] = useState("");
  const { nodes, updateExistingNode } = useFlowManager() as any;

  const onSearch = useCallback((term: string) => {
    // highlight nodes that match
    nodes.forEach((n: any) => {
      const match = n.data.label.toLowerCase().includes(term.toLowerCase()) || n.data.status.toLowerCase().includes(term.toLowerCase());
      updateExistingNode(n.id, { highlight: match });
    });
  }, [nodes, updateExistingNode]);

  return (
    <div className="flex gap-2 items-center">
      <input value={q} onChange={(e) => { setQ(e.target.value); onSearch(e.target.value); }} placeholder="Search by title/status" className="border px-2 py-1 rounded" />
      <button onClick={() => { setQ(""); onSearch(""); }} className="text-sm">Clear</button>
    </div>
  );
};
