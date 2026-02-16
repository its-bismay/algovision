"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { Slider } from "./ui/slider"
import { Card, CardContent } from "./ui/card"
import { Play, Pause, RotateCcw, SkipBack, SkipForward, Shuffle } from "lucide-react"
import { useVisualizationStore } from "@/lib/use-visualization-store"
import { 
  generateBubbleSortSteps, 
  generateQuickSortSteps,
  generateInsertionSortSteps,
  generateSelectionSortSteps,
  generateBinarySearchSteps,
  generateLinearSearchSteps,
  generateDijkstraSteps,
  shuffleArray,
  generateSortedArray
} from "@/lib/visualization-helpers"
import { Input } from "./ui/input"
import { Label } from "./ui/label"

interface AlgorithmControlsProps {
  algorithmSlug: string
}

export function AlgorithmControls({ algorithmSlug }: AlgorithmControlsProps) {
  const {
    isPlaying,
    speed,
    array,
    arraySize,
    currentStep,
    steps,
    play,
    pause,
    reset,
    nextStep,
    previousStep,
    setSpeed,
    setSteps,
    setArray,
    setArraySize,
    generateRandomArray,
  } = useVisualizationStore()
  
  const [searchTarget, setSearchTarget] = useState<string>("25")
  
  const isSorting = ["bubble-sort", "quick-sort", "insertion-sort", "selection-sort"].includes(algorithmSlug)
  const isSearching = ["binary-search", "linear-search"].includes(algorithmSlug)
  const isGraph = algorithmSlug === "dijkstra"
  
  const handleGenerate = () => {
    if (isSorting) {
      let steps
      switch (algorithmSlug) {
        case "bubble-sort":
          steps = generateBubbleSortSteps(array)
          break
        case "quick-sort":
          steps = generateQuickSortSteps(array)
          break
        case "insertion-sort":
          steps = generateInsertionSortSteps(array)
          break
        case "selection-sort":
          steps = generateSelectionSortSteps(array)
          break
        default:
          steps = generateBubbleSortSteps(array)
      }
      setSteps(steps)
    } else if (isSearching) {
      const target = parseInt(searchTarget, 10) || 0
      
      if (algorithmSlug === "binary-search") {
        // For binary search, ensure array is sorted
        const sortedArray = [...array].sort((a, b) => a - b)
        setArray(sortedArray)
        const steps = generateBinarySearchSteps(sortedArray, target)
        setSteps(steps)
      } else if (algorithmSlug === "linear-search") {
        // Linear search works on any array
        const steps = generateLinearSearchSteps(array, target)
        setSteps(steps)
      }
    } else if (isGraph) {
      // Dijkstra's algorithm
      const steps = generateDijkstraSteps(arraySize)
      setSteps(steps)
    }
  }
  
  const handleShuffle = () => {
    const shuffled = shuffleArray(array)
    setArray(shuffled)
    setSteps([])
  }
  
  const handleGenerateRandom = () => {
    generateRandomArray()
  }
  
  const handleGenerateSorted = () => {
    const sorted = generateSortedArray(arraySize)
    setArray(sorted)
    setSteps([])
  }
  
  const handleArraySizeChange = (value: number[]) => {
    const newSize = value[0]
    setArraySize(newSize)
    
    // Generate new array with new size
    const newArray = Array.from({ length: newSize }, () => 
      Math.floor(Math.random() * 100) + 1
    )
    setArray(newArray)
    setSteps([])
  }
  
  const handleSpeedChange = (value: number[]) => {
    setSpeed(1100 - value[0]) // Invert so slider right = faster
  }
  
  const hasSteps = steps.length > 0
  const isAtStart = currentStep === 0
  const isAtEnd = currentStep === steps.length - 1
  
  return (
    <Card>
      <CardContent className="p-6 space-y-6">
        {/* Array Controls */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="array-size" className="text-sm font-medium">
              Array Size: {arraySize}
            </Label>
            <Slider
              id="array-size"
              min={5}
              max={15}
              step={1}
              value={[arraySize]}
              onValueChange={handleArraySizeChange}
              className="mt-2"
            />
          </div>
          
          {isSearching && (
            <div className="space-y-3">
              <div>
                <Label htmlFor="search-target" className="text-sm font-medium">
                  Search Target
                </Label>
                <div className="flex gap-2 mt-2">
                  <Input
                    id="search-target"
                    type="number"
                    value={searchTarget}
                    onChange={(e) => setSearchTarget(e.target.value)}
                    className="flex-1"
                    min={1}
                    max={100}
                    placeholder="Enter target value"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const sortedArray = [...array].sort((a, b) => a - b)
                      const randomIndex = Math.floor(Math.random() * sortedArray.length)
                      setSearchTarget(sortedArray[randomIndex].toString())
                    }}
                    title="Pick random value from array"
                  >
                    🎲
                  </Button>
                </div>
              </div>
              
              {/* Show current array values */}
              <div className="p-3 bg-muted/50 rounded-lg border border-border">
                <p className="text-xs font-medium text-muted-foreground mb-2">
                  Current Array Values:
                </p>
                <div className="flex flex-wrap gap-1">
                  {[...array].sort((a, b) => a - b).map((value, index) => (
                    <button
                      key={index}
                      onClick={() => setSearchTarget(value.toString())}
                      className="px-2 py-1 text-xs font-mono bg-background hover:bg-primary/10 border border-border rounded transition-colors cursor-pointer"
                      title="Click to search for this value"
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={handleGenerateRandom}
              className="flex-1"
            >
              <Shuffle className="h-4 w-4 mr-2" />
              Random
            </Button>
            {isSorting && (
              <Button
                size="sm"
                variant="outline"
                onClick={handleShuffle}
                className="flex-1"
              >
                Shuffle
              </Button>
            )}
            {isSearching && (
              <Button
                size="sm"
                variant="outline"
                onClick={handleGenerateSorted}
                className="flex-1"
              >
                Sorted
              </Button>
            )}
          </div>
          
          <Button 
            onClick={handleGenerate} 
            className="w-full"
            size="lg"
          >
            Generate & Visualize
          </Button>
        </div>
        
        {/* Playback Controls */}
        {hasSteps && (
          <>
            <div className="border-t pt-4 space-y-4">
              <div className="flex items-center justify-center gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={reset}
                  disabled={isAtStart}
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
                
                <Button
                  size="icon"
                  variant="outline"
                  onClick={previousStep}
                  disabled={isAtStart || isPlaying}
                >
                  <SkipBack className="h-4 w-4" />
                </Button>
                
                <Button
                  size="icon"
                  className="h-12 w-12"
                  onClick={isPlaying ? pause : play}
                  disabled={isAtEnd}
                >
                  {isPlaying ? (
                    <Pause className="h-5 w-5" />
                  ) : (
                    <Play className="h-5 w-5" />
                  )}
                </Button>
                
                <Button
                  size="icon"
                  variant="outline"
                  onClick={nextStep}
                  disabled={isAtEnd || isPlaying}
                >
                  <SkipForward className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {/* Speed Control */}
            <div>
              <Label htmlFor="speed" className="text-sm font-medium">
                Animation Speed
              </Label>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xs text-muted-foreground">Slow</span>
                <Slider
                  id="speed"
                  min={100}
                  max={1000}
                  step={100}
                  value={[1100 - speed]}
                  onValueChange={handleSpeedChange}
                  className="flex-1"
                />
                <span className="text-xs text-muted-foreground">Fast</span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
