import { VisualizationStep } from './use-visualization-store'

// Bubble Sort visualization steps generator
export function generateBubbleSortSteps(arr: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = []
  const array = [...arr]
  const n = array.length
  
  steps.push({
    array: [...array],
    message: 'Starting Bubble Sort'
  })
  
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Comparing
      steps.push({
        array: [...array],
        comparing: [j, j + 1],
        message: `Comparing ${array[j]} and ${array[j + 1]}`
      })
      
      if (array[j] > array[j + 1]) {
        // Swapping
        steps.push({
          array: [...array],
          swapping: [j, j + 1],
          message: `Swapping ${array[j]} and ${array[j + 1]}`
        })
        
        ;[array[j], array[j + 1]] = [array[j + 1], array[j]]
        
        steps.push({
          array: [...array],
          message: `Swapped: ${array[j]} and ${array[j + 1]}`
        })
      }
    }
    
    // Mark last i elements as sorted
    steps.push({
      array: [...array],
      sorted: Array.from({ length: i + 1 }, (_, idx) => n - 1 - idx),
      message: `Element ${array[n - 1 - i]} is in correct position`
    })
  }
  
  steps.push({
    array: [...array],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: 'Array is sorted!'
  })
  
  return steps
}

// Quick Sort visualization steps generator
export function generateQuickSortSteps(arr: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = []
  const array = [...arr]
  
  steps.push({
    array: [...array],
    message: 'Starting Quick Sort'
  })
  
  function quickSort(low: number, high: number, sorted: number[] = []) {
    if (low < high) {
      const pivotIndex = partition(low, high, sorted)
      quickSort(low, pivotIndex - 1, sorted)
      quickSort(pivotIndex + 1, high, sorted)
    } else if (low === high && low >= 0 && low < array.length) {
      sorted.push(low)
      steps.push({
        array: [...array],
        sorted: [...sorted],
        message: `Element ${array[low]} is in correct position`
      })
    }
  }
  
  function partition(low: number, high: number, sorted: number[]): number {
    const pivot = array[high]
    
    steps.push({
      array: [...array],
      pivot: high,
      sorted: [...sorted],
      message: `Pivot selected: ${pivot}`
    })
    
    let i = low - 1
    
    for (let j = low; j < high; j++) {
      steps.push({
        array: [...array],
        comparing: [j, high],
        pivot: high,
        sorted: [...sorted],
        message: `Comparing ${array[j]} with pivot ${pivot}`
      })
      
      if (array[j] < pivot) {
        i++
        if (i !== j) {
          steps.push({
            array: [...array],
            swapping: [i, j],
            pivot: high,
            sorted: [...sorted],
            message: `Swapping ${array[i]} and ${array[j]}`
          })
          
          ;[array[i], array[j]] = [array[j], array[i]]
          
          steps.push({
            array: [...array],
            pivot: high,
            sorted: [...sorted],
            message: `Swapped ${array[j]} and ${array[i]}`
          })
        }
      }
    }
    
    // Place pivot in correct position
    steps.push({
      array: [...array],
      swapping: [i + 1, high],
      pivot: high,
      sorted: [...sorted],
      message: `Placing pivot ${pivot} in correct position`
    })
    
    ;[array[i + 1], array[high]] = [array[high], array[i + 1]]
    
    sorted.push(i + 1)
    steps.push({
      array: [...array],
      sorted: [...sorted],
      message: `Pivot ${pivot} is now in correct position`
    })
    
    return i + 1
  }
  
  quickSort(0, array.length - 1, [])
  
  steps.push({
    array: [...array],
    sorted: Array.from({ length: array.length }, (_, i) => i),
    message: 'Array is sorted!'
  })
  
  return steps
}

// Insertion Sort visualization steps generator
export function generateInsertionSortSteps(arr: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = []
  const array = [...arr]
  const n = array.length
  
  steps.push({
    array: [...array],
    sorted: [0],
    message: 'Starting Insertion Sort - First element is sorted'
  })
  
  for (let i = 1; i < n; i++) {
    const key = array[i]
    let j = i - 1
    
    steps.push({
      array: [...array],
      current: i,
      sorted: Array.from({ length: i }, (_, idx) => idx),
      message: `Inserting ${key} into sorted portion`
    })
    
    while (j >= 0 && array[j] > key) {
      steps.push({
        array: [...array],
        comparing: [j, i],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        message: `${array[j]} > ${key}, shifting right`
      })
      
      array[j + 1] = array[j]
      
      steps.push({
        array: [...array],
        current: j,
        sorted: Array.from({ length: i }, (_, idx) => idx),
        message: `Shifted ${array[j]} to the right`
      })
      
      j--
    }
    
    array[j + 1] = key
    
    steps.push({
      array: [...array],
      sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
      message: `Inserted ${key} at correct position`
    })
  }
  
  steps.push({
    array: [...array],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: 'Array is sorted!'
  })
  
  return steps
}

