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
import { Download, Network } from "lucide-react"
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
  width: undefined, maxWidth: 300,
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

  const handleExport = () => {
    if (!data) return

    let markdown = `# ${data.title}\n\n`
    data.sections.forEach(section => {
      markdown += `## ${section.title}\n`
      section.subsections.forEach(sub => {
        markdown += `### ${sub.title} (${sub.timestamp})\n`
        markdown += `${sub.summary}\n\n`
      })
    })

    const blob = new Blob([markdown], { type: "text/markdown" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "knowledge-map.md"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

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
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Network className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-sm">Knowledge Map</h3>
        </div>
        <Button variant="ghost" size="sm" onClick={handleExport} className="h-8 gap-2 text-muted-foreground hover:text-foreground">
            <Download className="h-4 w-4" />
            <span className="text-xs">Export</span>
        </Button>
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
