"use client"

import { useCallback, useEffect } from "react"
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  Background,
  Controls,
  type Connection,
  type Edge,
  type Node,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { Network } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { knowledgeMapNodes, knowledgeMapEdges } from "@/lib/mock-data"
import { LectureBlueprint } from "@/lib/schemas"
import { transformDataToNodesEdges, nodeStyle, edgeStyle, edgeMarker } from "@/lib/knowledge-map-utils"

interface KnowledgeMapProps {
  isVisible: boolean
  onGenerate: () => void
  data?: LectureBlueprint
}

const initialNodes: Node[] = knowledgeMapNodes.map((node) => ({
  ...node,
  style: nodeStyle,
}))

const initialEdges: Edge[] = knowledgeMapEdges.map((edge) => ({
  ...edge,
  style: edgeStyle,
  markerEnd: edgeMarker,
}))

export function KnowledgeMap({ isVisible, onGenerate, data }: KnowledgeMapProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

  useEffect(() => {
    if (data) {
      const { nodes: newNodes, edges: newEdges } = transformDataToNodesEdges(data)
      setNodes(newNodes)
      setEdges(newEdges)
    }
  }, [data, setNodes, setEdges])

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  if (!isVisible) {
    return (
      <Card className="p-6 border-border bg-card">
        <div className="flex flex-col items-center justify-center gap-4 py-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Network className="h-6 w-6 text-primary" />
          </div>
          <div className="text-center">
            <h3 className="font-semibold mb-1">Knowledge Map</h3>
            <p className="text-sm text-muted-foreground">
              Visualize lecture concepts as a node graph
            </p>
          </div>
          <Button onClick={onGenerate} className="gap-2">
            <Network className="h-4 w-4" />
            Generate Knowledge Map
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-4 border-border bg-card">
      <div className="flex items-center gap-2 mb-4">
        <Network className="h-4 w-4 text-primary" />
        <h3 className="font-semibold text-sm">Knowledge Map</h3>
      </div>
      <div className="h-80 rounded-lg overflow-hidden border border-border bg-background">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          attributionPosition="bottom-left"
        >
          <Background color="oklch(0.28 0.01 260)" gap={16} />
          <Controls
            style={{
              background: "oklch(0.15 0.01 260)",
              border: "1px solid oklch(0.28 0.01 260)",
              borderRadius: "8px",
            }}
          />
        </ReactFlow>
      </div>
    </Card>
  )
}