// Selection Sort visualization steps generator
export function generateSelectionSortSteps(arr: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = []
  const array = [...arr]
  const n = array.length
  
  steps.push({
    array: [...array],
    message: 'Starting Selection Sort'
  })
  
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i
    
    steps.push({
      array: [...array],
      current: i,
      sorted: Array.from({ length: i }, (_, idx) => idx),
      message: `Finding minimum in unsorted portion`
    })
    
    for (let j = i + 1; j < n; j++) {
      steps.push({
        array: [...array],
        comparing: [minIdx, j],
        current: i,
        sorted: Array.from({ length: i }, (_, idx) => idx),
        message: `Comparing ${array[minIdx]} with ${array[j]}`
      })
      
      if (array[j] < array[minIdx]) {
        minIdx = j
        steps.push({
          array: [...array],
          current: minIdx,
          sorted: Array.from({ length: i }, (_, idx) => idx),
          message: `New minimum found: ${array[minIdx]}`
        })
      }
    }
    
    if (minIdx !== i) {
      steps.push({
        array: [...array],
        swapping: [i, minIdx],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        message: `Swapping ${array[i]} with minimum ${array[minIdx]}`
      })
      
      ;[array[i], array[minIdx]] = [array[minIdx], array[i]]
      
      steps.push({
        array: [...array],
        sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
        message: `${array[i]} is now in correct position`
      })
    } else {
      steps.push({
        array: [...array],
        sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
        message: `${array[i]} is already in correct position`
      })
    }
  }
  
  steps.push({
    array: [...array],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: 'Array is sorted!'
  })
  
  return steps
}

// Binary Search visualization steps generator
export function generateBinarySearchSteps(arr: number[], target: number): VisualizationStep[] {
  const steps: VisualizationStep[] = []
  const array = [...arr]
  let left = 0
  let right = array.length - 1
  
  steps.push({
    array: [...array],
    searchRange: [left, right],
    message: `Searching for ${target}`
  })
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    
    steps.push({
      array: [...array],
      searchRange: [left, right],
      current: mid,
      message: `Checking middle element: ${array[mid]}`
    })
    
    if (array[mid] === target) {
      steps.push({
        array: [...array],
        found: mid,
        message: `Found ${target} at index ${mid}!`
      })
      return steps
    } else if (array[mid] < target) {
      steps.push({
        array: [...array],
        searchRange: [mid + 1, right],
        message: `${array[mid]} < ${target}, search right half`
      })
      left = mid + 1
    } else {
      steps.push({
        array: [...array],
        searchRange: [left, mid - 1],
        message: `${array[mid]} > ${target}, search left half`
      })
      right = mid - 1
    }
  }
  
  steps.push({
    array: [...array],
    message: `${target} not found in array`
  })
  
  return steps
}

// Linear Search visualization steps generator
export function generateLinearSearchSteps(arr: number[], target: number): VisualizationStep[] {
  const steps: VisualizationStep[] = []
  const array = [...arr]
  
  steps.push({
    array: [...array],
    message: `Searching for ${target} using Linear Search`
  })
  
  for (let i = 0; i < array.length; i++) {
    steps.push({
      array: [...array],
      current: i,
      message: `Checking element at index ${i}: ${array[i]}`
    })
    
    if (array[i] === target) {
      steps.push({
        array: [...array],
        found: i,
        message: `Found ${target} at index ${i}!`
      })
      return steps
    }
  }
  
  steps.push({
    array: [...array],
    message: `${target} not found in array`
  })
  
  return steps
}

