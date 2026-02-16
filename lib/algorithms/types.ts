export interface CodeSnippet {
  language: string
  code: string
  label: string
}

export interface Algorithm {
  id: string
  name: string
  slug: string
  category: "Sorting" | "Searching" | "Graph" | "Dynamic Programming" | "Tree" | "String"
  difficulty: "Easy" | "Medium" | "Hard"
  description: string
  overview: string
  timeComplexity: {
    best: string
    average: string
    worst: string
  }
  spaceComplexity: string
  codeSnippets: CodeSnippet[]
}
