import { algorithms } from "@/lib/algorithms"
import { AlgorithmCard } from "@/components/algorithm-card"
import { BarChart3, Search, Network, Layers } from "lucide-react"

const categoryIcons = {
  Sorting: <BarChart3 className="h-6 w-6" />,
  Searching: <Search className="h-6 w-6" />,
  Graph: <Network className="h-6 w-6" />,
  "Dynamic Programming": <Layers className="h-6 w-6" />,
  Tree: <Network className="h-6 w-6" />,
  String: <Layers className="h-6 w-6" />,
}

export default function ExplorePage() {
  return (
    <div className="container px-4 py-12 md:py-16">
      <div className="mb-12 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Explore Algorithms
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Discover and visualize various algorithms. Click on any algorithm to see 
          it in action with interactive controls and multi-language code examples.
        </p>
      </div>

      {/* Algorithms Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {algorithms.map((algorithm) => (
          <AlgorithmCard
            key={algorithm.id}
            name={algorithm.name}
            slug={algorithm.slug}
            category={algorithm.category}
            difficulty={algorithm.difficulty}
            description={algorithm.description}
            icon={categoryIcons[algorithm.category]}
          />
        ))}
      </div>

      {/* Empty State if no algorithms */}
      {algorithms.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="text-lg text-muted-foreground">
            No algorithms available yet. Check back soon!
          </p>
        </div>
      )}
    </div>
  )
}
