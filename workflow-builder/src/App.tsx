import React, { useCallback, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Edge,
  Node,
  Connection,
  ReactFlowProvider,
  useReactFlow,
} from "reactflow";
import "reactflow/dist/style.css";
import { CustomNode } from "./components/CustomNode";
import { Sidebar } from "./components/Sidebar";
import { Button } from "./components/Button";
import { Modal } from "./components/Modal";
import { useFlowManager } from "./hooks/useFlowManager";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "./store";
import { ActionCreators as UndoActions } from "redux-undo";
import { SearchBar } from "./components/SearchBar";
import { saveAs } from "file-saver";

const nodeTypes = { custom: CustomNode };

function FlowCanvas() {
  const {
    nodes,
    edges,
    addNewEdge,
    setAllNodes,
    setAllEdges,
    addNewNode,
    saveToLocal,
    loadFromLocal,
    importFlow,
  } = useFlowManager() as any;

  const reactFlowInstance = useReactFlow();
  const dispatch = useDispatch();
  const undoable = useSelector((s: RootState) => s.flow);
  const canUndo = undoable.past.length > 0;
  const canRedo = undoable.future.length > 0;

  const [modalOpen, setModalOpen] = useState(false);
  const [importText, setImportText] = useState("");

  const onConnect = useCallback(
    (params: Edge | Connection) => {
      const res = addNewEdge(params);
      if (!res.ok) alert(res.reason);
    },
    [addNewEdge]
  );

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const nodeType = event.dataTransfer.getData("application/reactflow");
      if (!nodeType) return;

      const bounds = (event.target as HTMLElement).getBoundingClientRect();
      const position = reactFlowInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const newNode: Node = {
        id: String(Date.now()),
        position,
        data: {
          label: `${nodeType} ${Date.now()}`,
          status: "Pending",
          type: nodeType,
        },
        type: "custom",
      };
      addNewNode(newNode);
    },
    [reactFlowInstance, addNewNode]
  );

  const onDragOver = useCallback((e: React.DragEvent) => e.preventDefault(), []);

  const handleSave = useCallback(() => {
    const res = saveToLocal();
    if (!res.ok) alert(res.reason);
    else alert("Saved to localStorage");
  }, [saveToLocal]);

  const handleLoad = useCallback(() => {
    const res = loadFromLocal();
    if (!res.ok) alert(res.reason);
  }, [loadFromLocal]);

  const handleExport = useCallback(() => {
    const payload = JSON.stringify({ nodes, edges }, null, 2);
    const blob = new Blob([payload], {
      type: "application/json;charset=utf-8",
    });
    saveAs(blob, "flow-export.json");
  }, [nodes, edges]);

  const handleImport = useCallback(() => {
    try {
      const parsed = JSON.parse(importText);
      importFlow(parsed);
      setModalOpen(false);
    } catch (err) {
      alert("Invalid JSON");
    }
  }, [importText, importFlow]);

  return (
    <div className="flex-1 relative">
      {/* Toolbar */}
      <div className="p-2 flex items-center gap-2 border-b">
        <Button onClick={() => dispatch(UndoActions.undo())} disabled={!canUndo}>
          Undo
        </Button>
        <Button onClick={() => dispatch(UndoActions.redo())} disabled={!canRedo}>
          Redo
        </Button>
        <Button onClick={handleSave}>Save Flow</Button>
        <Button onClick={handleLoad}>Load Flow</Button>
        <Button onClick={handleExport}>Export .json</Button>
        <Button onClick={() => setModalOpen(true)}>Import .json</Button>
        <SearchBar />
      </div>

      {/* Flow Canvas */}
      <div
        style={{ height: "calc(100vh - 56px)" }}
        onDrop={onDrop}
        onDragOver={onDragOver}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          onEdgeDoubleClick={(_ev, edge) => {
            if (window.confirm("Delete this edge?")) {
              // implement delete edge via hook
            }
          }}
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>

      {/* Import Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Import JSON"
      >
        <textarea
          rows={8}
          className="w-full border p-2"
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
        />
        <div className="mt-2 flex gap-2">
          <Button onClick={handleImport}>Import</Button>
          <Button onClick={() => setModalOpen(false)} variant="ghost">
            Cancel
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default function App() {
  const { addNewNode } = useFlowManager() as any;

  const onAddEmpty = useCallback(
    (type?: string) => {
      const n: Node = {
        id: String(Date.now()),
        position: { x: Math.random() * 300, y: Math.random() * 200 },
        data: {
          label: `${type || "Task"} ${Date.now()}`,
          status: "Pending",
          type: type || "Task",
        },
        type: "custom",
      };
      addNewNode(n);
    },
    [addNewNode]
  );

  return (
    <ReactFlowProvider>
      <div className="h-screen flex">
        <Sidebar onAddEmpty={onAddEmpty} />
        <FlowCanvas />
      </div>
    </ReactFlowProvider>
  );
}
