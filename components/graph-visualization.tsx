"use client"

import { motion } from "framer-motion"

interface GraphNode {
  id: number
  distance: number
  visited: boolean
}

interface GraphEdge {
  from: number
  to: number
  weight: number
  highlighted?: boolean
}

interface GraphVisualizationProps {
  nodes: GraphNode[]
  edges: GraphEdge[]
  currentNode?: number
  path?: number[]
  message?: string
}

export function GraphVisualization({ nodes, edges, currentNode, path, message }: GraphVisualizationProps) {
  // Calculate node positions in a circle
  const centerX = 250
  const centerY = 200
  const radius = 120
  
  const nodePositions = nodes.map((_, index) => {
    const angle = (index / nodes.length) * 2 * Math.PI - Math.PI / 2
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    }
  })
  
  return (
    <div className="space-y-4">
      {/* Graph SVG */}
      <div className="flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg border border-border p-6">
        <svg width="500" height="400" className="overflow-visible">
          {/* Draw edges first (so they appear behind nodes) */}
          {edges.map((edge, index) => {
            const from = nodePositions[edge.from]
            const to = nodePositions[edge.to]
            const isInPath = path && path.includes(edge.from) && path.includes(edge.to) &&
              Math.abs(path.indexOf(edge.from) - path.indexOf(edge.to)) === 1
            
            return (
              <g key={`edge-${index}`}>
                <motion.line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  className={isInPath ? "stroke-green-500" : "stroke-muted-foreground/30"}
                  strokeWidth={isInPath ? 3 : 2}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                />
                {/* Edge weight label */}
                <text
                  x={(from.x + to.x) / 2}
                  y={(from.y + to.y) / 2}
                  className="fill-foreground text-xs font-medium"
                  textAnchor="middle"
                  dy="-5"
                >
                  {edge.weight}
                </text>
              </g>
            )
          })}
          
          {/* Draw nodes */}
          {nodes.map((node, index) => {
            const pos = nodePositions[index]
            const isSource = node.id === 0
            const isCurrent = node.id === currentNode
            const isVisited = node.visited
            const isInPath = path?.includes(node.id)
            
            let fillColor = "fill-primary"
            if (isSource) fillColor = "fill-blue-500"
            else if (isInPath) fillColor = "fill-green-500"
            else if (isCurrent) fillColor = "fill-yellow-500"
            else if (isVisited) fillColor = "fill-green-500/50"
            
            return (
              <g key={`node-${node.id}`}>
                <motion.circle
                  cx={pos.x}
                  cy={pos.y}
                  r={25}
                  className={fillColor}
                  initial={{ scale: 0 }}
                  animate={{ scale: isCurrent ? 1.2 : 1 }}
                  transition={{ duration: 0.3 }}
                />
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={25}
                  className="fill-none stroke-foreground"
                  strokeWidth={2}
                />
                {/* Node ID */}
                <text
                  x={pos.x}
                  y={pos.y}
                  className="fill-background text-sm font-bold"
                  textAnchor="middle"
                  dy="5"
                >
                  {node.id}
                </text>
                {/* Distance label */}
                <text
                  x={pos.x}
                  y={pos.y + 40}
                  className="fill-foreground text-xs font-medium"
                  textAnchor="middle"
                >
                  {node.distance === 999 ? '∞' : node.distance}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-4 justify-center text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-blue-500" />
          <span>Source</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-yellow-500" />
          <span>Current</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-500/50" />
          <span>Visited</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-500" />
          <span>Shortest Path</span>
        </div>
      </div>
      
      {/* Status Message */}
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center p-3 bg-muted/50 rounded-lg border border-border"
        >
          <p className="text-sm font-medium">{message}</p>
        </motion.div>
      )}
    </div>
  )
}
