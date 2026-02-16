"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"
import { useVisualizationStore } from "@/lib/use-visualization-store"
import { GraphVisualization } from "./graph-visualization"

interface VisualizationCanvasProps {
  algorithmType: "sorting" | "searching" | "graph"
}

export function VisualizationCanvas({ algorithmType }: VisualizationCanvasProps) {
  const { steps, currentStep, isPlaying, speed, nextStep } = useVisualizationStore()
  
  const currentStepData = steps[currentStep]
  
  // Auto-play animation
  useEffect(() => {
    if (isPlaying && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        nextStep()
      }, speed)
      return () => clearTimeout(timer)
    }
  }, [isPlaying, currentStep, steps.length, speed, nextStep])
  
  if (!currentStepData) {
    return (
      <div className="flex items-center justify-center h-[400px] bg-muted/20 rounded-lg border-2 border-dashed border-border">
        <div className="text-center space-y-4">
          <div className="text-6xl">🎨</div>
          <p className="text-muted-foreground">
            Set parameters and click "Generate & Visualize" to start
          </p>
        </div>
      </div>
    )
  }
  
  // If graph data is present, use graph visualization
  if (currentStepData.graph) {
    return (
      <div className="space-y-4">
        <GraphVisualization
          nodes={currentStepData.graph.nodes}
          edges={currentStepData.graph.edges}
          currentNode={currentStepData.graph.currentNode}
          path={currentStepData.graph.path}
          message={currentStepData.message}
        />
        
        {/* Progress */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Step {currentStep + 1} of {steps.length}</span>
          <span>{Math.round(((currentStep + 1) / steps.length) * 100)}% Complete</span>
        </div>
      </div>
    )
  }
  
  const maxValue = Math.max(...currentStepData.array)
  
  return (
    <div className="space-y-4">
      {/* Array Visualization */}
      <div className="flex items-end justify-center gap-1 h-[300px] p-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg border border-border">
        {currentStepData.array.map((value, index) => {
          const height = (value / maxValue) * 250
          const isComparing = currentStepData.comparing?.includes(index)
          const isSwapping = currentStepData.swapping?.includes(index)
          const isSorted = currentStepData.sorted?.includes(index)
          const isCurrent = currentStepData.current === index
          const isFound = currentStepData.found === index
          const isPivot = currentStepData.pivot === index
          const inSearchRange = currentStepData.searchRange && 
            index >= currentStepData.searchRange[0] && 
            index <= currentStepData.searchRange[1]
          
          let barColor = "bg-primary"
          if (isFound) barColor = "bg-green-500"
          else if (isSorted) barColor = "bg-green-500/70"
          else if (isPivot) barColor = "bg-orange-500"
          else if (isSwapping) barColor = "bg-red-500"
          else if (isComparing) barColor = "bg-yellow-500"
          else if (isCurrent) barColor = "bg-blue-500"
          else if (algorithmType === "searching" && !inSearchRange) barColor = "bg-muted"
          
          return (
            <motion.div
              key={index}
              className={`relative flex flex-col items-center justify-end min-w-[30px] ${
                algorithmType === "searching" && !inSearchRange ? "opacity-30" : ""
              }`}
              initial={{ height: 0 }}
              animate={{ height }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <motion.div
                className={`w-full rounded-t ${barColor} transition-colors duration-300`}
                style={{ height: '100%' }}
                animate={{
                  scale: isComparing || isSwapping || isCurrent || isPivot ? 1.05 : 1,
                }}
                transition={{ duration: 0.2 }}
              />
              <span className="absolute -bottom-6 text-xs font-medium">
                {value}
              </span>
            </motion.div>
          )
        })}
      </div>
      
      {/* Status Message */}
      {currentStepData.message && (
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center p-3 bg-muted/50 rounded-lg border border-border"
        >
          <p className="text-sm font-medium">{currentStepData.message}</p>
        </motion.div>
      )}
      
      {/* Progress */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Step {currentStep + 1} of {steps.length}</span>
        <span>{Math.round(((currentStep + 1) / steps.length) * 100)}% Complete</span>
      </div>
    </div>
  )
}
