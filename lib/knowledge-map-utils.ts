import { type Edge, type Node } from "@xyflow/react"
import { LectureBlueprint } from "@/lib/schemas"

export const nodeStyle = {
  background: "oklch(0.65 0.15 160)",
  color: "oklch(0.11 0.01 260)",
  border: "1px solid oklch(0.28 0.01 260)",
  borderRadius: "8px",
  padding: "10px 15px",
  fontSize: "12px",
  fontWeight: 500,
  width: 150, // Fixed width for easier height calculation
}

export const edgeStyle = { stroke: "oklch(0.65 0.15 160)", strokeWidth: 2 }
export const edgeMarker = { type: "arrowclosed" as const, color: "oklch(0.65 0.15 160)" }

// Estimate height based on character count and width
// Assuming approx 20 chars per line at 12px font for 150px width (minus padding)
function estimateNodeHeight(text: string): number {
  const charsPerLine = 20
  const lineHeight = 16 // approx line height in px
  const padding = 20 // top + bottom padding
  const baseHeight = 20 // min height buffer

  const lines = Math.ceil(text.length / charsPerLine)
  return Math.max(50, (lines * lineHeight) + padding + baseHeight)
}

export function transformDataToNodesEdges(data: LectureBlueprint) {
  const nodes: Node[] = []
  const edges: Edge[] = []

  // Root Node (Lecture Title)
  const rootId = "root"
  const rootHeight = estimateNodeHeight(data.title)
  nodes.push({
    id: rootId,
    position: { x: 400, y: 0 },
    data: { label: data.title },
    type: "input",
    style: { ...nodeStyle, width: undefined, maxWidth: 300 }, // Root can be wider
  })

  // Sections
  const sectionY = 150
  const sectionSpacingX = 250
  
  // Calculate starting X to center the sections based on count
  const totalSections = data.sections.length
  const startX = 400 - ((totalSections - 1) * sectionSpacingX) / 2

  data.sections.forEach((section, index) => {
    const sectionId = section.id
    const sectionX = startX + index * sectionSpacingX
    const sectionHeight = estimateNodeHeight(section.title)

    // Section Node
    nodes.push({
      id: sectionId,
      position: { x: sectionX, y: sectionY },
      data: { label: section.title },
      style: nodeStyle,
    })

    // Edge Root -> Section
    edges.push({
      id: `e-${rootId}-${sectionId}`,
      source: rootId,
      target: sectionId,
      animated: true,
      style: edgeStyle,
      markerEnd: edgeMarker,
    })

    // Subsections
    let currentY = sectionY + sectionHeight + 50 // Start below the section node with some buffer

    section.subsections.forEach((subsection, subIndex) => {
      const subId = subsection.id
      const subHeight = estimateNodeHeight(subsection.title)

      nodes.push({
        id: subId,
        position: { x: sectionX, y: currentY }, // Align with section X
        data: { label: subsection.title },
        style: nodeStyle,
      })

      // Edge Section -> Subsection
      edges.push({
        id: `e-${sectionId}-${subId}`,
        source: sectionId,
        target: subId,
        style: edgeStyle,
        markerEnd: edgeMarker,
      })
      
      // Update Y for the next subsection, adding specific height + gap
      currentY += subHeight + 30
    })
  })

  return { nodes, edges }
}
