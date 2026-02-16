// Import all algorithm modules
import { bubbleSort } from "./bubble-sort"
import { quickSort } from "./quick-sort"
import { insertionSort } from "./insertion-sort"
import { selectionSort } from "./selection-sort"
import { binarySearch } from "./binary-search"
import { linearSearch } from "./linear-search"
import { dijkstra } from "./dijkstra"
import type { Algorithm } from "./types"

// Re-export types
export type { Algorithm, CodeSnippet } from "./types"

// Export all algorithms as an array
export const algorithms: Algorithm[] = [
  bubbleSort,
  quickSort,
  insertionSort,
  selectionSort,
  binarySearch,
  linearSearch,
  dijkstra,
]

// Utility functions
export function getAlgorithmBySlug(slug: string): Algorithm | undefined {
  return algorithms.find(algo => algo.slug === slug)
}

export function getAlgorithmsByCategory(category: string): Algorithm[] {
  return algorithms.filter(algo => algo.category === category)
}
