import { notFound } from "next/navigation"
import { getAlgorithmBySlug } from "@/lib/algorithms"
import { CodeViewer } from "@/components/code-viewer"
import { VisualizationCanvas } from "@/components/visualization-canvas"
import { AlgorithmControls } from "@/components/algorithm-controls"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, HardDrive } from "lucide-react"

interface AlgorithmPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function AlgorithmPage({ params }: AlgorithmPageProps) {
  const { slug } = await params
  const algorithm = getAlgorithmBySlug(slug)

  if (!algorithm) {
    notFound()
  }

  const difficultyColors = {
    Easy: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20",
    Medium: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20",
    Hard: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20",
  }

  return (
    <div className="container px-4 py-8">
      {/* Header */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold md:text-4xl">{algorithm.name}</h1>
          <Badge variant="outline" className={difficultyColors[algorithm.difficulty]}>
            {algorithm.difficulty}
          </Badge>
          <Badge variant="outline">{algorithm.category}</Badge>
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl">
          {algorithm.description}
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Visualization and Code */}
        <div className="lg:col-span-2 space-y-6">
          {/* Visualization Area */}
          <VisualizationCanvas 
            algorithmType={
              algorithm.category === "Sorting" ? "sorting" : 
              algorithm.category === "Graph" ? "graph" : 
              "searching"
            }
          />

          {/* Code Viewer */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Implementation</h2>
            <CodeViewer snippets={algorithm.codeSnippets} />
          </div>
        </div>

        {/* Right Column - Controls and Algorithm Info */}
        <div className="space-y-6">
          {/* Algorithm Controls */}
          <AlgorithmControls algorithmSlug={algorithm.slug} />
          
          {/* Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                {algorithm.overview.split('\n\n').map((paragraph, index) => {
                  if (paragraph.startsWith('**') && paragraph.includes(':**')) {
                    const [title, ...content] = paragraph.split('\n')
                    return (
                      <div key={index} className="mb-4">
                        <h4 className="font-semibold mb-2">
                          {title.replace(/\*\*/g, '')}
                        </h4>
                        {content.map((line, i) => (
                          <p key={i} className="text-sm text-muted-foreground mb-1">
                            {line}
                          </p>
                        ))}
                      </div>
                    )
                  }
                  return (
                    <p key={index} className="text-sm text-muted-foreground mb-3">
                      {paragraph}
                    </p>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Complexity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Time Complexity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Best:</span>
                <code className="font-mono font-semibold">{algorithm.timeComplexity.best}</code>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Average:</span>
                <code className="font-mono font-semibold">{algorithm.timeComplexity.average}</code>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Worst:</span>
                <code className="font-mono font-semibold">{algorithm.timeComplexity.worst}</code>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HardDrive className="h-5 w-5" />
                Space Complexity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <code className="font-mono font-semibold text-lg">
                {algorithm.spaceComplexity}
              </code>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
