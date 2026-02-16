import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Play, BookOpen, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center px-4 py-24 md:py-32 lg:py-40">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        
        <div className="container max-w-5xl text-center space-y-8">
          <div className="inline-flex items-center rounded-full border border-border bg-muted px-4 py-2 text-sm">
            <Zap className="mr-2 h-4 w-4 text-primary" />
            Interactive Algorithm Visualization
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Learn Algorithms
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Through Visualization
            </span>
          </h1>
          
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl">
            Master data structures and algorithms with interactive visualizations, 
            step-by-step execution, and code examples in multiple programming languages.
          </p>
          
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="text-base">
              <Link href="/explore">
                Explore Algorithms
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base">
              <Link href="/explore">
                View Demo
                <Play className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-muted/30 px-4 py-16 md:py-24">
        <div className="container max-w-6xl mx-auto">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
            Why AlgoVision?
          </h2>
          
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Play className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">Interactive Visualizations</h3>
              <p className="text-muted-foreground">
                Watch algorithms come to life with step-by-step animations. 
                Control speed, pause, and replay to understand every detail.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Code2 className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">Multi-Language Code</h3>
              <p className="text-muted-foreground">
                View implementations in JavaScript, Python, Java, and C++. 
                Learn the syntax and patterns in your preferred language.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <BookOpen className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">Detailed Explanations</h3>
              <p className="text-muted-foreground">
                Understand time and space complexity, use cases, and when to 
                apply each algorithm in real-world scenarios.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 md:py-24">
        <div className="container max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Master Algorithms?
          </h2>
          <p className="text-lg text-muted-foreground">
            Start exploring our collection of interactive algorithm visualizations today.
          </p>
          <Button asChild size="lg">
            <Link href="/explore">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
