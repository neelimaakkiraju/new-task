import React, { useCallback, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Connection,
  Edge,
  Node,
  ReactFlowProvider,
  applyNodeChanges,
  applyEdgeChanges,
  NodeChange,
  EdgeChange,
} from "reactflow";
import "reactflow/dist/style.css";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "./index";
import {
  setNodes,
  setEdges,
  addNode,
  addEdge,
  deleteEdge,
  loadFlow,
} from "./flowSlice";
import CustomNode from "./CustomNode";

const nodeTypes = { custom: CustomNode };

function FlowEditor() {
  const { nodes, edges } = useSelector((s: RootState) => s.flow);
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");

  const onConnect = useCallback(
    (params: Edge | Connection) => {
      dispatch(
        addEdge({
          id: `${params.source}-${params.target}`,
          ...params,
        } as Edge)
      );
    },
    [dispatch]
  );

  const handleNodesChange = useCallback(
    (changes: NodeChange[]) => {
      dispatch(setNodes(applyNodeChanges(changes, nodes)));
    },
    [dispatch, nodes]
  );

  const handleEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      dispatch(setEdges(applyEdgeChanges(changes, edges)));
    },
    [dispatch, edges]
  );

  const handleAddNode = () => {
    const n: Node = {
      id: String(Date.now()),
      position: { x: Math.random() * 300, y: Math.random() * 300 },
      data: { label: "New Node", status: "Pending" },
      type: "custom",
    };
    dispatch(addNode(n));
  };

  const handleSave = () => {
    localStorage.setItem("flow", JSON.stringify({ nodes, edges }));
    alert("Flow saved to localStorage");
  };

  const handleLoad = () => {
    const raw = localStorage.getItem("flow");
    if (raw) dispatch(loadFlow(JSON.parse(raw)));
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify({ nodes, edges }, null, 2)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "flow.json";
    a.click();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then((txt) => dispatch(loadFlow(JSON.parse(txt))));
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Toolbar */}
      <div className="p-2 flex gap-2 border-b">
        <button onClick={handleAddNode}>+ Add Node</button>
        <button onClick={handleSave}>Save</button>
        <button onClick={handleLoad}>Load</button>
        <button onClick={handleExport}>Export</button>
        <input type="file" accept=".json" onChange={handleImport} />
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-2"
        />
      </div>

      {/* Flow Canvas */}
      <div className="flex-1">
        <ReactFlow
          nodes={nodes.map((n) => ({
            ...n,
            style:
              search &&
              !n.data.label.toLowerCase().includes(search.toLowerCase())
                ? { opacity: 0.4 }
                : {},
          }))}
          edges={edges}
          onNodesChange={handleNodesChange}
          onEdgesChange={handleEdgesChange}
          onConnect={onConnect}
          onEdgeDoubleClick={(_, e) => {
            if (window.confirm("Delete edge?")) dispatch(deleteEdge(e.id));
          }}
          nodeTypes={nodeTypes}
          fitView
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <FlowEditor />
    </ReactFlowProvider>
  );
}