// Dijkstra's Algorithm visualization steps generator with graph structure
export function generateDijkstraSteps(graphSize: number = 6): VisualizationStep[] {
  const steps: VisualizationStep[] = []
  
  // Create a simple connected graph
  const INF = 999
  const adjacencyMatrix: number[][] = []
  const edges: { from: number; to: number; weight: number }[] = []
  
  // Initialize adjacency matrix
  for (let i = 0; i < graphSize; i++) {
    adjacencyMatrix[i] = Array(graphSize).fill(INF)
    adjacencyMatrix[i][i] = 0
  }
  
  // Create a connected graph with random edges
  // Ensure graph is connected by creating a path through all nodes
  for (let i = 0; i < graphSize - 1; i++) {
    const weight = Math.floor(Math.random() * 15) + 5
    adjacencyMatrix[i][i + 1] = weight
    adjacencyMatrix[i + 1][i] = weight
    edges.push({ from: i, to: i + 1, weight })
  }
  
  // Add some random additional edges
  for (let i = 0; i < graphSize; i++) {
    for (let j = i + 2; j < graphSize; j++) {
      if (Math.random() > 0.6) {
        const weight = Math.floor(Math.random() * 20) + 5
        adjacencyMatrix[i][j] = weight
        adjacencyMatrix[j][i] = weight
        edges.push({ from: i, to: j, weight })
      }
    }
  }
  
  const source = 0
  const distances = Array(graphSize).fill(INF)
  distances[source] = 0
  
  const visited = Array(graphSize).fill(false)
  const previous: (number | null)[] = Array(graphSize).fill(null)
  
  // Helper to build path from source to a node
  const buildPath = (target: number): number[] => {
    const path: number[] = []
    let current: number | null = target
    while (current !== null) {
      path.unshift(current)
      current = previous[current]
    }
    return path
  }
  
  // Initial step
  steps.push({
    array: [...distances],
    graph: {
      nodes: distances.map((dist, id) => ({ id, distance: dist, visited: false })),
      edges: edges.map(e => ({ ...e })),
      currentNode: source,
      path: [source]
    },
    message: `Starting Dijkstra's from node 0. Distance to source is 0.`
  })
  
  for (let count = 0; count < graphSize; count++) {
    // Find minimum distance unvisited vertex
    let minDist = INF
    let minIndex = -1
    
    for (let v = 0; v < graphSize; v++) {
      if (!visited[v] && distances[v] < minDist) {
        minDist = distances[v]
        minIndex = v
      }
    }
    
    if (minIndex === -1 || minDist === INF) break
    
    visited[minIndex] = true
    
    steps.push({
      array: [...distances],
      graph: {
        nodes: distances.map((dist, id) => ({ 
          id, 
          distance: dist, 
          visited: visited[id] 
        })),
        edges: edges.map(e => ({ ...e })),
        currentNode: minIndex,
        path: buildPath(minIndex)
      },
      message: `Visiting node ${minIndex} with distance ${distances[minIndex]}`
    })
    
    // Update distances of adjacent vertices
    for (let v = 0; v < graphSize; v++) {
      if (!visited[v] && adjacencyMatrix[minIndex][v] !== INF) {
        const newDist = distances[minIndex] + adjacencyMatrix[minIndex][v]
        
        if (newDist < distances[v]) {
          const oldDist = distances[v]
          distances[v] = newDist
          previous[v] = minIndex
          
          steps.push({
            array: [...distances],
            graph: {
              nodes: distances.map((dist, id) => ({ 
                id, 
                distance: dist, 
                visited: visited[id] 
              })),
              edges: edges.map(e => ({
                ...e,
                highlighted: (e.from === minIndex && e.to === v) || (e.from === v && e.to === minIndex)
              })),
              currentNode: minIndex,
              path: buildPath(v)
            },
            message: `Updated distance to node ${v}: ${oldDist === INF ? '∞' : oldDist} → ${distances[v]} (via node ${minIndex})`
          })
        }
      }
    }
  }
  
  // Final step showing all shortest paths
  steps.push({
    array: [...distances],
    graph: {
      nodes: distances.map((dist, id) => ({ 
        id, 
        distance: dist, 
        visited: true 
      })),
      edges: edges.map(e => ({ ...e })),
      path: Array.from({ length: graphSize }, (_, i) => i)
    },
    message: 'Dijkstra\'s algorithm complete! All shortest paths found from node 0.'
  })
  
  return steps
}

// Shuffle array
export function shuffleArray(arr: number[]): number[] {
  const array = [...arr]
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[j]] = [array[j], array[i]]
  }
  return array
}

// Generate sorted array
export function generateSortedArray(size: number): number[] {
  return Array.from({ length: size }, (_, i) => (i + 1) * 10)
}
