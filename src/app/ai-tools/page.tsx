import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Linkedin, FileText, CalendarRange } from "lucide-react"

export default function AITools() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-in-out">
      <header>
        <h1 className="text-4xl font-bold tracking-tight">AI Tools</h1>
        <p className="text-muted-foreground mt-2 text-lg">Generate content and summaries from your logs.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <Card className="bg-card/50 backdrop-blur-xl border-border/50 hover:bg-accent/50 cursor-pointer transition-colors group">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
              LinkedIn Generator
            </CardTitle>
            <CardDescription>Select a date and generate a professional LinkedIn post from your logs.</CardDescription>
          </CardHeader>
        </Card>

        <Card className="bg-card/50 backdrop-blur-xl border-border/50 hover:bg-accent/50 cursor-pointer transition-colors group">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors">
              <CalendarRange className="w-5 h-5" />
              Weekly Summary
            </CardTitle>
            <CardDescription>Synthesize a week of logs into a comprehensive summary.</CardDescription>
          </CardHeader>
        </Card>

        <Card className="bg-card/50 backdrop-blur-xl border-border/50 hover:bg-accent/50 cursor-pointer transition-colors group">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors">
              <FileText className="w-5 h-5" />
              Monthly Review
            </CardTitle>
            <CardDescription>Analyze your accomplishments and metrics for the entire month.</CardDescription>
          </CardHeader>
        </Card>

      </div>
    </div>
  )
}
