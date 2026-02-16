import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { ArrowRight } from "lucide-react"

export interface AlgorithmCardProps {
  name: string
  slug: string
  category: string
  difficulty: "Easy" | "Medium" | "Hard"
  description: string
  icon?: React.ReactNode
}

export function AlgorithmCard({
  name,
  slug,
  category,
  difficulty,
  description,
  icon,
}: AlgorithmCardProps) {
  const difficultyColors = {
    Easy: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20",
    Medium: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20",
    Hard: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20",
  }

  return (
    <Link href={`/algorithm/${slug}`} className="group">
      <Card className="h-full transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:border-primary/50">
        <CardHeader>
          <div className="flex items-start justify-between mb-2">
            {icon && (
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                {icon}
              </div>
            )}
            <Badge variant="outline" className={difficultyColors[difficulty]}>
              {difficulty}
            </Badge>
          </div>
          <CardTitle className="text-xl group-hover:text-primary transition-colors">
            {name}
          </CardTitle>
          <CardDescription>{category}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">{description}</p>
          <div className="flex items-center text-sm font-medium text-primary group-hover:gap-2 transition-all">
            Visualize
            <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
