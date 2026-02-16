"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { Card } from "./ui/card"
import { Button } from "./ui/button"
import { Check, Copy } from "lucide-react"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { oneDark, oneLight } from "react-syntax-highlighter/dist/esm/styles/prism"
import { useTheme } from "next-themes"

export interface CodeSnippet {
  language: string
  code: string
  label: string
}

interface CodeViewerProps {
  snippets: CodeSnippet[]
}

export function CodeViewer({ snippets }: CodeViewerProps) {
  const [copied, setCopied] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme } = useTheme()

  // Prevent hydration mismatch by only rendering after mount
  useEffect(() => {
    setMounted(true)
  }, [])

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="overflow-hidden">
      <Tabs defaultValue={snippets[0]?.language || "javascript"} className="w-full">
        <div className="flex items-center justify-between border-b border-border px-4 py-2 bg-muted/30">
          <TabsList>
            {snippets.map((snippet) => (
              <TabsTrigger key={snippet.language} value={snippet.language}>
                {snippet.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {snippets.map((snippet) => (
          <TabsContent key={snippet.language} value={snippet.language} className="m-0 relative">
            <Button
              size="sm"
              variant="ghost"
              className="absolute top-2 right-2 z-10"
              onClick={() => handleCopy(snippet.code)}
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
            <div className="overflow-x-auto max-h-[500px]">
              {mounted ? (
                <SyntaxHighlighter
                  language={snippet.language}
                  style={theme === "dark" ? oneDark : oneLight}
                  customStyle={{
                    margin: 0,
                    padding: "1.5rem",
                    fontSize: "0.875rem",
                    background: "transparent",
                  }}
                  showLineNumbers
                >
                  {snippet.code}
                </SyntaxHighlighter>
              ) : (
                <pre className="m-0 p-6 text-sm bg-muted/50 rounded overflow-x-auto">
                  <code>{snippet.code}</code>
                </pre>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </Card>
  )
}
